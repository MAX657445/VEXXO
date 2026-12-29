-- «Ателье у маяка»: общие настройки игры, список игроков и админ-панель.
-- Выполнить один раз: Supabase -> SQL Editor -> New query -> вставить весь файл -> Run.
-- Затем отдельным запросом задать пароль админки (не короче 6 знаков, в репозиторий его не класть):
--   select gm_set_password('ваш пароль');
-- Все объекты начинаются с gm_ и не связаны с таблицами vx_ сайта VEXXO. Файл можно запускать повторно, данные сохранятся.

-- ---------- Таблицы ----------
create table if not exists gm_config (
  one boolean primary key default true check (one),
  sec int not null default 20 check (sec between 1 and 3600),
  cap int not null default 80 check (cap between 10 and 2000)
);
insert into gm_config default values on conflict do nothing;

-- epoch: номер общего начала. Когда он растёт, игра у всех начинается заново
alter table gm_config add column if not exists epoch int not null default 0;

-- Удалённые игроки: их игра начнётся заново под новым номером, а старый номер в список не вернётся
create table if not exists gm_gone (id uuid primary key, at timestamptz not null default now());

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
-- Облачное сохранение: rev растёт с каждой записью, dev показывает, с какого устройства она пришла
alter table gm_players add column if not exists save jsonb;
alter table gm_players add column if not exists saved_at timestamptz;
alter table gm_players add column if not exists rev int not null default 0;
alter table gm_players add column if not exists dev text;
create index if not exists gm_players_seen on gm_players (seen_at desc);

-- Изменения ресурсов. player пустой: для всех, кто уже играл в момент отправки
create table if not exists gm_cmds (
  id bigint generated always as identity primary key,
  player uuid references gm_players(id) on delete cascade,
  op jsonb not null,
  at timestamptz not null default now()
);
create index if not exists gm_cmds_player on gm_cmds (player, id);

-- Прошлые копии сохранений: раз в сутки и всякий раз, когда новая игра оказалась короче прежней. Хранятся 4 последние
create table if not exists gm_backups (
  player uuid not null references gm_players(id) on delete cascade,
  at timestamptz not null default clock_timestamp(),
  save jsonb not null,
  primary key (player, at)
);

-- События: их создаёт автор на своей странице, игра получает их сама
create table if not exists gm_events (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 40),
  txt text not null default '' check (char_length(txt) <= 200),
  kind text not null check (kind in ('coins2', 'xp2', 'energy2', 'goal')),
  act text check (act in ('give', 'merge', 'spend')),
  n int check (n between 1 and 9999),
  coins int not null default 0 check (coins between 0 and 99999),
  e int not null default 0 check (e between 0 and 999),
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  check (kind <> 'goal' or (act is not null and n is not null))
);

-- Конкурс «Образ дня»: наряд игрока на день (день считается по UTC). k: номер наряда для других игроков, сам игрок по нему не виден.
-- votes: сколько голосов получил наряд, voted: сколько раз в этот день голосовал его хозяин
create table if not exists gm_looks (
  player uuid not null references gm_players(id) on delete cascade,
  day date not null,
  k bigint generated always as identity unique,
  look jsonb not null,
  votes int not null default 0,
  voted int not null default 0,
  primary key (player, day)
);
create index if not exists gm_looks_day on gm_looks (day);

-- Кто сколько раз голосовал за день и за какие наряды. Отдельно от нарядов: голосовать можно и без своего
create table if not exists gm_look_votes (
  player uuid not null references gm_players(id) on delete cascade,
  day date not null,
  n int not null default 0,
  seen bigint[] not null default '{}',
  primary key (player, day)
);
create index if not exists gm_look_votes_day on gm_look_votes (day);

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
alter table gm_events enable row level security;
alter table gm_backups enable row level security;
alter table gm_gone enable row level security;
alter table gm_looks enable row level security;
alter table gm_look_votes enable row level security;
revoke all on gm_config, gm_players, gm_cmds, gm_events, gm_backups, gm_gone, gm_looks, gm_look_votes, gm_pass, gm_tokens, gm_fails from public, anon, authenticated;
revoke all on sequence gm_cmds_id_seq, gm_events_id_seq, gm_looks_k_seq from public, anon, authenticated;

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
  if char_length(coalesce(p_pass, '')) not between 6 and 200 then raise exception 'Пароль должен быть от 6 до 200 знаков'; end if;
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
-- События, которые идут сейчас
create or replace function gm_live() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'title', q.title, 'txt', q.txt, 'kind', q.kind, 'act', q.act, 'n', q.n,
      'coins', q.coins, 'e', q.e, 'left', ceil(extract(epoch from q.ends_at - now()))::bigint) order by q.ends_at), '[]'::jsonb)
  from (select * from gm_events where starts_at <= now() and ends_at > now() order by ends_at limit 5) q;
$$;

