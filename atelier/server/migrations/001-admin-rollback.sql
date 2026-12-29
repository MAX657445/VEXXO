-- Откат миграции 001: возвращает прежний ответ панели и убирает журнал.
-- Записи журнала удаляются, данные игроков не затрагиваются.
begin;
create or replace function gm_admin_load(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  return jsonb_build_object(
    'events', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'title', q.title, 'kind', q.kind, 'act', q.act, 'n', q.n, 'coins', q.coins, 'e', q.e,
        'wait', greatest(0, extract(epoch from q.starts_at - now()))::bigint, 'left', extract(epoch from q.ends_at - now())::bigint) order by q.starts_at)
      from (select * from gm_events where ends_at > now() order by starts_at limit 50) q), '[]'::jsonb),
    'config', (select jsonb_build_object('sec', sec, 'cap', cap) from gm_config),
    'total', (select count(*) from gm_players),
    'online', (select count(*) from gm_players where seen_at > now() - interval '1 minute'),
    'players', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'name', q.name, 'ago', extract(epoch from now() - q.seen_at)::int,
        'saved', extract(epoch from now() - q.saved_at)::int, 'state', q.state, 'sec', q.sec, 'cap', q.cap,
        'wait', (select count(*) from gm_cmds m where m.id > q.cursor and (m.player = q.id or m.player is null))) order by q.seen_at desc)
      from (select * from gm_players order by seen_at desc limit 200) q), '[]'::jsonb));
end $$;
drop function if exists gm_admin_note(text, text);
drop table if exists gm_admin_notes;
commit;
