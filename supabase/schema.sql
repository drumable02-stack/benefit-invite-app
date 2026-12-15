begin;
create table invites(
 id uuid primary key default gen_random_uuid(), seq bigserial unique,
 created_at timestamptz not null default clock_timestamp(),
 owner_id uuid not null default auth.uid(), service text not null check(service in ('ktmmobile','umobile','sktair','moyo','kurly','ohouse','coupangeats','cjthemarket','shopback','kbank','monimo','hanamoney','cashwalk','lime','tiktoklite')),
 code text not null check(length(code) between 1 and 2048),
 capacity int not null check(capacity between 1 and 50),
 assigned int not null default 0 check(assigned between 0 and capacity),
 reports int not null default 0, paused boolean not null default false, deleted boolean not null default false);
create index fifo on invites(service,created_at,seq) where not deleted and not paused;
create table claims(invite_id uuid references invites,recipient uuid default auth.uid(),claimed_at timestamptz default clock_timestamp(),primary key(invite_id,recipient));
create table reports(invite_id uuid,recipient uuid default auth.uid(),primary key(invite_id,recipient),foreign key(invite_id,recipient) references claims);
create table service_requests(id bigserial primary key,requester uuid not null default auth.uid(),title text not null check(length(title) between 1 and 100));
-- Broadcast only an invalidation signal.
create table invite_updates(service text primary key,changed timestamptz);
alter publication supabase_realtime add table invite_updates;
alter table invites enable row level security;
alter table claims enable row level security;
alter table reports enable row level security;
alter table service_requests enable row level security;
alter table invite_updates enable row level security;
revoke all on invites,claims,reports,service_requests,invite_updates from public,anon,authenticated;
grant select on invites,claims,reports,service_requests,invite_updates to authenticated;
create policy own on invites for select to authenticated using(owner_id=auth.uid());
create policy own on claims for select to authenticated using(recipient=auth.uid());
create policy own on reports for select to authenticated using(recipient=auth.uid());
create policy own on service_requests for select to authenticated using(requester=auth.uid());
create policy updates on invite_updates for select to authenticated using(true);
create function notify_change() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 insert into invite_updates values(new.service,clock_timestamp()) on conflict(service) do update set changed=excluded.changed;
 return new;
end $$;
create trigger changed after insert or update on invites for each row execute function notify_change();

create function create_invite(s text,v text,n int) returns void language plpgsql security definer set search_path=public,pg_temp as $$
begin
 perform pg_advisory_xact_lock(hashtext(s));
 insert into invites(service,code,capacity) values(s,btrim(v),n);
end $$;

create function claim_invite(s text) returns text language plpgsql security definer set search_path=public,pg_temp as $$
declare item invites;
begin
 perform pg_advisory_xact_lock(hashtext(s));
 select * into item from invites i where service=s and not deleted and not paused and assigned<capacity and owner_id<>auth.uid()
 and not exists(select from claims where invite_id=i.id and recipient=auth.uid())
 order by created_at asc, seq asc limit 1 for update;
 if not found then raise exception '받을 수 있는 초대장이 없어요'; end if;
 insert into claims(invite_id) values(item.id);
 update invites set assigned=assigned+1 where id=item.id;
 return item.code;
end $$;

create function set_invite_count(k uuid,n int) returns void language plpgsql security definer set search_path=public,pg_temp as $$
begin
 update invites set capacity=n where id=k and owner_id=auth.uid() and not deleted and n between greatest(1,assigned) and 50;
 if not found then raise exception '배정 수 이상 1~50명으로 설정해 주세요'; end if;
end $$;
create function toggle_invite_pause(k uuid) returns void language plpgsql security definer set search_path=public,pg_temp as $$
begin
 update invites set paused=not paused where id=k and owner_id=auth.uid() and not deleted and reports<3;
 if not found then raise exception '상태를 변경할 수 없어요'; end if;
end $$;
create function delete_invite(k uuid) returns void language sql security definer set search_path=public,pg_temp as $$
 update invites set deleted=true where id=k and owner_id=auth.uid()
$$;
create function report_invite(k uuid) returns void language plpgsql security definer set search_path=public,pg_temp as $$
begin
 insert into reports(invite_id) values(k);
 update invites set reports=reports+1, paused=paused or reports>=2 where id=k;
end $$;
create function submit_service_request(v text) returns void language sql security definer set search_path=public,pg_temp as $$
 insert into service_requests(title) values(btrim(v))
$$;
create function dashboard() returns jsonb language sql security definer set search_path=public,pg_temp as $$
 select jsonb_build_object(
 'counts',coalesce((select jsonb_object_agg(service,total) from
 (select service,sum(capacity-assigned) total from invites i where not deleted and not paused and owner_id<>auth.uid() and not exists(select from claims where invite_id=i.id and recipient=auth.uid()) group by service) t),'{}'),
 'mine',coalesce((select jsonb_agg(i order by seq desc) from invites i where owner_id=auth.uid() and not deleted),'[]'),
 'received',coalesce((select jsonb_agg(jsonb_build_object('id',i.id,'service',service,'code',code,'reported',r.recipient is not null) order by claimed_at desc)
 from claims c join invites i on i.id=c.invite_id left join reports r using(invite_id,recipient) where c.recipient=auth.uid()),'[]'))
$$;
do $$
declare fn regprocedure;
begin
 foreach fn in array array['create_invite(text,text,int)','claim_invite(text)','set_invite_count(uuid,int)','toggle_invite_pause(uuid)','delete_invite(uuid)','report_invite(uuid)','submit_service_request(text)','dashboard()']::regprocedure[] loop
 execute format('revoke execute on function %s from public,anon',fn);
 execute format('grant execute on function %s to authenticated',fn);
 end loop;
end $$;
commit;
