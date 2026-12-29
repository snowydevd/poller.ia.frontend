"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CURVA, FIN, LIMITE, T_AVISO, T_INICIAL, T_NORMAL, alto, co2, colorCielo, relato, reloj, valor,
} from "./simulacion";

const AREA = `${CURVA}L1000 300L0 300Z`;
const HORAS = ["18:00", "21:00", "00:00", "03:00", "06:00"];

export function Noche() {
  const [t, setT] = useState(T_INICIAL);
  const [reproduciendo, setReproduciendo] = useState(false);

  // El tiempo vive en una ref para que la animación no se reinicie en cada cuadro.
  const tiempo = useRef(T_INICIAL);
  const mover = (nuevo: number) => {
    tiempo.current = nuevo;
    setT(nuevo);
  };

  // La primera vez que se ve el gráfico, la noche avanza sola hasta el aviso.
  const grafico = useRef<HTMLDivElement>(null);
  const presentacion = useRef<"espera" | "corre" | "lista">("lista");
  useEffect(() => {
    const el = grafico.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;

    presentacion.current = "espera";
    tiempo.current = 0;
    setT(0);
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();
      if (presentacion.current !== "espera") return;
      presentacion.current = "corre";
      setReproduciendo(true);
    }, { threshold: 0.6 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  const tomarControl = () => {
    presentacion.current = "lista";
    setReproduciendo(false);
  };

  useEffect(() => {
    if (!reproduciendo) return;
    const presenta = presentacion.current === "corre";
    const destino = presenta ? T_AVISO : FIN;
    const ritmo = presenta ? 190 : 60; // minutos de la noche por segundo
    let antes = performance.now();
    let cuadro = requestAnimationFrame(function paso(ahora) {
      const nuevo = Math.min(destino, tiempo.current + (Math.max(0, ahora - antes) / 1000) * ritmo);
      antes = ahora;
      tiempo.current = nuevo;
      setT(nuevo);
      if (nuevo < destino) {
        cuadro = requestAnimationFrame(paso);
      } else {
        presentacion.current = "lista";
        setReproduciendo(false);
      }
    });
    return () => cancelAnimationFrame(cuadro);
  }, [reproduciendo]);

  const alternar = () => {
    if (reproduciendo) return tomarControl();
    presentacion.current = "lista";
    mover(0);
    setReproduciendo(true);
  };

  const ppm = co2(t);
  const ppmVisible = Math.round(ppm / 10) * 10;
  const p = t / FIN;
  const x = (p * 1000).toFixed(1);
  const hora = reloj(t);
  const frase = relato(t);

  return (
    <section
      className={ppm > LIMITE ? "noche alta" : "noche"}
      id="noche"
      aria-labelledby="noche-titulo"
      style={{ "--cielo": colorCielo(t) } as CSSProperties}
    >
      <div className="ancho">
        <div className="noche-intro">
          <h2 id="noche-titulo">Son las tres de la mañana y se detuvo un ventilador</h2>
          <p>Arrastre el control para recorrer la noche. Es una simulación, con un límite de CO₂ fijado en 3000 ppm.</p>
        </div>

        <div className="noche-panel">
          <div className="registro">
            <div className="lecturas">
              <p className="hora">{hora}</p>
              <dl>
                <div className="caja-co2"><dt>CO₂</dt><dd>{ppmVisible} ppm</dd></div>
                <div><dt>Temperatura</dt><dd>{valor("temp", t).toFixed(1).replace(".", ",")} °C</dd></div>
                <div><dt>Humedad</dt><dd>{Math.round(valor("hum", t))} %</dd></div>
              </dl>
            </div>

            <div className="grafico" aria-hidden="true" ref={grafico}>
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none">
                <defs>
                  <clipPath id="sobre-limite"><rect width="1000" height={alto(LIMITE)} /></clipPath>
                </defs>
                <path className="curva-futura" d={CURVA} />
                <g style={{ clipPath: `polygon(0 0, ${x}px 0, ${x}px 300px, 0 300px)` }}>
                  <path className="area" d={AREA} />
                  <path className="area-alta" d={AREA} clipPath="url(#sobre-limite)" />
                  <path className="curva-brillo" d={CURVA} />
                  <path className="curva" d={CURVA} />
                </g>
              </svg>
              <div className="limite" style={{ top: `${alto(LIMITE) / 3}%` }}><span>Límite de CO₂</span></div>
              <div className="cursor" style={{ transform: `translateX(${(p * 100).toFixed(3)}%)` }}>
                <i style={{ top: `${(alto(ppm) / 3).toFixed(2)}%` }} />
              </div>
            </div>

            <input
              className="control"
              type="range"
              min={0}
              max={FIN}
              step={1}
              value={Math.round(t)}
              aria-label="Hora de la noche"
              aria-valuetext={`${hora}, CO₂ ${ppmVisible} ppm. ${frase}`}
              onPointerDown={tomarControl}
              onChange={(e) => {
                tomarControl();
                mover(Number(e.target.value));
              }}
            />
            <div className="escala" aria-hidden="true">{HORAS.map((h) => <span key={h}>{h}</span>)}</div>

            <div className="pie-registro">
              <button className="boton" type="button" onClick={alternar}>
                {reproduciendo ? "Pausar" : "Reproducir la noche"}
              </button>
              <p>{frase}</p>
            </div>
          </div>

          <div className="telefono">
            <p className="telefono-titulo">Poller.ia</p>
            <div className="chat">
              <Mensaje visible={t >= T_AVISO} titulo="CO₂ alto en el galpón 1" hora={reloj(T_AVISO)}>
                Superó las 3000 ppm. Revise la ventilación.
              </Mensaje>
              <Mensaje visible={t >= T_NORMAL} titulo="El galpón 1 volvió a lo normal" hora={reloj(T_NORMAL)}>
                El CO₂ bajó de las 2700 ppm.
              </Mensaje>
              <p className={t < T_AVISO ? "chat-vacio visible" : "chat-vacio"} aria-hidden={t >= T_AVISO}>
                Sin avisos. Todo en orden.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mensaje({ visible, titulo, hora, children }: {
  visible: boolean; titulo: string; hora: string; children: React.ReactNode;
}) {
  return (
    <div className={visible ? "mensaje visible" : "mensaje"}>
      <p><strong>{titulo}</strong></p>
      <p>{children}</p>
      <time>{hora}</time>
    </div>
  );
}
