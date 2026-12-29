-- Offres : Gratuit (rôle membre) et Complet. À lancer après base.sql et roles.sql, peut être relancé sans rien casser.
-- Tout reste fermé tant que le chef n'a pas ouvert les offres : un membre garde alors l'accueil seulement.
alter table public.site add column if not exists offres boolean not null default false;

-- ce qu'un compte gratuit a utilisé, jour par jour (heure de Paris). ref : la chose comptée, pour la revoir sans la payer deux fois
create table if not exists public.usages (
  uid uuid not null references auth.users on delete cascade, quoi text not null check (quoi in ('drop', 'review')), jour date not null,
  n int not null default 0, ref text check (char_length(ref) <= 200), primary key (uid, quoi, jour));
alter table public.usages enable row level security; revoke all on public.usages from anon, authenticated;

create or replace function public.offres() returns boolean language sql stable security definer set search_path = '' as $$ select offres from public.site where id = 1 $$;

create or replace function public.ouvre_offres(oui boolean) returns void language plpgsql security definer set search_path = '' as $$
begin if public.offre_de(auth.uid()) is distinct from 'chef' then raise exception 'réservé au chef' using errcode = '42501'; end if;
  update public.site set offres = coalesce(oui, false) where id = 1; end $$;

-- combien par jour, null : pas de limite
create or replace function public.par_jour(o text, quoi text) returns int language sql immutable set search_path = '' as $$
  select case when o in ('chef', 'vip') then null when o = 'membre' and quoi in ('drop', 'review') then 1 else 0 end $$;

-- où j'en suis aujourd'hui
create or replace function public.mes_usages() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('quand', ((now() at time zone 'Europe/Paris')::date + 1)::timestamp at time zone 'Europe/Paris')
    || coalesce((select jsonb_object_agg(q.quoi, jsonb_build_object('max', q.mx, 'reste', greatest(0, q.mx - coalesce(u.n, 0)), 'ref', u.ref))
      from (select t.quoi, public.par_jour(public.offre_de(auth.uid()), t.quoi) mx from (values ('drop'), ('review')) t(quoi)) q
      left join public.usages u on u.uid = auth.uid() and u.quoi = q.quoi and u.jour = (now() at time zone 'Europe/Paris')::date where q.mx is not null), '{}'::jsonb) $$;

-- je veux m'en servir : compte une fois, refuse au-delà. La même chose le même jour ne compte pas deux fois
create or replace function public.utilise(quoi text, ref text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); o text := public.offre_de(auth.uid()); mx int; j date := (now() at time zone 'Europe/Paris')::date; l public.usages; bon boolean := true;
begin
  if u is null then raise exception 'non connecté' using errcode = '42501'; end if;
  if utilise.quoi is null or utilise.quoi not in ('drop', 'review') or utilise.ref is null or char_length(utilise.ref) not between 1 and 200 then raise exception 'demande invalide' using errcode = '22023'; end if;
  mx := public.par_jour(o, utilise.quoi); if mx is null then return jsonb_build_object('ok', true); end if;
  if mx = 0 or not (select s.offres from public.site s where s.id = 1) then return jsonb_build_object('ok', false, 'ferme', true); end if;
  insert into public.usages (uid, quoi, jour) values (u, utilise.quoi, j) on conflict do nothing;
  select * into l from public.usages x where x.uid = u and x.quoi = utilise.quoi and x.jour = j for update;
  if l.ref is distinct from utilise.ref then
    if l.n >= mx then bon := false; else update public.usages x set n = x.n + 1, ref = utilise.ref where x.uid = u and x.quoi = utilise.quoi and x.jour = j; end if; end if;
  delete from public.usages x where x.uid = u and x.jour < j - 31;
  return jsonb_build_object('ok', bon) || public.mes_usages();
end $$;

create or replace function public.mon_compte() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('pseudo', p.pseudo, 'avatar', p.avatar, 'cree', p.cree, 'offre', o.o, 'fin', (select d.fin from public.droits d where d.uid = p.uid))
    || case when o.o = 'chef' then jsonb_build_object('epoque', (select epoque from public.site), 'offres', (select offres from public.site), 'cles', (select count(*) from public.cles c, public.site s where c.e >= s.epoque))
      when o.o = 'membre' and (select offres from public.site) then jsonb_build_object('us', public.mes_usages()) else '{}'::jsonb end
  from public.profils p, lateral (select public.offre_de(p.uid) o) o where p.uid = auth.uid() $$;

revoke all on function public.offres(), public.ouvre_offres(boolean), public.par_jour(text, text), public.mes_usages(), public.utilise(text, text) from public, anon, authenticated;
grant execute on function public.offres() to anon, authenticated; grant execute on function public.ouvre_offres(boolean), public.utilise(text, text) to authenticated;
