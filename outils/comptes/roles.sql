-- Rôles : chef (toi), vip (toute l'appli, sans rien pouvoir y régler), membre (l'accueil). Sans rôle : le compte attend.
alter table public.droits drop constraint if exists droits_offre_check;
update public.droits set offre = 'vip' where offre in ('team', 'abo');
alter table public.droits add constraint droits_offre_check check (offre in ('chef', 'vip', 'membre'));

-- Les données du site sont chiffrées. « epoque » est un compteur public : il avance quand quelqu'un perd un accès, et le robot change alors les clés du site
create table if not exists public.site (id int primary key default 1 check (id = 1), epoque int not null default 0);
insert into public.site (id) values (1) on conflict do nothing;
create table if not exists public.cles (e int primary key, vip text not null check (char_length(vip) = 44), membre text not null check (char_length(membre) = 44));
alter table public.site enable row level security; alter table public.cles enable row level security;
revoke all on public.site, public.cles from anon, authenticated;

create or replace function public.epoque() returns int language sql stable security definer set search_path = '' as $$ select epoque from public.site where id = 1 $$;

-- la clé qui va avec son rôle, pour l'époque en cours et la précédente (le temps que le robot passe)
create or replace function public.cle_site() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('r', r.o, 'k', coalesce((select jsonb_agg(jsonb_build_object('e', c.e, 'k', case when r.o = 'membre' then c.membre else c.vip end) order by c.e desc) from public.cles c, public.site s where r.o is not null and c.e between s.epoque - 1 and s.epoque), '[]'::jsonb)) from (select public.offre_de(auth.uid()) o) r $$;

create or replace function public.pose_cles(p jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin if public.offre_de(auth.uid()) is distinct from 'chef' then raise exception 'réservé au chef' using errcode = '42501'; end if;
  if jsonb_typeof(p) is distinct from 'array' or jsonb_array_length(p) > 200 then raise exception 'demande invalide' using errcode = '22023'; end if;
  insert into public.cles (e, vip, membre) select (q ->> 'e')::int, q ->> 'v', q ->> 'm' from jsonb_array_elements(p) q on conflict (e) do update set vip = excluded.vip, membre = excluded.membre; end $$;

create or replace function public.mon_compte() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('pseudo', p.pseudo, 'avatar', p.avatar, 'cree', p.cree, 'offre', o.o, 'fin', (select d.fin from public.droits d where d.uid = p.uid))
    || case when o.o = 'chef' then jsonb_build_object('epoque', (select epoque from public.site), 'cles', (select count(*) from public.cles c, public.site s where c.e >= s.epoque)) else '{}'::jsonb end
  from public.profils p, lateral (select public.offre_de(p.uid) o) o where p.uid = auth.uid() $$;

drop function if exists public.donne(uuid, boolean);
create or replace function public.donne(qui uuid, quoi text) returns void language plpgsql security definer set search_path = '' as $$
declare a text;
begin if public.offre_de(auth.uid()) is distinct from 'chef' then raise exception 'réservé au chef' using errcode = '42501'; end if;
  if quoi is not null and quoi not in ('vip', 'membre') then raise exception 'rôle inconnu' using errcode = '22023'; end if;
  select offre into a from public.droits where uid = qui for update; if a = 'chef' then raise exception 'le chef ne se change pas ici' using errcode = '42501'; end if; if a is not distinct from quoi then return; end if;
  if quoi is null then delete from public.droits where uid = qui; else insert into public.droits (uid, offre, source) values (qui, quoi, 'chef') on conflict (uid) do update set offre = excluded.offre, fin = null, source = 'chef', maj = now(); end if;
  if a = 'vip' or a is not null and quoi is null then update public.site set epoque = epoque + 1 where id = 1; end if; end $$;

-- sans rôle, un compte ne garde presque rien en ligne ; les games sont pour le chef et les vip
create or replace function public.place_games() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(public.offre_de(auth.uid()) in ('chef', 'vip'), false) and coalesce((select sum((o.metadata ->> 'size')::bigint) from storage.objects o where o.bucket_id = 'games' and o.name like auth.uid()::text || '/%'), 0) < 250000000 $$;
create or replace function public.ecrit(p jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); q jsonb; o public.donnees; k text; x jsonb; t int; m bigint; total bigint; nb int; r jsonb := '[]'::jsonb; mx bigint := case when public.offre_de(u) in ('chef', 'vip') then 12000000 else 300000 end;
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
    if t > 600000 or nb > 3000 or total > mx then raise exception 'plein' using errcode = '54000'; end if;
    m := nextval('public.donnees_n_seq');
    insert into public.donnees (uid, cle, v, n, maj, taille) values (u, k, x, m, now(), t) on conflict (uid, cle) do update set v = excluded.v, n = excluded.n, maj = excluded.maj, taille = excluded.taille;
    r := r || jsonb_build_object('c', k, 'n', m);
  end loop;
  return r;
end $$;
revoke all on function public.epoque(), public.cle_site(), public.pose_cles(jsonb), public.donne(uuid, text) from public, anon, authenticated;
grant execute on function public.epoque() to anon, authenticated; grant execute on function public.cle_site(), public.pose_cles(jsonb), public.donne(uuid, text) to authenticated;
