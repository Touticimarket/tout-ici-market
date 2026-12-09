alter table public.annonces_auto add column prix_precedent numeric;
alter table public.annonces_marketplace add column prix_precedent numeric;

create function public.tim_prix_precedent() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.prix_precedent := null;
  elsif old.statut is distinct from 'publiee' or new.statut is distinct from 'publiee' then
    new.prix_precedent := null;
  elsif new.prix is distinct from old.prix then
    new.prix_precedent := case when new.prix < old.prix then old.prix end;
  else
    new.prix_precedent := old.prix_precedent;
  end if;
  return new;
end $$;
create trigger tim_prix_precedent before insert or update on public.annonces_auto
for each row execute function public.tim_prix_precedent();
create trigger tim_prix_precedent before insert or update on public.annonces_marketplace
for each row execute function public.tim_prix_precedent();

create function public.sejours_derniere_minute()
returns table(id uuid,titre text,ville text,disponible_le text)
language sql stable security invoker set search_path='' as $$
  with fenetre as (
    select (current_timestamp at time zone 'Europe/Paris')::date as debut
  )
  select a.id,a.titre::text,a.ville::text,min(greatest(p->>'arrival',to_char(f.debut,'YYYY-MM-DD'))) as disponible_le
  from public.annonces_marketplace a cross join fenetre f
  cross join lateral jsonb_array_elements(case when jsonb_typeof(a.caracteristiques::jsonb #> '{sejour,periods}')='array'
    then a.caracteristiques::jsonb #> '{sejour,periods}' else '[]'::jsonb end) p
  where a.statut='publiee' and a.categorie='loisirs-voyages'
    and p->>'arrival' ~ '^\d{4}-\d{2}-\d{2}$' and p->>'departure' ~ '^\d{4}-\d{2}-\d{2}$'
    and (p->>'departure')>(p->>'arrival') and (p->>'departure')>to_char(f.debut,'YYYY-MM-DD')
    and (p->>'arrival')<to_char(f.debut+7,'YYYY-MM-DD')
  group by a.id,a.titre,a.ville order by disponible_le,a.id limit 8
$$;
revoke all on function public.sejours_derniere_minute() from public;
grant execute on function public.sejours_derniere_minute() to anon,authenticated;