-- Comptes de l'appli : à lancer une fois dans le projet Supabase. Peut être relancé sans rien casser.
-- Règle : chacun ne lit que ses lignes. Rien ne s'écrit en direct, tout passe par des fonctions qui vérifient.
create table if not exists public.profils (
  uid uuid primary key references auth.users on delete cascade,
  pseudo text not null default '' check (char_length(pseudo) <= 60), avatar text check (char_length(avatar) <= 400), cree timestamptz not null default now());
create table if not exists public.donnees (
  uid uuid not null references auth.users on delete cascade, cle text not null check (cle ~ '^[a-z]:[A-Za-z0-9|_.-]{1,120}$'),
  v jsonb, n bigint not null, maj timestamptz not null default now(), taille int not null default 0, primary key (uid, cle));
create index if not exists donnees_n on public.donnees (uid, n);
create sequence if not exists public.donnees_n_seq;
-- ce à quoi un compte a droit : écrit par le chef ou, plus tard, par le paiement. Jamais par l'utilisateur
create table if not exists public.droits (
  uid uuid primary key references auth.users on delete cascade, offre text not null check (offre in ('team', 'abo', 'chef')),
  fin timestamptz, source text not null default 'chef', maj timestamptz not null default now());

alter table public.profils enable row level security; alter table public.donnees enable row level security; alter table public.droits enable row level security;
revoke all on public.profils, public.donnees, public.droits from anon, authenticated; revoke all on sequence public.donnees_n_seq from anon, authenticated;
grant select on public.profils, public.donnees, public.droits to authenticated;
drop policy if exists lit on public.profils; create policy lit on public.profils for select to authenticated using (uid = (select auth.uid()));
drop policy if exists lit on public.donnees; create policy lit on public.donnees for select to authenticated using (uid = (select auth.uid()));
drop policy if exists lit on public.droits; create policy lit on public.droits for select to authenticated using (uid = (select auth.uid()));