-- Насколько далеко зашла игра: глава, сцена, заказы
create or replace function gm_far(p jsonb) returns bigint
language sql immutable set search_path = public as $$
  select coalesce(gm_int(p, 'cap', 0, 999), 0)::bigint * 100000000 + coalesce(gm_int(p, 'sc', 0, 999), 0) * 100000 + coalesce(gm_int(p, 'done', 0, 99999), 0);
$$;

-- Игрок сообщает своё состояние и сохранение, получает настройки и новые изменения. id случайный и служит ключом игрока
drop function if exists gm_sync(uuid, text, jsonb, bigint);
create or replace function gm_sync(p_id uuid, p_name text, p_state jsonb, p_cursor bigint, p_save jsonb default null, p_rev int default null, p_dev text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  c gm_config; pl gm_players; cur bigint; top bigint; ok boolean;
  st jsonb := jsonb_strip_nulls(jsonb_build_object(
    'coins', gm_int(p_state, 'coins', 0, 9999999), 'e', gm_int(p_state, 'e', 0, 99999), 'lvl', gm_int(p_state, 'lvl', 1, 999),
    'max', gm_int(p_state, 'max', 0, 99999), 'ch', gm_int(p_state, 'ch', 0, 99), 'done', gm_int(p_state, 'done', 0, 999999),
    'room', gm_int(p_state, 'room', 0, 99), 'g', gm_int(p_state, 'g', 0, 99)));
  -- g: номер движка игры. Старая открытая версия не знает новых полей и записала бы сохранение без них
  older boolean;
  nm text := left(btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]]', '', 'g')), 24);
begin
  select * into c from gm_config;
  if p_id is null then return jsonb_build_object('sec', c.sec, 'cap', c.cap, 'cmds', '[]'::jsonb); end if;
  if exists (select 1 from gm_gone where id = p_id) then return jsonb_build_object('gone', true, 'sec', c.sec, 'cap', c.cap, 'cmds', '[]'::jsonb); end if;
  select * into pl from gm_players where id = p_id for update;
  if pl.id is null then
    select coalesce(max(id), 0) into top from gm_cmds;
    -- Не больше 300 новых игроков в час: иначе один скрипт быстро займёт все места
    if (select count(*) from gm_players) >= 10000 or (select count(*) from gm_players where first_at > now() - interval '1 hour') >= 300 then
      return jsonb_build_object('sec', c.sec, 'cap', c.cap, 'cursor', top, 'cmds', '[]'::jsonb);
    end if;
    insert into gm_players(id, name, state, cursor) values (p_id, nm, st, top) on conflict (id) do nothing;
    select * into pl from gm_players where id = p_id for update;
  end if;
  -- С другого устройства уже сохранили более новую игру: старая копия её не затирает
  if pl.save is not null and pl.rev > coalesce(p_rev, 0) and pl.dev is distinct from left(p_dev, 40) then
    return jsonb_build_object('newer', pl.save, 'rev', pl.rev);
  end if;
  older := coalesce(gm_int(p_state, 'g', 0, 99), 0) < coalesce(gm_int(pl.state, 'g', 0, 99), 0);
  if older then st := st || jsonb_build_object('g', pl.state -> 'g'); end if;
  -- Число вроде 1e131071 в jsonb занимает пару байт, а в тексте сотню килобайт. Сначала отсекаем такие числа, потом меряем длину
  ok := coalesce(jsonb_typeof(p_save) = 'object' and not jsonb_path_exists(p_save, '$.** ? (@.type() == "number" && (@ > 1e15 || @ < -1e15 || (@ != 0 && @ > -1e-9 && @ < 1e-9)))'), false);
  if ok then ok := octet_length(p_save::text) <= 24000; end if;
  -- Сохранение из времён до общего сброса не принимаем: эта игра сейчас начнётся заново
  if ok and coalesce(gm_int(p_save -> 'net', 'ep', 0, 1000000), case when p_save -> 'net' ->> 'ep' = 'new' then c.epoch else 0 end) < c.epoch then ok := false; end if;
  if older then ok := false; end if;
  if ok and pl.save is not null and (gm_far(p_save) < gm_far(pl.save)
    or not exists (select 1 from gm_backups where player = p_id and at > now() - interval '20 hours')) then
    insert into gm_backups(player, save) values (p_id, pl.save) on conflict do nothing;
    delete from gm_backups where player = p_id and at not in (select at from gm_backups where player = p_id order by gm_far(save) desc, at desc limit 1)
      and at not in (select at from gm_backups where player = p_id order by at desc limit 3);
  end if;
  cur := greatest(0, coalesce(p_cursor, pl.cursor));
  update gm_players set name = nm, state = st, seen_at = now(), cursor = cur,
    save = case when ok then p_save else save end, saved_at = case when ok then now() else saved_at end,
    rev = rev + ok::int, dev = case when ok then left(p_dev, 40) else dev end
  where id = p_id returning * into pl;
  return jsonb_build_object('sec', coalesce(pl.sec, c.sec), 'cap', coalesce(pl.cap, c.cap), 'cursor', cur, 'rev', pl.rev, 'saved', ok, 'old', older, 'epoch', c.epoch, 'events', gm_live(),
    'cmds', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'op', q.op) order by q.id)
      from (select id, op from gm_cmds where id > cur and (player = p_id or player is null) order by id limit 50) q), '[]'::jsonb));
