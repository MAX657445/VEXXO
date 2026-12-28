-- «Ателье у маяка»: общие настройки игры, список игроков и админ-панель.
-- Выполнить один раз: Supabase -> SQL Editor -> New query -> вставить весь файл -> Run.
-- Затем отдельным запросом задать пароль админки (не короче 8 знаков, в репозиторий его не класть):
--   select gm_set_password('ваш пароль');
-- Все объекты начинаются с gm_ и не связаны с таблицами vx_ сайта VEXXO. Файл можно запускать повторно, данные сохранятся.

-- ---------- Таблицы ----------
create table if not exists gm_config (
  one boolean primary key default true check (one),
  sec int not null default 20 check (sec between 1 and 3600),
  cap int not null default 80 check (cap between 10 and 2000)
);
insert into gm_config default values on conflict do nothing;

create table if not exists gm_players (
  id uuid primary key,
  name text not null default '' check (char_length(name) <= 24),
  first_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  state jsonb not null default '{}'::jsonb,
  cursor bigint not null default 0,
  sec int check (sec between 1 and 3600),
  cap int check (cap between 10 and 2000)
);
create index if not exists gm_players_seen on gm_players (seen_at desc);

-- Изменения ресурсов. player пустой: для всех, кто уже играл в момент отправки
create table if not exists gm_cmds (
  id bigint generated always as identity primary key,
  player uuid references gm_players(id) on delete cascade,
  op jsonb not null,
  at timestamptz not null default now()
);
create index if not exists gm_cmds_player on gm_cmds (player, id);

create table if not exists gm_pass (one boolean primary key default true check (one), salt text not null, hash text not null);
create table if not exists gm_tokens (hash text primary key, until timestamptz not null);
create table if not exists gm_fails (at timestamptz not null default now());

-- Прямого доступа к таблицам нет: только через функции ниже
alter table gm_config enable row level security;
alter table gm_players enable row level security;
alter table gm_cmds enable row level security;
alter table gm_pass enable row level security;
alter table gm_tokens enable row level security;
alter table gm_fails enable row level security;
revoke all on gm_config, gm_players, gm_cmds, gm_pass, gm_tokens, gm_fails from public, anon, authenticated;

-- ---------- Служебные функции ----------
create or replace function gm_hash(p_salt text, p_text text) returns text
language plpgsql immutable set search_path = public as $$
declare h bytea := sha256(convert_to(p_salt || ':' || p_text, 'utf8'));
begin
  for i in 1..3000 loop h := sha256(h || convert_to(p_salt, 'utf8')); end loop;
  return encode(h, 'hex');
end $$;

-- Задать пароль админки. Запускается только вручную в SQL Editor. Все открытые входы при этом закрываются
create or replace function gm_set_password(p_pass text) returns text
language plpgsql security definer set search_path = public as $$
declare s text := gen_random_uuid()::text;
begin
  if char_length(coalesce(p_pass, '')) < 8 then raise exception 'Пароль должен быть не короче 8 знаков'; end if;
  insert into gm_pass(salt, hash) values (s, gm_hash(s, p_pass))
  on conflict (one) do update set salt = excluded.salt, hash = excluded.hash;
  delete from gm_tokens where true;
  delete from gm_fails where true;
  return 'Пароль сохранён';
end $$;

create or replace function gm_ok(p_token text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from gm_tokens where until > now()
    and hash = encode(sha256(convert_to(coalesce(p_token, ''), 'utf8')), 'hex'));
$$;

-- Целое число из присланных данных в заданных границах, иначе null
create or replace function gm_int(p jsonb, k text, lo int, hi int) returns int
language sql immutable set search_path = public as $$
  select case when jsonb_typeof(p -> k) = 'number' then greatest(lo, least(hi, round((p ->> k)::numeric)))::int end;
$$;

-- ---------- Для игры ----------
-- Игрок сообщает своё состояние и получает настройки и новые изменения. id случайный и служит ключом игрока
create or replace function gm_sync(p_id uuid, p_name text, p_state jsonb, p_cursor bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  c gm_config; pl gm_players; cur bigint; top bigint;
  st jsonb := jsonb_strip_nulls(jsonb_build_object(
    'coins', gm_int(p_state, 'coins', 0, 9999999), 'e', gm_int(p_state, 'e', 0, 99999), 'lvl', gm_int(p_state, 'lvl', 1, 999),
    'max', gm_int(p_state, 'max', 0, 99999), 'ch', gm_int(p_state, 'ch', 0, 99), 'done', gm_int(p_state, 'done', 0, 999999),
    'room', gm_int(p_state, 'room', 0, 99)));
  nm text := left(btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]]', '', 'g')), 24);
