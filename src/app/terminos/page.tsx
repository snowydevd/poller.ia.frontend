import type { Metadata } from "next";
import Link from "next/link";
import { Dato, PaginaLegal } from "@/components/pagina-legal";
import { legalCompleto } from "@/legal";

export const metadata: Metadata = {
  title: "Términos de uso | Poller.ia",
  description: "Condiciones para usar el sitio de Poller.ia y qué implica unirse a la lista de espera.",
  robots: { index: legalCompleto },
};

export default function Terminos() {
  return (
    <PaginaLegal
      titulo="Términos de uso"
      resumen="Este sitio presenta un producto en desarrollo. Unirse a la lista de espera no cuesta nada ni lo obliga a nada."
    >
      <h2>Quién publica este sitio</h2>
      <p>Poller.ia es un proyecto personal de <Dato campo="responsable" falta="nombre o razón social" />, con domicilio en <Dato campo="domicilio" falta="domicilio en Uruguay" />. Contacto: <Dato campo="correo" falta="correo de contacto" />.</p>

      <h2>En qué etapa está el producto</h2>
      <p>Poller.ia está en desarrollo y todavía no se vende. Lo que describe el sitio es el funcionamiento previsto y puede cambiar. Nada de lo publicado aquí es una oferta de venta.</p>

      <h2>La noche de ejemplo es una simulación</h2>
      <p>Los valores, los horarios y los avisos de esa sección son inventados para mostrar cómo funcionaría el equipo. El límite de 3000 ppm de CO₂ también es un ejemplo. No los use para decidir sobre el manejo de su galpón.</p>

      <h2>Lista de espera</h2>
      <ul>
        <li>La lista es solo para galpones en Uruguay.</li>
        <li>Unirse no es una compra, una reserva ni un contrato, y puede salir cuando quiera.</li>
        <li>Si más adelante quiere el equipo, acordaremos las condiciones por escrito antes de instalar nada.</li>
      </ul>

      <h2>Qué no reemplaza</h2>
      <p>Poller.ia mide y avisa; no controla la ventilación ni otros equipos. Un aviso puede demorarse o no llegar por una falla del sensor, de la radio, de la electricidad, de internet o de WhatsApp. Por eso no reemplaza la supervisión del galpón, las alarmas que ya tenga ni el consejo de un veterinario o un técnico.</p>

      <h2>Uso del sitio</h2>
      <p>Puede recorrer y compartir este sitio libremente. No está permitido intentar dañarlo, interrumpirlo o acceder a partes que no son públicas, ni enviar datos de otra persona sin su permiso.</p>

      <h2>Contenido y marcas</h2>
      <p>Los textos y el diseño del sitio son de su responsable. Las fotos son de Unsplash y las ilustraciones, de SVG Repo y Noto Emoji, cada una con su licencia. WhatsApp es una marca de Meta; Poller.ia no tiene relación con esa empresa.</p>

      <h2>Enlaces a otros sitios</h2>
      <p>Algunos enlaces llevan a sitios de terceros, como WhatsApp o Unsplash. Cada uno tiene sus propias condiciones, y no controlamos su contenido.</p>

      <h2>Responsabilidad</h2>
      <p>Cuidamos que la información sea correcta, pero puede tener errores y el sitio puede no estar disponible en algún momento. Estos términos no limitan los derechos que la ley le reconoce, en especial los de la <a href="https://www.impo.com.uy/bases/leyes/17250-2000">Ley 17.250 de Relaciones de Consumo</a>.</p>

      <h2>Sus datos</h2>
      <p>La <Link href="/privacidad">política de privacidad</Link> explica qué datos pedimos y cómo puede ejercer sus derechos.</p>

      <h2>Ley aplicable y cambios</h2>
      <p>Estos términos se rigen por las leyes de Uruguay. Si los cambiamos, publicaremos la versión nueva en esta página con su fecha.</p>
    </PaginaLegal>
  );
}
