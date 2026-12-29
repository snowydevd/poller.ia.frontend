import type { Metadata } from "next";
import { Dato, PaginaLegal } from "@/components/pagina-legal";
import { legal, legalCompleto } from "@/legal";

export const metadata: Metadata = {
  title: "Política de privacidad | Poller.ia",
  description: "Qué datos pide Poller.ia, para qué los usa y cómo pedir que se corrijan o se borren.",
  robots: { index: legalCompleto },
};

export default function Privacidad() {
  return (
    <PaginaLegal
      titulo="Política de privacidad"
      resumen="Pedimos cuatro datos para avisarle cuando Poller.ia esté disponible. No los vendemos, no hacemos publicidad con ellos y puede pedir que los borremos."
    >
      <h2>Quién es responsable de sus datos</h2>
      <p>El responsable es <Dato campo="responsable" falta="nombre o razón social" />, persona física, con domicilio en <Dato campo="domicilio" falta="domicilio en Uruguay" />. Para cualquier consulta sobre sus datos, escriba a <Dato campo="correo" falta="correo de contacto" />.</p>

      <h2>Qué datos pedimos</h2>
      <p>En el formulario de la lista de espera pedimos su nombre, su celular, su localidad y la cantidad de galpones que tiene. También guardamos la fecha en que aceptó esta política. Si nos escribe con el botón de WhatsApp, recibimos su número, los datos visibles de su perfil y lo que usted cuente en el mensaje.</p>
      <p>Dar estos datos es voluntario. Si no los da, o si no son correctos, no podremos incluirlo en la lista de espera, pero puede usar el resto del sitio sin problema.</p>

      <h2>Cómo funciona el formulario</h2>
      <p>Al tocar «Unirme a la lista de espera», sus datos se guardan en nuestra base de datos. Antes de eso no recibimos nada de lo que escribe. Si vuelve a enviar el formulario con el mismo celular, los datos nuevos reemplazan a los anteriores.</p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>Responder su mensaje.</li>
        <li>Mantener la lista de espera y avisarle cuando el producto esté disponible.</li>
        <li>Saber en qué zonas y para cuántos galpones hay interés.</li>
        <li>Coordinar los pasos siguientes, si usted quiere avanzar.</li>
      </ul>
      <p>Los usamos porque usted lo acepta al marcar la casilla del formulario, o porque decide escribirnos. Puede retirar esa aceptación cuando quiera, escribiendo al correo indicado arriba. No tomamos decisiones automáticas sobre personas con estos datos.</p>

      <h2>Quién más interviene</h2>
      <ul>
        <li><strong>Convex</strong> guarda la base de datos de la lista de espera por encargo nuestro, según <a href="https://www.convex.dev/legal/privacy">su política de privacidad</a>.</li>
        <li><strong>WhatsApp</strong>, de Meta, si nos escribe por ese medio o le respondemos por ahí, transporta y almacena la conversación según <a href="https://www.whatsapp.com/legal/privacy-policy">su propia política de privacidad</a>.</li>
        <li><strong>El proveedor de alojamiento</strong> del sitio{legal.alojamiento && `, ${legal.alojamiento},`} puede registrar datos técnicos de cada visita, como la dirección IP, por seguridad y funcionamiento.</li>
      </ul>
      <p>No entregamos sus datos a nadie más, salvo que una ley o un juez lo exija.</p>

      <h2>Datos fuera de Uruguay</h2>
      <p>La lista de espera se guarda en servidores de Convex en Estados Unidos. Al marcar la casilla y enviar el formulario, usted consiente esa transferencia. WhatsApp y el proveedor de alojamiento también pueden usar servidores en otros países. Si prefiere no usar el formulario ni WhatsApp, escríbanos por correo.</p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>Los guardamos mientras esté en la lista de espera. Puede salir cuando quiera: escríbanos y borramos sus datos y la conversación. Si no llega a ser cliente, los borramos a más tardar <Dato campo="conservacion" falta="plazo" /> después de avisarle que el producto está disponible o de cancelar el proyecto.</p>

      <h2>Datos del galpón</h2>
      <p>El equipo está pensado para medir temperatura, humedad y CO₂. No graba imágenes ni sonido. Unirse a la lista no instala nada. Antes de instalar un equipo, acordaremos con usted por escrito cómo se usan y se guardan esas mediciones.</p>

      <h2>Cookies</h2>
      <p>Este sitio no usa cookies, ni herramientas de publicidad, ni de seguimiento. Las tipografías y las imágenes se sirven desde el propio sitio.</p>

      <h2>Sus derechos</h2>
      <p>La <a href="https://www.impo.com.uy/bases/leyes/18331-2008">Ley 18.331 de Protección de Datos Personales</a> le permite:</p>
      <ul>
        <li>Saber qué datos suyos tenemos.</li>
        <li>Corregirlos, actualizarlos o completarlos.</li>
        <li>Pedir que los borremos, cuando corresponda.</li>
      </ul>
      <p>Escriba a <Dato campo="correo" falta="correo de contacto" /> y acredite su identidad. Respondemos dentro de los cinco días hábiles, sin costo. La ley prevé el acceso gratuito cada seis meses, o antes si hay un interés legítimo.</p>
      <p>Si no queda conforme, puede acudir a la <a href="https://www.gub.uy/unidad-reguladora-control-datos-personales">Unidad Reguladora y de Control de Datos Personales</a> (URCDP).</p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, publicaremos la versión nueva en esta página con su fecha. Si el cambio afecta datos que ya nos dio, se lo avisaremos antes.</p>
    </PaginaLegal>
  );
}