begin
  select * into c from gm_config;
  if p_id is null then return jsonb_build_object('sec', c.sec, 'cap', c.cap, 'cmds', '[]'::jsonb); end if;
  select * into pl from gm_players where id = p_id;
  if pl.id is null then
    select coalesce(max(id), 0) into top from gm_cmds;
    if (select count(*) from gm_players) >= 20000 then
      return jsonb_build_object('sec', c.sec, 'cap', c.cap, 'cursor', top, 'cmds', '[]'::jsonb);
    end if;
    insert into gm_players(id, name, state, cursor) values (p_id, nm, st, top) on conflict (id) do nothing;
    select * into pl from gm_players where id = p_id;
  end if;
  cur := greatest(0, coalesce(p_cursor, pl.cursor));
  update gm_players set name = nm, state = st, seen_at = now(), cursor = cur where id = p_id;
  return jsonb_build_object('sec', coalesce(pl.sec, c.sec), 'cap', coalesce(pl.cap, c.cap), 'cursor', cur,
    'cmds', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'op', q.op) order by q.id)
      from (select id, op from gm_cmds where id > cur and (player = p_id or player is null) order by id limit 50) q), '[]'::jsonb));
end $$;

-- ---------- Для админ-панели ----------
-- Неверные попытки считаются: после 10 за 10 минут вход закрывается. Ошибка возвращается значением, чтобы попытка записалась
create or replace function gm_login(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare p gm_pass; t text;
begin
  perform pg_advisory_xact_lock(7230001);
  if (select count(*) from gm_fails where at > now() - interval '10 minutes') >= 10 then return jsonb_build_object('error', 'wait'); end if;
  select * into p from gm_pass;
  if p.hash is null then return jsonb_build_object('error', 'nopass'); end if;
  if left(coalesce(p_pass, ''), 200) = '' or gm_hash(p.salt, left(p_pass, 200)) <> p.hash then
    delete from gm_fails where at < now() - interval '1 day';
    insert into gm_fails default values;
    return jsonb_build_object('error', 'wrong');
  end if;
  t := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  delete from gm_tokens where until < now();
  insert into gm_tokens values (encode(sha256(convert_to(t, 'utf8')), 'hex'), now() + interval '30 days');
  return jsonb_build_object('token', t);
end $$;

create or replace function gm_logout(p_token text) returns void
language sql security definer set search_path = public as $$
  delete from gm_tokens where hash = encode(sha256(convert_to(coalesce(p_token, ''), 'utf8')), 'hex');
$$;

create or replace function gm_admin_load(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  return jsonb_build_object(
    'config', (select jsonb_build_object('sec', sec, 'cap', cap) from gm_config),
    'total', (select count(*) from gm_players),
    'online', (select count(*) from gm_players where seen_at > now() - interval '1 minute'),
    'players', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'name', q.name, 'ago', extract(epoch from now() - q.seen_at)::int,
        'state', q.state, 'sec', q.sec, 'cap', q.cap,
        'wait', (select count(*) from gm_cmds m where m.id > q.cursor and (m.player = q.id or m.player is null))) order by q.seen_at desc)
      from (select * from gm_players order by seen_at desc limit 200) q), '[]'::jsonb));
end $$;

create or replace function gm_admin_config(p_token text, p_sec int, p_cap int) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  update gm_config set sec = p_sec, cap = p_cap where one;
  return jsonb_build_object('ok', true);
end $$;

-- Личные настройки энергии игрока; null: как у всех
create or replace function gm_admin_player(p_token text, p_player uuid, p_sec int, p_cap int) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  update gm_players set sec = p_sec, cap = p_cap where id = p_player;
  return jsonb_build_object('ok', found);
end $$;

-- Изменить ресурсы. p_player null: всем. p_op: {"m":"add"|"set","coins":..,"e":..,"lvl":..}
create or replace function gm_admin_send(p_token text, p_player uuid, p_op jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare o jsonb; lo int := case when p_op ->> 'm' = 'add' then -999999 else 0 end;
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  o := jsonb_strip_nulls(jsonb_build_object('coins', gm_int(p_op, 'coins', lo, 999999), 'e', gm_int(p_op, 'e', greatest(lo, -9999), 9999), 'lvl', gm_int(p_op, 'lvl', 1, 99)));
  if o = '{}'::jsonb or coalesce(p_op ->> 'm', '') not in ('add', 'set') then return jsonb_build_object('error', 'empty'); end if;
  if p_player is not null and not exists (select 1 from gm_players where id = p_player) then return jsonb_build_object('error', 'noplayer'); end if;
  -- Очередь по одному, чтобы номера изменений появлялись строго по порядку
  perform pg_advisory_xact_lock(7230002);
  insert into gm_cmds(player, op) values (p_player, o || jsonb_build_object('m', p_op ->> 'm'));
  return jsonb_build_object('ok', true);
end $$;

-- ---------- Права ----------
revoke all on function gm_hash(text, text), gm_set_password(text), gm_ok(text), gm_int(jsonb, text, int, int) from public, anon, authenticated;
revoke all on function gm_sync(uuid, text, jsonb, bigint), gm_login(text), gm_logout(text), gm_admin_load(text), gm_admin_config(text, int, int), gm_admin_player(text, uuid, int, int), gm_admin_send(text, uuid, jsonb) from public;
grant execute on function gm_sync(uuid, text, jsonb, bigint), gm_login(text), gm_logout(text), gm_admin_load(text), gm_admin_config(text, int, int), gm_admin_player(text, uuid, int, int), gm_admin_send(text, uuid, jsonb) to anon, authenticated;
notify pgrst, 'reload schema';
select 'Готово. Теперь задайте пароль: select gm_set_password(''...'');' as result;