end $$;

-- Вернуть сохранение по личной ссылке игрока
create or replace function gm_load(p_id uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('save', save, 'rev', rev, 'name', name) from gm_players where id = p_id and save is not null;
$$;

-- ---------- Конкурс «Образ дня» ----------
-- Наряд: только известные поля, короткие названия вещей, до 6 чисел своего платья и внешность lk: до 12 коротких номеров из списков art-look.js
create or replace function gm_look_ok(p jsonb) returns boolean
language plpgsql immutable set search_path = public as $$
begin
  -- Размер в памяти проверяем раньше текста: огромное число в jsonb маленькое, а в тексте нет
  if coalesce(jsonb_typeof(p), '') <> 'object' or pg_column_size(p) > 600 then return false; end if;
  if octet_length(p::text) > 300 or not p ?& array['dress', 'hair', 'hat', 'neck', 'shoe'] then return false; end if;
  if exists (select 1 from jsonb_each(p) q where q.key not in ('own', 'lk')
    and (q.key not in ('dress', 'hair', 'hat', 'neck', 'shoe') or jsonb_typeof(q.value) <> 'string' or q.value #>> '{}' !~ '^[a-z0-9]{1,12}$')) then return false; end if;
  if p ? 'lk' then
    if jsonb_typeof(p -> 'lk') <> 'array' then return false; end if;
    if jsonb_array_length(p -> 'lk') > 12 or exists (select 1 from jsonb_array_elements(p -> 'lk') q where q.value::text !~ '^[1-5]?[0-9]$') then return false; end if;
  end if;
  if not p ? 'own' then return true; end if;
  if jsonb_typeof(p -> 'own') <> 'array' then return false; end if;
  return jsonb_array_length(p -> 'own') <= 6
    and not exists (select 1 from jsonb_array_elements(p -> 'own') q where q.value::text !~ '^(null|[0-9]|1[0-9]|20)$');
end $$;

-- Может ли игрок участвовать. До конца запроса его не удалят, а общий сброс подождёт: иначе наряд или голос остался бы после них
create or replace function gm_look_in(p_id uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock_shared(7230003);
  if exists (select 1 from gm_gone where id = p_id) then return false; end if;
  perform 1 from gm_players where id = p_id for no key update;
  return found;
end $$;

-- Поставить наряд на сегодня. До конца дня его можно менять, номер и голоса остаются
create or replace function gm_look_put(p_id uuid, p_look jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date;
begin
  if not gm_look_ok(p_look) then return jsonb_build_object('ok', false, 'error', 'look'); end if;
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  update gm_looks set look = p_look where player = p_id and day = d;
  if not found then
    insert into gm_looks(player, day, look) values (p_id, d, p_look) on conflict (player, day) do update set look = excluded.look;
    -- Старое убираем понемногу и только при первом наряде игрока за день. Строки, занятые другим запросом, пропускаем
    delete from gm_looks where k in (select k from gm_looks where day < d - 14 order by day limit 200 for update skip locked);
    delete from gm_look_votes where (player, day) in (select player, day from gm_look_votes where day < d - 14 order by day limit 200 for update skip locked);
  end if;
  return jsonb_build_object('ok', true, 'day', d);
end $$;

-- До 12 случайных нарядов дня: без своего и без тех, за которые игрок уже голосовал. Внешность lk отдаём рядом с нарядом, а не в нём: прежняя версия игры наряд с лишним полем не берёт. Ни имён, ни номеров игроков здесь нет
create or replace function gm_look_list(p_id uuid) returns jsonb
language sql volatile security definer set search_path = public as $$
  select jsonb_build_object('day', (now() at time zone 'utc')::date, 'looks', coalesce((select jsonb_agg(jsonb_build_object('k', q.k, 'look', q.look - 'lk') || case when q.look ? 'lk' then jsonb_build_object('lk', q.look -> 'lk') else '{}' end)
    from (select k, look from gm_looks where day = (now() at time zone 'utc')::date and player <> p_id
      and exists (select 1 from gm_players where id = p_id) and not exists (select 1 from gm_gone where id = p_id)
      and k <> all (coalesce((select seen from gm_look_votes where player = p_id and day = (now() at time zone 'utc')::date), '{}'))
      order by random() limit 12) q), '[]'::jsonb));
$$;

-- Голос за наряд: сегодняшний, чужой, один раз и не больше 15 за день
create or replace function gm_look_vote(p_id uuid, p_win bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date; who uuid;
begin
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  -- Свой и чужой наряд занимаем сразу и по порядку номеров: два игрока могут в один миг голосовать друг за друга
  perform 1 from gm_looks where day = d and (k = p_win or player = p_id) order by k for update;
  select player into who from gm_looks where k = p_win and day = d;
  if who is null then return jsonb_build_object('ok', false, 'error', 'nolook'); end if;
  if who = p_id then return jsonb_build_object('ok', false, 'error', 'own'); end if;
  insert into gm_look_votes as v (player, day, n, seen) values (p_id, d, 1, array[p_win])
    on conflict (player, day) do update set n = v.n + 1, seen = v.seen || p_win where v.n < 15 and p_win <> all (v.seen);
  if not found then
    return jsonb_build_object('ok', false, 'error', case when exists (select 1 from gm_look_votes where player = p_id and day = d and p_win = any (seen)) then 'again' else 'limit' end);
  end if;
  update gm_looks set votes = votes + (k = p_win)::int, voted = voted + (player = p_id)::int where day = d and (k = p_win or player = p_id);
  return jsonb_build_object('ok', true);
end $$;

-- Сколько голосов других игроков получил свой наряд за день
create or replace function gm_look_mine(p_id uuid, p_day date) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('votes', coalesce((select votes from gm_looks where player = p_id and day = p_day), 0));
$$;

-- ---------- Гранд-показ месяца ----------
-- Три выхода игрока на месяц (месяц по UTC, хранится первым числом). looks: массив из трёх нарядов, пустой выход это null.
-- k: номер показа для других игроков, сам игрок по нему не виден. votes: сколько голосов получили все его выходы
create table if not exists gm_galas (
  player uuid not null references gm_players(id) on delete cascade,
  month date not null check (extract(day from month) = 1),
  k bigint generated always as identity unique,
  looks jsonb not null,
  votes int not null default 0,
  primary key (player, month)
);
create index if not exists gm_galas_month on gm_galas (month);

-- Кто и как голосовал в этом месяце. n: голоса за день day, seen: выходы, за которые голос уже отдан (k * 3 + номер выхода 0..2)
create table if not exists gm_gala_votes (
  player uuid not null references gm_players(id) on delete cascade,
  month date not null,
  day date not null,
  n int not null default 0,
  seen bigint[] not null default '{}',
  primary key (player, month)
);
create index if not exists gm_gala_votes_month on gm_gala_votes (month);

-- Прямого доступа к таблицам нет: только через функции ниже
alter table gm_galas enable row level security;
alter table gm_gala_votes enable row level security;
revoke all on gm_galas, gm_gala_votes from public, anon, authenticated;
revoke all on sequence gm_galas_k_seq from public, anon, authenticated;

-- Первое число нынешнего месяца по UTC
create or replace function gm_gala_month() returns date
language sql stable set search_path = public as $$
  select date_trunc('month', now() at time zone 'utc')::date;
$$;

-- Ровно три выхода: каждый либо null, либо наряд, который принял бы «Образ дня». Хотя бы один не пустой
create or replace function gm_gala_ok(p jsonb) returns boolean
language plpgsql immutable set search_path = public as $$
begin
  if coalesce(jsonb_typeof(p), '') <> 'array' then return false; end if;
  -- Общий текст не строим: огромное число в jsonb маленькое, а в тексте нет. Размер каждого наряда проверяет gm_look_ok
  if jsonb_array_length(p) <> 3 or pg_column_size(p) > 2000 or p = '[null, null, null]'::jsonb then return false; end if;
  return not exists (select 1 from jsonb_array_elements(p) q where jsonb_typeof(q.value) <> 'null' and not gm_look_ok(q.value));
end $$;

-- Поставить выходы на этот месяц. До конца месяца их можно менять, номер и голоса остаются
create or replace function gm_gala_put(p_id uuid, p_looks jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare m date := gm_gala_month();
begin
  if not gm_gala_ok(p_looks) then return jsonb_build_object('ok', false, 'error', 'look'); end if;
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  update gm_galas set looks = p_looks where player = p_id and month = m;
  if not found then
    insert into gm_galas(player, month, looks) values (p_id, m, p_looks) on conflict (player, month) do update set looks = excluded.looks;
    -- Старое убираем понемногу: храним три прошлых месяца. Строки, занятые другим запросом, пропускаем
    delete from gm_galas where k in (select k from gm_galas where month < m - interval '3 months' order by month limit 200 for update skip locked);
    delete from gm_gala_votes where (player, month) in (select player, month from gm_gala_votes where month < m - interval '3 months' order by month limit 200 for update skip locked);
  end if;
  return jsonb_build_object('ok', true, 'month', m);
end $$;

-- До 12 случайных выходов месяца: без своих и без тех, за которые игрок уже голосовал. i: номер выхода 0..2. Ни имён, ни номеров игроков здесь нет
create or replace function gm_gala_list(p_id uuid) returns jsonb
language sql volatile security definer set search_path = public as $$
  select jsonb_build_object('month', gm_gala_month(), 'looks', coalesce((select jsonb_agg(jsonb_build_object('k', q.k, 'i', q.i, 'look', q.look - 'lk') || case when q.look ? 'lk' then jsonb_build_object('lk', q.look -> 'lk') else '{}' end)
    from (select g.k, (l.n - 1)::int as i, l.look
      from (select k, looks from gm_galas where month = gm_gala_month() and player <> p_id
          and exists (select 1 from gm_players where id = p_id) and not exists (select 1 from gm_gone where id = p_id)
          order by random() limit 60) g, jsonb_array_elements(g.looks) with ordinality l(look, n)
      where jsonb_typeof(l.look) = 'object'
        and g.k * 3 + l.n - 1 <> all (coalesce((select seen from gm_gala_votes where player = p_id and month = gm_gala_month()), '{}'))
      order by random() limit 12) q), '[]'::jsonb));
$$;

-- Голос за выход p_i (0..2) показа p_win: этого месяца, чужой, один раз за месяц и не больше 5 за день
create or replace function gm_gala_vote(p_id uuid, p_win bigint, p_i int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare m date := gm_gala_month(); d date := (now() at time zone 'utc')::date; g gm_galas; x bigint;
begin
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  -- Порядок замков у всех один: сначала показ, потом счёт голосов
  select * into g from gm_galas where k = p_win and month = m for update;
  if g.k is null or p_i is null or p_i not between 0 and 2 or jsonb_typeof(g.looks -> p_i) is distinct from 'object' then return jsonb_build_object('ok', false, 'error', 'nolook'); end if;
  if g.player = p_id then return jsonb_build_object('ok', false, 'error', 'own'); end if;
  x := g.k * 3 + p_i;
  insert into gm_gala_votes as v (player, month, day, n, seen) values (p_id, m, d, 1, array[x])
    on conflict (player, month) do update set n = case when v.day = d then v.n + 1 else 1 end, day = d, seen = v.seen || x
    where (v.day <> d or v.n < 5) and x <> all (v.seen);
  if not found then
    return jsonb_build_object('ok', false, 'error', case when exists (select 1 from gm_gala_votes where player = p_id and month = m and x = any (seen)) then 'again' else 'limit' end);
  end if;
  update gm_galas set votes = votes + 1 where k = g.k;
  return jsonb_build_object('ok', true);
end $$;

-- Сколько голосов других игроков получил свой показ за месяц. Подходит любое число этого месяца
create or replace function gm_gala_mine(p_id uuid, p_month date) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('votes', coalesce((select votes from gm_galas where player = p_id and month = p_month - (extract(day from p_month)::int - 1)), 0));
$$;

-- ---------- Для админ-панели ----------
-- Неверные попытки считаются: после 10 за 10 минут вход закрывается. Ошибка возвращается значением, чтобы попытка записалась
alter table gm_fails add column if not exists ip text not null default '';
create or replace function gm_login(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare p gm_pass; t text; h jsonb := nullif(current_setting('request.headers', true), '')::jsonb; who text;
begin
  -- Счёт свой у каждого адреса (у IPv6 у каждой сети /64), чтобы чужие попытки не закрывали вход автору. Общий предел: от перебора с многих адресов
  who := left(array_to_string((string_to_array(coalesce(h ->> 'cf-connecting-ip', h ->> 'x-forwarded-for', ''), ':'))[1:4], ':'), 60);
  perform pg_advisory_xact_lock(7230001);
  if (select count(*) from gm_fails where at > now() - interval '10 minutes' and ip = who) >= 10
    or (select count(*) from gm_fails where at > now() - interval '10 minutes') >= 2000 then return jsonb_build_object('error', 'wait'); end if;
  select * into p from gm_pass;
  if p.hash is null then return jsonb_build_object('error', 'nopass'); end if;
  if left(coalesce(p_pass, ''), 200) = '' or gm_hash(p.salt, left(p_pass, 200)) <> p.hash then
    delete from gm_fails where at < now() - interval '1 day';
    insert into gm_fails(ip) values (who);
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
declare o jsonb; lo int;
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  lo := case when p_op ->> 'm' = 'add' then -999999 else 0 end;
  o := jsonb_strip_nulls(jsonb_build_object('coins', gm_int(p_op, 'coins', lo, 999999), 'e', gm_int(p_op, 'e', greatest(lo, -9999), 9999), 'lvl', gm_int(p_op, 'lvl', 1, 99)));
  if o = '{}'::jsonb or coalesce(p_op ->> 'm', '') not in ('add', 'set') then return jsonb_build_object('error', 'empty'); end if;
  if p_player is not null and not exists (select 1 from gm_players where id = p_player) then return jsonb_build_object('error', 'noplayer'); end if;
  -- Очередь по одному, чтобы номера изменений появлялись строго по порядку
  perform pg_advisory_xact_lock(7230002);
  insert into gm_cmds(player, op) values (p_player, o || jsonb_build_object('m', p_op ->> 'm'));
  return jsonb_build_object('ok', true);
end $$;

-- Прошлые копии игрока и возврат к одной из них. Нынешняя игра при возврате тоже попадает в копии
create or replace function gm_admin_backups(p_token text, p_player uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  return jsonb_build_object('list', coalesce((select jsonb_agg(jsonb_build_object('at', at, 'ago', extract(epoch from now() - at)::bigint, 'ch', gm_int(save, 'cap', 0, 99),
    'sc', gm_int(save, 'sc', 0, 99), 'done', gm_int(save, 'done', 0, 999999), 'coins', gm_int(save, 'coins', 0, 9999999), 'lvl', gm_int(save, 'lvl', 0, 999)) order by at desc)
    from gm_backups where player = p_player), '[]'::jsonb));
end $$;

create or replace function gm_admin_restore(p_token text, p_player uuid, p_at timestamptz) returns jsonb
language plpgsql security definer set search_path = public as $$
declare b jsonb; pl gm_players;
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  select * into pl from gm_players where id = p_player for update;
  select save into b from gm_backups where player = p_player and at = p_at;
  if b is null then return jsonb_build_object('error', 'nobackup'); end if;
  if pl.save is not null then insert into gm_backups(player, save) values (p_player, pl.save) on conflict do nothing; end if;
  -- net.n: счётчик, по которому игра понимает, что это решение, а не просто старая копия
  b := b || jsonb_build_object('net', coalesce(b -> 'net', '{}'::jsonb) || jsonb_build_object('n', greatest(coalesce(gm_int(b -> 'net', 'n', 0, 1000000), 0), coalesce(gm_int(pl.save -> 'net', 'n', 0, 1000000), 0)) + 1,
    'ep', (select epoch from gm_config)));
  update gm_players set save = b, rev = rev + 1, dev = 'admin', saved_at = now() where id = p_player;
  return jsonb_build_object('ok', true);
end $$;

-- Удалить игрока вместе с сохранением и копиями
create or replace function gm_admin_delete(p_token text, p_player uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  if not exists (select 1 from gm_players where id = p_player) then return jsonb_build_object('error', 'noplayer'); end if;
  insert into gm_gone(id) values (p_player) on conflict do nothing;
  delete from gm_players where id = p_player;
  return jsonb_build_object('ok', true);
end $$;

-- Начать игру заново у всех. Прежние сохранения остаются в копиях, имена и личные настройки энергии не меняются. Наряды конкурсов и голоса убираются
create or replace function gm_reset_all() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  -- Ждём тех, кто прямо сейчас ставит наряд или голосует: новые подождут конца сброса
  perform pg_advisory_xact_lock(7230003);
  insert into gm_backups(player, save) select id, save from gm_players where save is not null on conflict do nothing;
  update gm_config set epoch = epoch + 1 where one;
  delete from gm_cmds where true;
  update gm_players set save = null, saved_at = null, state = '{}'::jsonb where true;
  get diagnostics n = row_count;
  delete from gm_look_votes where true;
  delete from gm_looks where true;
  delete from gm_gala_votes where true;
  delete from gm_galas where true;
  delete from gm_pod_votes where true;
  delete from gm_pods where true;
  delete from gm_pod_rates where true;
  return n;
end $$;

create or replace function gm_admin_reset(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'n', gm_reset_all());
end $$;

-- Создать событие. p: {title, txt, kind, act, n, coins, e, wait: дней до начала, days: сколько дней идёт}
create or replace function gm_admin_event(p_token text, p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare ttl text; k text; st timestamptz;
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  ttl := left(btrim(coalesce(p ->> 'title', '')), 40); k := p ->> 'kind';
  if ttl = '' or coalesce(k, '') not in ('coins2', 'xp2', 'energy2', 'goal') or gm_int(p, 'days', 1, 90) is null
    or (k = 'goal' and (coalesce(p ->> 'act', '') not in ('give', 'merge', 'spend') or gm_int(p, 'n', 1, 9999) is null))
    then return jsonb_build_object('error', 'empty'); end if;
  if (select count(*) from gm_events where ends_at > now()) >= 20 then return jsonb_build_object('error', 'many'); end if;
  st := now() + make_interval(days => coalesce(gm_int(p, 'wait', 0, 365), 0));
  insert into gm_events(title, txt, kind, act, n, coins, e, starts_at, ends_at) values (ttl, left(btrim(coalesce(p ->> 'txt', '')), 200), k,
    case when k = 'goal' then p ->> 'act' end, case when k = 'goal' then gm_int(p, 'n', 1, 9999) end,
    case when k = 'goal' then coalesce(gm_int(p, 'coins', 0, 99999), 0) else 0 end, case when k = 'goal' then coalesce(gm_int(p, 'e', 0, 999), 0) else 0 end,
    st, st + make_interval(days => gm_int(p, 'days', 1, 90)));
  return jsonb_build_object('ok', true);
end $$;

create or replace function gm_admin_event_stop(p_token text, p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not gm_ok(p_token) then return jsonb_build_object('error', 'forbidden'); end if;
  update gm_events set ends_at = now(), starts_at = least(starts_at, now()) where id = p_id and ends_at > now();
  return jsonb_build_object('ok', found);
end $$;

-- ---------- Права ----------
revoke all on function gm_hash(text, text), gm_set_password(text), gm_ok(text), gm_live(), gm_reset_all(), gm_far(jsonb), gm_int(jsonb, text, int, int), gm_look_ok(jsonb), gm_look_in(uuid) from public, anon, authenticated;
revoke all on function gm_sync(uuid, text, jsonb, bigint, jsonb, int, text), gm_load(uuid), gm_login(text), gm_logout(text), gm_admin_load(text), gm_admin_config(text, int, int), gm_admin_player(text, uuid, int, int), gm_admin_send(text, uuid, jsonb), gm_admin_event(text, jsonb), gm_admin_event_stop(text, bigint), gm_admin_backups(text, uuid), gm_admin_restore(text, uuid, timestamptz), gm_admin_delete(text, uuid), gm_admin_reset(text), gm_look_put(uuid, jsonb), gm_look_list(uuid), gm_look_vote(uuid, bigint), gm_look_mine(uuid, date) from public;
grant execute on function gm_sync(uuid, text, jsonb, bigint, jsonb, int, text), gm_load(uuid), gm_login(text), gm_logout(text), gm_admin_load(text), gm_admin_config(text, int, int), gm_admin_player(text, uuid, int, int), gm_admin_send(text, uuid, jsonb), gm_admin_event(text, jsonb), gm_admin_event_stop(text, bigint), gm_admin_backups(text, uuid), gm_admin_restore(text, uuid, timestamptz), gm_admin_delete(text, uuid), gm_admin_reset(text), gm_look_put(uuid, jsonb), gm_look_list(uuid), gm_look_vote(uuid, bigint), gm_look_mine(uuid, date) to anon, authenticated;
revoke all on function gm_gala_month(), gm_gala_ok(jsonb) from public, anon, authenticated;
revoke all on function gm_gala_put(uuid, jsonb), gm_gala_list(uuid), gm_gala_vote(uuid, bigint, int), gm_gala_mine(uuid, date) from public;
grant execute on function gm_gala_put(uuid, jsonb), gm_gala_list(uuid), gm_gala_vote(uuid, bigint, int), gm_gala_mine(uuid, date) to anon, authenticated;
-- ---------- Подиум: гости дня и рейтинг ----------
-- Запускать весь файл целиком, а не только этот раздел: сброс игры выше (gm_reset_all) тоже чистит эти таблицы. Повторный запуск безопасен
-- Наряд игрока на тему дня. Отдельно от «Образа дня»: своя тема и свои голоса. k: номер наряда для других, сам игрок по нему не виден
create table if not exists gm_pods (
  player uuid not null references gm_players(id) on delete cascade,
  day date not null,
  k bigint generated always as identity unique,
  look jsonb not null,
  votes int not null default 0,
  primary key (player, day)
);
create index if not exists gm_pods_day on gm_pods (day);
create table if not exists gm_pod_votes (
  player uuid not null references gm_players(id) on delete cascade,
  day date not null,
  n int not null default 0,
  seen bigint[] not null default '{}',
  primary key (player, day)
);
create index if not exists gm_pod_votes_day on gm_pod_votes (day);
-- Очки рейтинга присылает сама игра, поэтому они только для места без имён, наград за них нет. Первый раз не больше 600, за день растут не больше чем на 300
create table if not exists gm_pod_rates (
  player uuid primary key references gm_players(id) on delete cascade,
  pts int not null,
  day date not null,
  base int not null
);
alter table gm_pods enable row level security;
alter table gm_pod_votes enable row level security;
alter table gm_pod_rates enable row level security;
revoke all on gm_pods, gm_pod_votes, gm_pod_rates from public, anon, authenticated;
revoke all on sequence gm_pods_k_seq from public, anon, authenticated;

create or replace function gm_pod_put(p_id uuid, p_look jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date;
begin
  if not gm_look_ok(p_look) then return jsonb_build_object('ok', false, 'error', 'look'); end if;
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  -- Другой наряд начинает с нуля и под новым номером: голоса отдавали не ему
  update gm_pods set look = p_look, votes = 0, k = default where player = p_id and day = d and look is distinct from p_look;
  if not found then
    insert into gm_pods(player, day, look) values (p_id, d, p_look) on conflict (player, day) do nothing;
    delete from gm_pods where k in (select k from gm_pods where day < d - 14 order by day limit 200 for update skip locked);
    delete from gm_pod_votes where (player, day) in (select player, day from gm_pod_votes where day < d - 14 order by day limit 200 for update skip locked);
  end if;
  return jsonb_build_object('ok', true, 'day', d);
end $$;

-- Наряд для показа: внешность lk рядом, а не внутри, как в gm_look_list
create or replace function gm_pod_show(p_look jsonb) returns jsonb
language sql immutable set search_path = public as $$
  select jsonb_build_object('look', p_look - 'lk') || case when p_look ? 'lk' then jsonb_build_object('lk', p_look -> 'lk') else '{}' end;
$$;

-- До 12 чужих нарядов дня, по три лучших вчера и за семь прошлых дней (игра возьмёт первый, чьи вещи знает), своё место среди живых игроков. Ни имён, ни номеров игроков здесь нет
create or replace function gm_pod_list(p_id uuid) returns jsonb
language sql volatile security definer set search_path = public as $$
  with t as (select (now() at time zone 'utc')::date as d), me as (select id from gm_players where id = p_id and not exists (select 1 from gm_gone where id = p_id))
  select jsonb_build_object(
    'looks', coalesce((select jsonb_agg(jsonb_build_object('k', q.k) || gm_pod_show(q.look)) from (select g.k, g.look from gm_pods g, t where g.day = t.d and g.player <> p_id and exists (select 1 from me)
      and g.k <> all (coalesce((select v.seen from gm_pod_votes v where v.player = p_id and v.day = t.d), '{}')) order by random() limit 12) q), '[]'::jsonb),
    'day', coalesce((select jsonb_agg(gm_pod_show(q.look) || jsonb_build_object('v', q.votes, 'me', q.player = p_id) order by q.votes desc, q.k) from (select g.look, g.votes, g.player, g.k from gm_pods g, t, me where g.day = t.d - 1 and g.votes > 0 order by g.votes desc, g.k limit 3) q), '[]'::jsonb),
    'week', coalesce((select jsonb_agg(gm_pod_show(q.look) || jsonb_build_object('v', q.votes, 'me', q.player = p_id) order by q.votes desc, q.k) from (select g.look, g.votes, g.player, g.k from gm_pods g, t, me where g.day between t.d - 7 and t.d - 1 and g.votes > 0 order by g.votes desc, g.k limit 3) q), '[]'::jsonb),
    'rate', (select jsonb_build_object('n', (select count(*) from gm_pod_rates a where a.day > t.d - 30), 'p', 1 + (select count(*) from gm_pod_rates a where a.day > t.d - 30 and a.pts > r.pts)) from gm_pod_rates r, t, me where r.player = p_id and r.day > t.d - 30));
$$;

-- Голос: сегодняшний чужой наряд, один раз и не больше 5 за день
create or replace function gm_pod_vote(p_id uuid, p_win bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date; who uuid;
begin
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  select player into who from gm_pods where k = p_win and day = d for update;
  if who is null then return jsonb_build_object('ok', false, 'error', 'nolook'); end if;
  if who = p_id then return jsonb_build_object('ok', false, 'error', 'own'); end if;
  insert into gm_pod_votes as v (player, day, n, seen) values (p_id, d, 1, array[p_win])
    on conflict (player, day) do update set n = v.n + 1, seen = v.seen || p_win where v.n < 5 and p_win <> all (v.seen);
  if not found then return jsonb_build_object('ok', false, 'error', 'limit'); end if;
  update gm_pods set votes = votes + 1 where k = p_win;
  return jsonb_build_object('ok', true);
end $$;

create or replace function gm_pod_rate(p_id uuid, p_pts int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date; x int := greatest(0, least(9999, coalesce(p_pts, 0)));
begin
  if not gm_look_in(p_id) then return jsonb_build_object('ok', false, 'error', 'noplayer'); end if;
  insert into gm_pod_rates as r (player, pts, day, base) values (p_id, least(x, 600), d, least(x, 600))
    on conflict (player) do update set base = case when r.day = d then r.base else r.pts end, day = d,
      pts = least(x, case when r.day = d then r.base else r.pts end + 300);
  return jsonb_build_object('ok', true);
end $$;

revoke all on function gm_pod_show(jsonb) from public, anon, authenticated;
revoke all on function gm_pod_put(uuid, jsonb), gm_pod_list(uuid), gm_pod_vote(uuid, bigint), gm_pod_rate(uuid, int) from public;
grant execute on function gm_pod_put(uuid, jsonb), gm_pod_list(uuid), gm_pod_vote(uuid, bigint), gm_pod_rate(uuid, int) to anon, authenticated;

notify pgrst, 'reload schema';
select 'Готово. Теперь задайте пароль: select gm_set_password(''...'');' as result;
