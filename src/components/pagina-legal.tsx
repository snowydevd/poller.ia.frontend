import Link from "next/link";
import { legal } from "@/legal";
import { Pie } from "./pie";

export function PaginaLegal({ titulo, resumen, children }: {
  titulo: string; resumen: string; children: React.ReactNode;
}) {
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <header className="cabecera">
        <Link className="marca" href="/">Poller.ia</Link>
        <Link className="boton boton-chico" href="/">Volver al inicio</Link>
      </header>
      <main className="legal" id="contenido">
        <h1>{titulo}</h1>
        <p className="legal-resumen">{resumen}</p>
        <p className="legal-fecha">Última actualización: {legal.actualizado}</p>
        {children}
      </main>
      <Pie />
    </>
  );
}

/** Muestra un dato de legal.ts o, si todavía está vacío, una marca visible. */
export function Dato({ campo, falta }: { campo: keyof typeof legal; falta: string }) {
  const valor = legal[campo];
  if (!valor) return <mark>[Falta completar: {falta}]</mark>;
  return campo === "correo" ? <a href={`mailto:${valor}`}>{valor}</a> : <>{valor}</>;
}
