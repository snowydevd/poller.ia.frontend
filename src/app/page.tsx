import Image from "next/image";
import { AnimacionesScroll } from "@/components/animaciones-scroll";
import { Pie } from "@/components/pie";
import { Preguntas } from "@/components/preguntas";
import { FormularioEspera } from "@/components/formulario-espera";
import { Noche } from "@/components/noche";
import campo from "@/img/campo.webp";
import galpon from "@/img/galpon.webp";
import pollos from "@/img/pollos.webp";
import antena from "@/img/ilustraciones/antena.svg";
import casa from "@/img/ilustraciones/casa.svg";
import galponDibujo from "@/img/ilustraciones/galpon.svg";
import telefono from "@/img/ilustraciones/telefono.svg";

export default function Inicio() {
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>

      <header className="cabecera">
        <a className="marca" href="#inicio">Poller.ia</a>
        <nav aria-label="Principal">
          <a href="#noche">Una noche</a>
          <a href="#mide">Qué mide</a>
          <a href="#funciona">Cómo funciona</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <a className="boton boton-chico" href="#lista-de-espera">Unirme a la lista</a>
      </header>

      <main id="contenido">
        <section className="portada" id="inicio">
          <div className="portada-texto">
            <h1>Usted duerma. <br />El galpón avisa.</h1>
            <p>Poller.ia mide la temperatura, la humedad y el CO₂ de su galpón día y noche. Si algo se sale de lo normal, le escribe por WhatsApp.</p>
            <div className="acciones">
              <a className="boton" href="#lista-de-espera">Unirme a la lista de espera</a>
              <a className="enlace" href="#noche">Ver una noche de ejemplo</a>
            </div>
          </div>
          <div className="galpon">
            <Image src={galpon} data-paralaje="portada" preload sizes="(min-width: 1400px) 1720px, 125vw" alt="Pollitos en un galpón de cría, entre comederos rojos y bajo una lámpara de calor" />
          </div>
        </section>

        <Noche />

        <section className="mide ancho" id="mide">
          <Image src={pollos} data-revelar="techo" sizes="(min-width: 760px) 42vw, 92vw" alt="Pollos blancos sobre pasto, bajo un techo de lona" />
          <div className="mide-texto">
            <h2>Tres medidas que no se ven a simple vista</h2>
            <dl>
              <div data-revelar="">
                <dt>Temperatura</dt>
                <dd>Lo que necesita un pollito el primer día no es lo que necesita semanas después. Un cambio brusco se nota primero aquí.</dd>
              </div>
              <div data-revelar="">
                <dt>Humedad</dt>
                <dd>El exceso moja la cama y la falta levanta polvo. Conviene verla venir antes de que el galpón lo muestre.</dd>
              </div>
              <div data-revelar="">
                <dt>CO₂</dt>
                <dd>Sube cuando el aire no se renueva. Es una de las señales más claras de que falta ventilación.</dd>
              </div>
            </dl>
            <p className="sin-dato" data-revelar=""><strong>Si un sensor falla, usted lo sabe.</strong> La lectura aparece como «sin dato». Nunca la reemplazamos por un cero ni por la última medición buena.</p>
          </div>
        </section>

        <section className="funciona" id="funciona">
          <div className="ancho">
            <h2>Del galpón a su teléfono, sin WiFi en el campo</h2>
            <ol>
              <li data-revelar="escena">
                <figure className="escena escena-galpon"><Image src={galponDibujo} alt="" /></figure>
                <div>
                  <h3>El equipo mide</h3>
                  <p>Una caja pequeña, colgada dentro del galpón, registra el ambiente.</p>
                </div>
              </li>
              <li data-revelar="escena">
                <figure className="escena escena-antena"><Image src={antena} alt="" /></figure>
                <div>
                  <h3>Envía por radio</h3>
                  <p>Usa LoRa, una señal de bajo consumo pensada para distancias donde el WiFi no llega.</p>
                </div>
              </li>
              <li data-revelar="escena">
                <figure className="escena escena-casa"><Image src={casa} alt="" /></figure>
                <div>
                  <h3>La casa recibe</h3>
                  <p>Un receptor, donde sí hay internet, guarda cada lectura en su historial.</p>
                </div>
              </li>
              <li data-revelar="escena">
                <figure className="escena escena-telefono"><Image src={telefono} alt="" /></figure>
                <div>
                  <h3>Usted se entera</h3>
                  <p>Si una medida cruza el límite, llega un WhatsApp con el galpón y el motivo.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="preguntas ancho" id="preguntas">
          <h2>Antes de unirse</h2>
          <Preguntas />
        </section>

        <section className="espera" id="lista-de-espera">
          <div className="campo"><Image src={campo} data-paralaje="" sizes="100vw" alt="" /></div>
          <FormularioEspera />
        </section>
      </main>

      <Pie>
        <p>Fotos de <a href="https://unsplash.com/photos/a-bunch-of-chickens-that-are-in-a-barn-8YZOdT7CsGk">Muhammed Minhaj VP</a>, <a href="https://unsplash.com/photos/white-chicken-on-green-grass-field-during-daytime-gHAAa9U4a0k">Zoe Richardson</a> y <a href="https://unsplash.com/photos/a-landscape-with-trees-and-grass-dlaiE5PkZ3o">Antonio Lapa</a> en Unsplash. Ilustraciones de <a href="https://www.svgrepo.com">SVG Repo</a>.</p>
      </Pie>
      <AnimacionesScroll />
    </>
  );
}
