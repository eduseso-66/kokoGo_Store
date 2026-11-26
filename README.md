# KokoGO
Frontend de tienda con Next.js, React y TypeScript. Ejecuta npm ci y npm run dev. Para distribución estática ejecuta npm run build. Para abrir la versión compilada con Python: python3 -m http.server 8000 --directory out.

## Acceso
El catálogo es público. La ficha permite iniciar sesión para guardar la bolsa o iniciar una compra como invitado. Los invitados guardan bolsa y confirmación en la pestaña. Pedidos, favoritos y panel requieren una cuenta. El registro con correo y contraseña es local al navegador. Cada cuenta mantiene su propio espacio. Los perfiles de la versión anterior carecen de credenciales verificables y no se convierten en sesiones. La contraseña se deriva con PBKDF2. No hay un backend de autenticación, recuperación de contraseñas ni protección frente a quien modifique el almacenamiento del navegador. El panel opera en el espacio local de la cuenta, sin permisos administrativos sobre otros usuarios.

## Google
Configura un cliente OAuth de tipo aplicación web en Google Cloud. Añade los orígenes JavaScript exactos de desarrollo y despliegue. Copia .env.example a .env.local, coloca el ID público en NEXT_PUBLIC_GOOGLE_CLIENT_ID y recompila. No se necesita un secreto en el frontend. El botón oficial se habilita al compilar con ese ID. Se comprueban la firma, audiencia, emisor y caducidad de la credencial. Una cuenta de Google y otra de correo local se mantienen separadas. Antes de aceptar transacciones reales, valida la identidad en un servicio de confianza y aplica autorización en cada operación.

## Organización
pages/ contiene las rutas; components/ los formularios, navegación y bienvenida; lib/ el catálogo, las cuentas y el estado; styles/ el diseño responsivo. El checkout utiliza instrumentos predefinidos y no procesa pagos. La conexión de datos se configura en lib/supabase.ts.

## Funciones de la tienda
El catálogo combina categoría, subcategoría, características, marca, precio y calificación. El envío usa tarifas locales según código postal. KOKO10 descuenta el 10 % del subtotal. El chatbot utiliza respuestas locales y el estado del último pedido. Las reseñas y la compra de demostración siguen en el navegador. Las nuevas suscripciones y consultas se envían a Supabase. Correo, paqueterías y soporte humano requieren servicios externos.

## Supabase
Proyecto: lwllokrgunpihqbihyti. El sitio usa exclusivamente la URL pública y la clave publicable. Se pueden sustituir al compilar con las variables de .env.example.

La migración supabase/migrations/202611260001_kokogo.sql crea el esquema y carga los siete productos iniciales en una transacción. Para una base vacía, ejecutar una vez desde SQL Editor del proyecto o mediante una migración autorizada. El archivo evita sobrescribir tablas existentes. Consultar SELECT id, name, price FROM public.products ORDER BY arrival para verificar la carga.

Al abrir la tienda se consulta products. Panel muestra la fuente activa. Si la consulta falla se usa el catálogo incluido. Newsletter usa subscribe_newsletter y Contacto inserta en contact_requests; los formularios confirman únicamente tras recibir una respuesta correcta. No se envían registros históricos del navegador. Los pedidos y el pago continúan siendo demostrativos. El esquema privado queda preparado para usuarios de Supabase Auth; los perfiles locales no equivalen a usuarios autenticados de Supabase. Las escrituras comerciales de pedidos no están concedidas al navegador.
