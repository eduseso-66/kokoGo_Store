-- KokoGO. Migración inicial: ejecutar una vez en el proyecto indicado.
begin;
create table public.categories (name text primary key);
create table public.suppliers (name text primary key);
create table public.products (
 id text primary key check (id ~ '^[a-z0-9-]+$'), name text not null,
 category text not null references public.categories(name), brand text not null,
 supplier text not null references public.suppliers(name), price integer not null check(price>=0),
 previous integer not null check(previous>=0), stock integer not null check(stock>=0),
 rating numeric(2,1) not null check(rating between 0 and 5),
 description text not null, variants text[] not null check(cardinality(variants)>0),
 sub text not null, feature text not null, spec text not null, long text not null,
 arrival integer not null, popularity integer not null, fast boolean not null
);
create table public.profiles (user_id uuid primary key references auth.users(id) on delete cascade, display_name text not null);
create table public.addresses (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, recipient text not null, street text not null, city text not null, postal_code text not null check(postal_code ~ '^[0-9]{5}$'));
create table public.favorites (user_id uuid not null references auth.users(id) on delete cascade, product_id text not null references public.products(id), primary key(user_id,product_id));
create table public.cart_items (user_id uuid not null references auth.users(id) on delete cascade,product_id text not null references public.products(id), variant text not null, quantity integer not null check(quantity between 1 and 99),primary key(user_id,product_id,variant));
create table public.orders (id uuid primary key default gen_random_uuid(),user_id uuid references auth.users(id) on delete set null,created_at timestamptz not null default now(),status text not null default 'Confirmado',shipping_fee integer not null check(shipping_fee>=0),discount integer not null default 0 check(discount>=0),total integer not null check(total>=0),payment_method text not null,shipping_address jsonb not null);
create table public.order_items (order_id uuid not null references public.orders(id) on delete cascade, product_id text not null references public.products(id), product_name text not null,variant text not null,quantity integer not null check(quantity>0),unit_price integer not null check(unit_price>=0),primary key(order_id,product_id,variant));
create table public.claims (id uuid primary key default gen_random_uuid(), order_id uuid not null unique references public.orders(id),reason text not null check(length(trim(reason)) between 1 and 500),status text not null default 'Recibida');
create table public.reviews (user_id uuid not null references auth.users(id) on delete cascade, product_id text not null references public.products(id),rating smallint not null check(rating between 1 and 5),body text not null check(length(trim(body)) between 1 and 600),primary key(user_id,product_id));
create table public.newsletter_subscriptions (email text primary key check(email=lower(trim(email)) and length(email)<=254 and email like '%_@_%._%'), consent_at timestamptz not null default now());
create table public.contact_requests (id uuid primary key default gen_random_uuid(),email text not null check(length(email)<=254 and email like '%_@_%._%'),subject text not null check(subject in ('Productos','Pedido','Devolución','Otra consulta')),message text not null check(length(trim(message)) between 5 and 1000),created_at timestamptz not null default now());
do $$
declare t text;
begin
 foreach t in array array['categories','suppliers','products','profiles','addresses','favorites','cart_items','orders','order_items','claims','reviews','newsletter_subscriptions','contact_requests'] loop
 execute format('alter table public.%I enable row level security', t);
 execute format('revoke all on public.%I from public, anon, authenticated',t);
 end loop;
 foreach t in array array['categories','products','suppliers'] loop
 execute format('grant select on public.%I to anon, authenticated',t);
 execute format('create policy catalog_read on public.%I for select to anon, authenticated using (true)',t);
 end loop;
 foreach t in array array['profiles','addresses','favorites','cart_items','reviews'] loop
 execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 execute format('create policy own_rows on public.%I to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()))',t);
 end loop;
