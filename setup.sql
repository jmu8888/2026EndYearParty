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
