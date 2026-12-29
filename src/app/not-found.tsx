import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import galpon from "@/img/ilustraciones/galpon-vacio.svg";
import pollito from "@/img/ilustraciones/pollito.svg";

export const metadata: Metadata = {
  title: "Página no encontrada | Poller.ia",
  description: "La página que busca no existe o cambió de dirección.",
};

export default function NoEncontrada() {
  return (
    <div className="vacio">
      <header className="cabecera">
        <Link className="marca" href="/">Poller.ia</Link>
      </header>
      <main className="portada">
        <div className="portada-texto">
          <h1>Este galpón está vacío.</h1>
          <p>No encontramos la página que busca (error 404). Puede que el enlace esté mal escrito o que haya cambiado de dirección.</p>
          <div className="acciones">
            <Link className="boton" href="/">Volver al inicio</Link>
            <Link className="enlace" href="/#lista-de-espera">Unirme a la lista de espera</Link>
          </div>
        </div>
        <div className="vacio-galpon" aria-hidden="true">
          <Image src={galpon} alt="" loading="eager" />
          <span className="vacio-pollito"><Image src={pollito} alt="" loading="eager" /></span>
        </div>
      </main>
    </div>
  );
}
