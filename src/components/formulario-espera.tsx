"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { normalizarCelular } from "@/telefono";

const CONVEX = process.env.NEXT_PUBLIC_CONVEX_SITE_URL;
if (!CONVEX) throw new Error("Falta NEXT_PUBLIC_CONVEX_SITE_URL (ver .env.example)");

const campos = [
  { id: "nombre", etiqueta: "Nombre", error: "Escriba su nombre.", autoComplete: "name", maxLength: 80 },
  { id: "telefono", etiqueta: "Celular", error: "Escriba un celular uruguayo, por ejemplo 099 123 456.", type: "tel", autoComplete: "tel", maxLength: 24 },
  { id: "localidad", etiqueta: "Localidad", error: "Escriba su localidad.", autoComplete: "address-level2", maxLength: 80 },
  { id: "galpones", etiqueta: "Cantidad de galpones", error: "Escriba cuántos galpones tiene, en números.", inputMode: "numeric", maxLength: 3 },
] as const;

export function FormularioEspera() {
  const [error, setError] = useState<{ campo: string; texto: string } | null>(null);
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado">("listo");
  const confirmacion = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (estado === "enviado") confirmacion.current?.focus();
  }, [estado]);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado !== "listo") return;
    const datos = new FormData(e.currentTarget);
    const [nombre, telefono, localidad, galpones] = campos.map(({ id }) => String(datos.get(id) ?? "").trim());
    const validos = [nombre !== "", normalizarCelular(telefono) !== null, localidad !== "", /^[1-9]\d*$/.test(galpones)];
    const malo = campos[validos.indexOf(false)];

    if (malo) {
      setError({ campo: malo.id, texto: malo.error });
      document.getElementById(malo.id)?.focus();
      return;
    }
    if (!datos.has("acepto")) {
      setError({ campo: "acepto", texto: "Para continuar, marque la casilla." });
      document.getElementById("acepto")?.focus();
      return;
    }

    setError(null);
    setEstado("enviando");
    try {
      const respuesta = await fetch(`${CONVEX}/lista-de-espera`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, telefono, localidad, galpones: Number(galpones), acepto: true, sitio: datos.get("sitio") }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!respuesta.ok) throw new Error(String(respuesta.status));
      setEstado("enviado");
    } catch {
      setEstado("listo");
      setError({ campo: "envio", texto: "No pudimos confirmar su lugar en la lista. Revise su conexión e intente de nuevo en unos minutos." });
    }
  }

  if (estado === "enviado") {
    return (
      <div className="tarjeta">
        <h2 ref={confirmacion} tabIndex={-1}>Ya está en la lista</h2>
        <p>Le escribiremos a su celular cuando Poller.ia esté disponible en Uruguay. Si quiere salir de la lista, avísenos y borramos sus datos.</p>
      </div>
    );
  }

  return (
    <form className="tarjeta" data-revelar="panel" noValidate onSubmit={enviar} onInput={() => setError(null)}>
      <h2>Únase a la lista de espera</h2>
      <p>Le escribiremos cuando Poller.ia esté disponible en Uruguay.</p>
      {campos.map(({ id, etiqueta, error: _, ...props }) => (
        <div key={id}>
          <label htmlFor={id}>{etiqueta}</label>
          <input id={id} name={id} required aria-invalid={error?.campo === id || undefined} aria-describedby={`error-${id}`} {...props} />
          <p className="error" id={`error-${id}`} role="alert">{error?.campo === id && error.texto}</p>
        </div>
      ))}
      {/* Campo trampa para robots: oculto para las personas */}
      <input className="trampa" name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="acepto">
        <input type="checkbox" id="acepto" name="acepto" required aria-invalid={error?.campo === "acepto" || undefined} aria-describedby="error-acepto" />
        <label htmlFor="acepto">Acepto que Poller.ia guarde estos datos en Estados Unidos y me contacte por la lista de espera, según la <Link href="/privacidad" target="_blank">política de privacidad</Link>.</label>
      </div>
      <p className="error" id="error-acepto" role="alert">{error?.campo === "acepto" && error.texto}</p>
      <button className="boton" type="submit" aria-disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Unirme a la lista de espera"}</button>
      <p className="error" role="alert">{error?.campo === "envio" && error.texto}</p>
    </form>
  );
}
