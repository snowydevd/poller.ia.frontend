"use client";

import { useEffect } from "react";

const RITMO_ESCENAS = 850; // ms entre un paso de "Cómo funciona" y el siguiente

/**
 * Anima los elementos marcados en la página:
 * - data-revelar: entra una sola vez, cuando llega a la pantalla.
 * - data-paralaje: la foto se desplaza dentro de su marco con el scroll.
 *
 * Solo oculta lo que todavía está debajo de la pantalla. Sin JavaScript,
 * o si el sistema pide menos movimiento, todo se ve desde el principio.
 */
export function AnimacionesScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pendientes = [...document.querySelectorAll<HTMLElement>("[data-revelar]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    // Los pasos hacen fila: aunque el scroll sea rápido, cada uno espera al anterior.
    const turnos = new Set<number>();
    let proximoTurno = 0;
    const mostrar = (el: HTMLElement, yaPaso: boolean) => {
      const ahora = performance.now();
      const espera = proximoTurno - ahora;
      if (el.dataset.revelar !== "escena" || yaPaso) {
        el.dataset.estado = "visible";
        return;
      }
      proximoTurno = Math.max(ahora, proximoTurno) + RITMO_ESCENAS;
      if (espera <= 0) {
        el.dataset.estado = "visible";
        return;
      }
      const turno = window.setTimeout(() => {
        turnos.delete(turno);
        el.dataset.estado = "visible";
      }, espera);
      turnos.add(turno);
    };

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting, boundingClientRect } of entradas) {
          // También cuenta lo que quedó arriba, por ejemplo al saltar con un enlace.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          mostrar(target as HTMLElement, boundingClientRect.bottom < 0);
          observador.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    for (const el of pendientes) {
      el.dataset.estado = "pendiente";
      observador.observe(el);
    }

    const fotos = [...document.querySelectorAll<HTMLElement>("[data-paralaje]")];
    let cuadro = 0;
    const mover = () => {
      cuadro = 0;
      const medidas = fotos.map((foto) => foto.parentElement!.getBoundingClientRect());
      medidas.forEach(({ top, height }, i) => {
        if (top > innerHeight || top + height < 0) return;
        // La portada parte de su posición original; las demás, desde que asoman.
        const portada = fotos[i].dataset.paralaje === "portada";
        const inicio = portada ? Math.min(innerHeight, top + scrollY) : innerHeight;
        const [recorrido, escala] = portada ? [28, 1.3] : [12, 1.12]; // % de la altura de la foto
        const avance = Math.min(1, Math.max(0, (inicio - top) / (inicio + height)));
        fotos[i].style.transform = `translate3d(0, ${((avance - 0.5) * recorrido).toFixed(2)}%, 0) scale(${escala})`;
      });
    };
    const pedir = () => {
      cuadro ||= requestAnimationFrame(mover);
    };
    mover();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);

    return () => {
      observador.disconnect();
      turnos.forEach(clearTimeout);
      cancelAnimationFrame(cuadro);
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
      for (const el of pendientes) delete el.dataset.estado;
    };
  }, []);

  return null;
}