end $$;
grant select on public.orders,public.order_items,public.claims to authenticated;
create policy my_orders on public.orders for select to authenticated using(user_id=(select auth.uid()));
create policy my_order_items on public.order_items for select to authenticated using(exists(select from public.orders o where o.id=order_id and o.user_id=(select auth.uid())));
create policy my_claims on public.claims for select to authenticated using(exists(select from public.orders o where o.id=order_id and o.user_id=(select auth.uid())));
grant insert(order_id,reason) on public.claims to authenticated;
create policy open_claim on public.claims for insert to authenticated with check(exists(select from public.orders o where o.id=order_id and o.user_id=(select auth.uid())));
grant insert(email,subject,message) on public.contact_requests to anon,authenticated;
create policy submit_contact on public.contact_requests for insert to anon,authenticated with check(true);
-- La misma respuesta para una nueva suscripción y para un correo ya registrado.
create function public.subscribe_newsletter(address text) returns void language sql security definer set search_path='' as $$
 insert into public.newsletter_subscriptions(email) values(lower(trim(address))) on conflict do nothing;
$$;
revoke all on function public.subscribe_newsletter(text) from public;
grant execute on function public.subscribe_newsletter(text) to anon,authenticated;
create index addresses_user on public.addresses(user_id);
create index orders_user on public.orders(user_id);
create index products_category on public.products(category);
insert into public.categories(name) values ('Gaming'),('Accesorios'),('Celulares'),('Audio'),('Smart home');
insert into public.suppliers(name) values ('Tecno Sur'),('Estudio Norte');
insert into public.products(id,name,category,brand,price,previous,stock,sub,feature,spec,long,arrival,popularity,rating,description,variants,fast,supplier) values
('keys','Teclado Forma 65','Gaming','Forma',1190,1390,12,'Teclados','USB-C','65 %','Distribución compacta con flechas independientes. El cable USB-C permite conectar el teclado a tu equipo de escritorio.',0,91,4.8,'Teclas compactas con conexión USB-C y flechas dedicadas.',array['Lavanda','Grafito'],true,'Tecno Sur'),
('mouse','Mouse Órbita','Gaming','Órbita',490,490,8,'Ratones','Inalámbrico','Receptor USB','Su perfil bajo acompaña los movimientos de la mano. Conecta el receptor a un puerto USB para trabajar sin cable.',1,78,4.5,'Perfil bajo, conexión inalámbrica y receptor USB incluido.',array['Salvia','Grafito'],true,'Estudio Norte'),
('hub','Hub Nexo 4','Accesorios','Nexo',390,450,6,'Hubs','USB-C','4 puertos USB-A','Reúne hasta cuatro periféricos USB-A en una sola conexión USB-C para ordenar el escritorio.',2,83,4.7,'Cuatro puertos USB-A desde una conexión USB-C.',array['Plata','Grafito'],false,'Tecno Sur'),
('pad','Desk mat Plano','Accesorios','Forma',350,350,9,'Tapetes','Textil','70 × 30 cm','La base antideslizante ayuda a mantener el tapete en su lugar mientras deslizas el mouse por su superficie textil.',3,64,4.6,'Base antideslizante y superficie textil de 70 × 30 cm.',array['Terracota','Arena'],true,'Estudio Norte'),
('phone','Celular Nova Mini','Celulares','Nova',3490,3490,4,'Smartphones','USB-C','128 GB','La pantalla de seis pulgadas y el almacenamiento integrado reúnen aplicaciones y contenido en un equipo compacto.',4,70,4.4,'Pantalla de 6 pulgadas, 128 GB y carga por USB-C.',array['Azul','Niebla'],true,'Tecno Sur'),
('audio','Audífonos Onda','Audio','Órbita',790,890,7,'Audífonos','Bluetooth','Diadema acolchada','La conexión Bluetooth facilita escuchar música sin cable y la diadema acolchada distribuye el apoyo.',5,89,4.7,'Diadema acolchada con conexión Bluetooth para escuchar en movimiento.',array['Coral','Grafito'],false,'Estudio Norte'),
('lamp','Lámpara Halo','Smart home','Nexo',590,590,5,'Iluminación','Wi-Fi','2.4 GHz','Ajusta la iluminación ambiental del escritorio con una lámpara compatible con redes Wi-Fi de 2.4 GHz.',6,75,4.6,'Luz ambiental regulable para el escritorio. Conexión Wi-Fi de 2.4 GHz.',array['Menta','Marfil'],true,'Tecno Sur');
notify pgrst,'reload schema';
commit;
