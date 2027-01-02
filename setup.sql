create table public.attendance (
  id int primary key,
  present boolean not null default false
);
insert into public.attendance (id) select generate_series(1, 200);
alter table public.attendance enable row level security;
revoke all on public.attendance from anon, authenticated;
grant select, update (present) on public.attendance to anon;
create policy "read" on public.attendance for select to anon using (true);
create policy "tick" on public.attendance for update to anon using (true) with check (true);

-- 加“签到”栏（当天到场），和确认出席分开；可以重复运行
alter table public.attendance add column if not exists arrived boolean not null default false;
grant update (arrived) on public.attendance to anon;
notify pgrst, 'reload schema';

-- 管理页（admin.html）的设置：出席网页显示哪一栏，三个奖项的名额（空 = 不限）；可以重复运行
-- 密码只以加密形式存在数据库里。这个文件是公开的，运行前把“在这里填密码”换成真正的密码，不要存回这里。
create extension if not exists pgcrypto with schema extensions;
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  view_mode text not null default 'present' check (view_mode in ('all', 'present', 'arrived')),
  q1 int check (q1 >= 0), q2 int check (q2 >= 0), q3 int check (q3 >= 0)
);
insert into public.settings (id) values (1) on conflict do nothing;
alter table public.settings enable row level security;
revoke all on public.settings from anon, authenticated;
grant select on public.settings to anon;
drop policy if exists "read" on public.settings;
create policy "read" on public.settings for select to anon using (true);

create table if not exists public.admin_login (usr text primary key, hash text not null);
alter table public.admin_login enable row level security;
revoke all on public.admin_login from anon, authenticated;
insert into public.admin_login values ('admin', extensions.crypt('在这里填密码', extensions.gen_salt('bf')))
  on conflict (usr) do update set hash = excluded.hash;

-- 核对密码；带了 v 就同时保存设置
create or replace function public.admin_save(usr text, pwd text, v jsonb default null)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.admin_login a
                 where a.usr = admin_save.usr and a.hash = extensions.crypt(admin_save.pwd, a.hash)) then
    return false;
  end if;
  if v is not null then
    update public.settings set view_mode = v->>'view_mode',
      q1 = (v->>'q1')::int, q2 = (v->>'q2')::int, q3 = (v->>'q3')::int where id = 1;
  end if;
  return true;
end $$;
revoke execute on function public.admin_save(text, text, jsonb) from public;
grant execute on function public.admin_save(text, text, jsonb) to anon;
notify pgrst, 'reload schema';

-- 加“确认缺席”栏；可以重复运行
alter table public.attendance add column if not exists absent boolean not null default false;
grant update (absent) on public.attendance to anon;
update public.attendance set absent = true, present = false where id in (24, 53, 55, 72);
notify pgrst, 'reload schema';