-- à la création du compte : le pseudo et l'image de Discord
create or replace function public.nouveau_compte() returns trigger language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profils (uid, pseudo, avatar) values (new.id, left(coalesce(m #>> '{custom_claims,global_name}', m ->> 'full_name', m ->> 'name', ''), 60), case when m ->> 'avatar_url' like 'https://%' then left(m ->> 'avatar_url', 400) end) on conflict (uid) do nothing;
  return new;
end $$;
revoke all on function public.nouveau_compte() from public, anon, authenticated;
drop trigger if exists compte_cree on auth.users; create trigger compte_cree after insert on auth.users for each row execute function public.nouveau_compte();

create or replace function public.offre_de(u uuid) returns text language sql stable security definer set search_path = '' as $$
  select d.offre from public.droits d where d.uid = u and (d.fin is null or d.fin > now()) $$;
revoke all on function public.offre_de(uuid) from public, anon, authenticated;

create or replace function public.mon_compte() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('pseudo', p.pseudo, 'avatar', p.avatar, 'cree', p.cree, 'offre', public.offre_de(p.uid), 'fin', (select d.fin from public.droits d where d.uid = p.uid)) from public.profils p where p.uid = auth.uid() $$;

-- enregistrer : chaque ligne dit quelle version elle connaît (n). Si un autre appareil est passé avant, on la rend au lieu d'écraser
create or replace function public.ecrit(p jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); q jsonb; o public.donnees; k text; x jsonb; t int; m bigint; total bigint; nb int; r jsonb := '[]'::jsonb;
begin
  if u is null then raise exception 'non connecté' using errcode = '42501'; end if;
  if jsonb_typeof(p) is distinct from 'array' or jsonb_array_length(p) > 200 then raise exception 'demande invalide' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(u::text, 0));
  select coalesce(sum(taille), 0), count(*) into total, nb from public.donnees where uid = u;
  for q in select value from jsonb_array_elements(p) loop
    k := q ->> 'c'; x := nullif(q -> 'v', 'null'::jsonb); t := coalesce(octet_length(x::text), 0);
    select * into o from public.donnees where uid = u and cle = k;
    if found and o.n is distinct from coalesce((q ->> 'n')::bigint, 0) then r := r || jsonb_build_object('c', k, 'ko', 1, 'v', o.v, 'n', o.n); continue; end if;
    total := total - coalesce(o.taille, 0) + t; if o.uid is null then nb := nb + 1; end if;
    if t > 600000 or nb > 3000 or total > 12000000 then raise exception 'plein' using errcode = '54000'; end if;
    m := nextval('public.donnees_n_seq');
    insert into public.donnees (uid, cle, v, n, maj, taille) values (u, k, x, m, now(), t) on conflict (uid, cle) do update set v = excluded.v, n = excluded.n, maj = excluded.maj, taille = excluded.taille;
    r := r || jsonb_build_object('c', k, 'n', m);
  end loop;
  return r;
end $$;

create or replace function public.supprime_compte() returns void language plpgsql security definer set search_path = '' as $$
begin if auth.uid() is null then raise exception 'non connecté' using errcode = '42501'; end if; delete from auth.users where id = auth.uid(); end $$;

-- le chef voit les comptes et donne ou retire l'accès team
create or replace function public.comptes() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin if public.offre_de(auth.uid()) is distinct from 'chef' then raise exception 'réservé au chef' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('uid', p.uid, 'pseudo', p.pseudo, 'avatar', p.avatar, 'cree', p.cree, 'offre', public.offre_de(p.uid)) order by p.cree), '[]'::jsonb) from (select * from public.profils order by cree desc limit 300) p); end $$;
create or replace function public.donne(qui uuid, oui boolean) returns void language plpgsql security definer set search_path = '' as $$
begin if public.offre_de(auth.uid()) is distinct from 'chef' then raise exception 'réservé au chef' using errcode = '42501'; end if;
  if oui then insert into public.droits (uid, offre, source) values (qui, 'team', 'chef') on conflict (uid) do nothing;
  else delete from public.droits where uid = qui and offre = 'team'; end if; end $$;

-- les games : un dossier privé par compte, 6 Mo par fichier, 250 Mo par compte, et seulement avec un accès
insert into storage.buckets (id, name, public, file_size_limit) values ('games', 'games', false, 6291456) on conflict (id) do update set public = false, file_size_limit = 6291456;
create or replace function public.place_games() returns boolean language sql stable security definer set search_path = '' as $$
  select public.offre_de(auth.uid()) is not null and coalesce((select sum((o.metadata ->> 'size')::bigint) from storage.objects o where o.bucket_id = 'games' and o.name like auth.uid()::text || '/%'), 0) < 250000000 $$;
drop policy if exists games_lit on storage.objects; create policy games_lit on storage.objects for select to authenticated using (bucket_id = 'games' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists games_pose on storage.objects; create policy games_pose on storage.objects for insert to authenticated with check (bucket_id = 'games' and (storage.foldername(name))[1] = (select auth.uid())::text and public.place_games());
drop policy if exists games_change on storage.objects; create policy games_change on storage.objects for update to authenticated using (bucket_id = 'games' and (storage.foldername(name))[1] = (select auth.uid())::text) with check (bucket_id = 'games' and (storage.foldername(name))[1] = (select auth.uid())::text and public.place_games());
drop policy if exists games_ote on storage.objects; create policy games_ote on storage.objects for delete to authenticated using (bucket_id = 'games' and (storage.foldername(name))[1] = (select auth.uid())::text);

revoke all on function public.mon_compte(), public.ecrit(jsonb), public.supprime_compte(), public.comptes(), public.donne(uuid, boolean), public.place_games() from public, anon;
grant execute on function public.mon_compte(), public.ecrit(jsonb), public.supprime_compte(), public.comptes(), public.donne(uuid, boolean), public.place_games() to authenticated;
