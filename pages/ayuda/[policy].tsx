import Link from "next/link";
import { Page } from "../../components/Store";
const policies = {
  privacidad: {
    title: "Aviso de privacidad",
    sections: [
      [
        "Invitados, opiniones y contacto",
        "La bolsa y los pedidos de invitado se guardan durante la sesión de la pestaña. Las opiniones incluyen el nombre de la cuenta y la calificación. Al suscribirte enviamos tu correo a la base de datos de KokoGO alojada en Supabase. El formulario de contacto también registra allí tu correo, asunto y mensaje. Borrar los datos del navegador no elimina estos registros. Puedes solicitar su eliminación desde Contacto.",
      ],
      [
        "Alcance",
        "Este aviso describe cómo la interfaz de KokoGO trata los datos al explorar productos, crear una cuenta, preparar una bolsa y consultar pedidos desde este navegador. Puedes recorrer el catálogo sin identificarte.",
      ],
      [
        "Registro y acceso",
        "Para registrarte con correo se solicita tu nombre, dirección electrónica y una contraseña. El navegador conserva un valor derivado de la contraseña y una sal aleatoria para comprobar futuros accesos. La sesión se mantiene en la pestaña y tiene una vigencia limitada.",
      ],
      [
        "Acceso con Google",
        "Cuando está habilitado, el botón de Google carga recursos de Google Identity Services. Si eliges ese acceso, Google comunica un identificador de cuenta, el correo verificado y, cuando está disponible, el nombre. La credencial se guarda durante la sesión para verificar su vigencia. KokoGO no recibe tu contraseña de Google.",
      ],
      [
        "Dirección y pedidos",
        "El nombre del destinatario, calle, ciudad y código postal permiten preparar la dirección y estimar el envío. Si guardas la dirección en Mi cuenta, podrás reutilizarla. La bolsa, los favoritos, los artículos confirmados, los importes, el método seleccionado y los motivos de reclamo se conservan en este navegador asociados al perfil. Evita incluir información bancaria o documentos de identidad en un reclamo.",
      ],
      [
        "Almacenamiento y destinatarios",
        "El navegador conserva la información del perfil en el dispositivo. KokoGO utiliza una marca local para recordar si ya viste la bienvenida. El alojamiento recibe las solicitudes necesarias para entregar las páginas. La tienda no transmite direcciones a proveedores, no envía campañas y no solicita números completos de tarjeta ni códigos de seguridad.",
      ],
      [
        "Consulta, corrección y eliminación",
        "Consulta tus compras en Mis pedidos y corrige tu nombre de entrega o dirección en Mi cuenta. Cerrar sesión termina el acceso desde esa pestaña y conserva el historial. Para eliminar los registros locales, borra los datos del sitio desde los ajustes de tu navegador. Esto elimina todas las cuentas y pedidos de KokoGO guardados en ese navegador; no podrás recuperarlos desde otro dispositivo.",
      ],
      [
        "Equipos compartidos y cambios",
        "En un equipo compartido, cierra la sesión al terminar. Quien tenga acceso al almacenamiento del navegador puede inspeccionar sus datos. Si se incorporan servicios externos de pedidos o almacenamiento, este aviso deberá actualizarse para explicar los nuevos usos y destinatarios.",
      ],
    ],
  },
  terminos: {
    title: "Términos de uso",
    sections: [
      [
        "Uso del catálogo",
        "Puedes consultar categorías, características y acabados de los productos. La disponibilidad, los precios y las opciones de envío se muestran en cada ficha y se revisan de nuevo en la bolsa. Todos los importes se expresan en pesos mexicanos.",
      ],
      [
        "Cuenta personal",
        "Puedes comprar como invitado. Una cuenta te permite guardar la bolsa, gestionar favoritos, consultar el historial y registrar reclamos. Usa un correo que controles y mantén privada tu contraseña. La cuenta creada con correo pertenece al navegador donde la registraste.",
      ],
      [
        "Bolsa y cantidades",
        "Agregar un artículo guarda la variante y la cantidad seleccionadas. Puedes sumar o quitar unidades antes de confirmar. Guardar un favorito o añadir un producto a la bolsa no reserva inventario ni genera un cargo.",
      ],
      [
        "Confirmación e importes",
        "Antes de confirmar, revisa los artículos, el acabado, las cantidades, la dirección y el costo de envío. El resumen distingue subtotal, envío y total. Si se rechaza el método seleccionado, puedes volver a intentarlo conservando la bolsa.",
      ],
      [
        "Alcance de los pedidos",
        "La confirmación crea un registro consultable en Mis pedidos. En esta versión no se efectúan cobros, transferencias ni envíos físicos. No deposites dinero por SPEI u OXXO ni introduzcas datos bancarios para completar el proceso.",
      ],
      [
        "Seguimiento y solicitudes",
        "El estado que aparece en Mis pedidos corresponde al último cambio registrado en el navegador. Para abrir una solicitud, selecciona el pedido y explica el problema. Puedes consultar su resolución en el mismo apartado.",
      ],
      [
        "Disponibilidad de la información",
        "El acceso a los registros depende de los datos guardados en este navegador. Usar otro dispositivo, navegar en modo privado o borrar los datos del sitio puede impedir consultar registros anteriores. Revisa el aviso de privacidad para conocer las opciones de consulta y eliminación.",
      ],
    ],
  },
  envios: {
    title: "Política de envío",
    sections: [
      [
        "Cobertura y cotización",
        "Escribe tu código postal de cinco dígitos para ver el importe antes de continuar. El envío estándar cuesta $59 o $79 MXN según la zona y estima de cuatro a siete días.",
      ],
      [
        "Modalidades",
        "Si todos los artículos admiten exprés, puedes elegirlo en el checkout por $60 MXN adicionales. El plazo estimado es de dos a tres días. La confirmación no genera una guía externa.",
      ],
    ],
  },
  empresa: {
    title: "Sobre KokoGO",
    sections: [
      [
        "Tecnología para tu espacio",
        "KokoGO es un proyecto de comercio electrónico de tecnología. Su selección reúne periféricos, audio, celulares y dispositivos para el hogar.",
      ],
      [
        "Cómo funciona la tienda",
        "El modelo de dropshipping plantea que el proveedor prepare y envíe el artículo. Esta etapa del proyecto reúne en una sola interfaz el catálogo, la selección de productos y el seguimiento del pedido.",
      ],
    ],
  },
  reembolsos: {
    title: "Devoluciones y reembolsos",
    sections: [
      [
        "Abrir una solicitud",
        "Desde Mis pedidos, elige la compra y describe qué ocurrió con el artículo o el acabado. Evita compartir datos financieros.",
      ],
      [
        "Consultar la respuesta",
        "El estado de la solicitud aparecerá junto al pedido. Los pedidos registrados en esta versión no generan movimientos bancarios.",
      ],
    ],
  },
};
type Key = keyof typeof policies;
export const getStaticPaths = () => ({
  paths: Object.keys(policies).map((policy) => ({ params: { policy } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { policy: Key } }) => ({
  props: { policy: params.policy },
});
export default function Policy({ policy }: { policy: Key }) {
  const p = policies[policy];
  return (
    <Page title={p.title}>
      <article className="policy">
        {p.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </article>
      <Link href="/ayuda/">Centro de ayuda</Link>
    </Page>
  );
}
