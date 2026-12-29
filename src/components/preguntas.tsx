"use client";

import { useEffect, useRef, type MouseEvent } from "react";

const preguntas = [
  {
    pregunta: "¿Necesito internet en el galpón?",
    respuesta: "No. El equipo del galpón se comunica por radio con un receptor. Solo el receptor necesita internet, y puede estar en su casa o en la oficina.",
  },
  {
    pregunta: "¿Enciende los ventiladores por mí?",
    respuesta: "No. Poller.ia mide y avisa. La decisión y el control del galpón siguen siendo suyos.",
  },
  {
    pregunta: "¿Dónde entra la inteligencia artificial?",
    respuesta: "Los avisos empiezan con límites fijos. El paso siguiente es un modelo propio que aprenda cómo se comporta un galpón y detecte cambios raros antes de que crucen un límite.",
  },
  {
    pregunta: "¿Ya está a la venta?",
    respuesta: "Todavía no. Estamos probando el equipo, y por eso tampoco publicamos un precio. Si se une a la lista de espera, le avisaremos cuando esté disponible.",
  },
];

const TIEMPO = { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };

/**
 * Acordeón sobre <details>: sin JavaScript sigue funcionando, solo que sin animación.
 * La altura se mide y se anima desde donde esté, así un clic a mitad de camino no da saltos.
 */
export function Preguntas() {
  const lista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Con "name", el navegador cierra la otra pregunta de golpe. Acá se cierra animada.
    lista.current?.querySelectorAll("details").forEach((d) => d.removeAttribute("name"));
  }, []);

  function mover(details: HTMLDetailsElement, abrir: boolean) {
    const caja = details.querySelector<HTMLElement>(".respuesta")!;
    const texto = caja.firstElementChild!;
    const desde = details.open ? caja.getBoundingClientRect().height : 0;
    const opacidad = details.open ? getComputedStyle(texto).opacity : "0";
    for (const a of [...caja.getAnimations(), ...texto.getAnimations()]) a.cancel();

    details.toggleAttribute("data-cerrando", !abrir);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      details.open = abrir;
      return;
    }

    details.open = true;
    const hasta = abrir ? caja.scrollHeight : 0;
    const altura = caja.animate({ height: [`${desde}px`, `${hasta}px`] }, { ...TIEMPO, fill: "forwards" });
    texto.animate(
      { opacity: [opacidad, abrir ? "1" : "0"], transform: abrir ? ["translateY(-8px)", "none"] : ["none", "translateY(-8px)"] },
      { ...TIEMPO, fill: "forwards" },
    );
    altura.onfinish = () => {
      if (!abrir) details.open = false;
      details.removeAttribute("data-cerrando");
      for (const a of [...caja.getAnimations(), ...texto.getAnimations()]) a.cancel();
    };
  }

  function alternar(e: MouseEvent<HTMLElement>) {
    e.preventDefault();
    const elegido = e.currentTarget.parentElement as HTMLDetailsElement;
    const abierto = (d: HTMLDetailsElement) => d.open && !d.hasAttribute("data-cerrando");
    const abrir = !abierto(elegido);
    lista.current?.querySelectorAll("details").forEach((d) => {
      if (d !== elegido && abierto(d)) mover(d, false);
    });
    mover(elegido, abrir);
  }

  return (
    <div className="lista" ref={lista}>
      {preguntas.map(({ pregunta, respuesta }, i) => (
        <details key={pregunta} name="faq" open={i === 0}>
          <summary onClick={alternar}>{pregunta}</summary>
          <div className="respuesta">
            <p>{respuesta}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
