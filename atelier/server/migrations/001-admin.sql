-- Миграция 001: журнал действий автора и статистика обучения в панели управления.
-- Необязательная: без неё панель работает, журнал тогда хранится на устройстве автора.
-- Данные игроков не меняются и не удаляются. Можно выполнять повторно. Откат: 001-admin-rollback.sql
begin;
create table if not exists gm_admin_notes (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  txt text not null check (char_length(txt) between 1 and 160)
);
alter table gm_admin_notes enable row level security;
revoke all on gm_admin_notes from public, anon, authenticated;
revoke all on sequence gm_admin_notes_id_seq from public, anon, authenticated;

-- Записать действие. Хранятся последние 500 строк
create or replace function gm_admin_note(p_token text, p_txt text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  if coalesce(btrim(p_txt), '') = '' then return jsonb_build_object('error', 'empty'); end if;
  insert into gm_admin_notes (txt) values (left(btrim(p_txt), 160));
  delete from gm_admin_notes where id <= (select max(id) from gm_admin_notes) - 500;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function gm_admin_note(text, text) from public;
grant execute on function gm_admin_note(text, text) to anon, authenticated;

-- Прежний ответ и два новых поля: tut и log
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
    'tut', (select jsonb_build_object('all', count(*), 'done', count(*) filter (where save->'tut' = '99'::jsonb)) from gm_players where save is not null),
    'log', coalesce((select jsonb_agg(jsonb_build_object('t', l.txt, 'ago', extract(epoch from now() - l.at)::bigint) order by l.id desc)
      from (select * from gm_admin_notes order by id desc limit 60) l), '[]'::jsonb),
    'online', (select count(*) from gm_players where seen_at > now() - interval '1 minute'),
    'players', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'name', q.name, 'ago', extract(epoch from now() - q.seen_at)::int,
        'saved', extract(epoch from now() - q.saved_at)::int, 'state', q.state, 'sec', q.sec, 'cap', q.cap,
        'wait', (select count(*) from gm_cmds m where m.id > q.cursor and (m.player = q.id or m.player is null))) order by q.seen_at desc)
      from (select * from gm_players order by seen_at desc limit 200) q), '[]'::jsonb));
end $$;
commit;
