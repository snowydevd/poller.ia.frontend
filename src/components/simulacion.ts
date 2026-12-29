// Una noche simulada, de 18:00 a 06:00. El tiempo se mide en minutos desde las 18:00.

type Punto<T> = [minuto: number, valor: T];

export const FIN = 720;
export const LIMITE = 3000; // ppm
const NORMAL = 2700; // ppm: por debajo se avisa que volvió a lo normal
const FALLA = 492; // 02:12, se detiene el ventilador
const PICO = 594; // 03:54, vuelve la ventilación
const Y_MIN = 1200;
const Y_MAX = 3700;

const series = {
  co2: [[0, 1700], [FALLA, 2250], [PICO, 3400], [672, 2050], [FIN, 1950]],
  temp: [[0, 25], [FALLA, 24], [PICO, 27.2], [672, 24.4], [FIN, 24.2]],
  hum: [[0, 58], [FALLA, 64], [PICO, 76], [672, 65], [FIN, 63]],
} satisfies Record<string, Punto<number>[]>;

const cielo: Punto<number[]>[] = [
  [0, [58, 40, 24]], [120, [32, 42, 34]], [300, [23, 36, 30]],
  [570, [23, 36, 30]], [660, [32, 50, 41]], [FIN, [62, 68, 38]],
];

function tramo<T>(puntos: Punto<T>[], t: number): [T, T, number] {
  let i = 1;
  while (i < puntos.length - 1 && t > puntos[i][0]) i++;
  const [t0, a] = puntos[i - 1];
  const [t1, b] = puntos[i];
  return [a, b, (t - t0) / (t1 - t0)];
}

export function valor(serie: keyof typeof series, t: number) {
  const [a, b, p] = tramo<number>(series[serie] as Punto<number>[], t);
  return a + (b - a) * (0.5 - Math.cos(p * Math.PI) / 2);
}

export const co2 = (t: number) => valor("co2", t) + 28 * Math.sin(t / 17) + 16 * Math.sin(t / 7);

/** Posición vertical en un gráfico de 300 unidades de alto. */
export const alto = (ppm: number) => 300 * (1 - (ppm - Y_MIN) / (Y_MAX - Y_MIN));

export function colorCielo(t: number) {
  const [a, b, p] = tramo(cielo, t);
  return `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * p)).join(", ")})`;
}

export function reloj(t: number) {
  const m = (18 * 60 + Math.round(t)) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

const minutos = Array.from({ length: FIN + 1 }, (_, t) => t);
export const T_AVISO = minutos.find((t) => co2(t) > LIMITE) ?? FIN;
export const T_NORMAL = minutos.find((t) => t > PICO && co2(t) < NORMAL) ?? FIN;
export const T_INICIAL = T_AVISO;

export const CURVA =
  "M" +
  minutos
    .filter((t) => t % 4 === 0)
    .map((t) => `${((t / FIN) * 1000).toFixed(1)} ${alto(co2(t)).toFixed(1)}`)
    .join("L");

export function relato(t: number) {
  if (t < FALLA) return "El aire se renueva. No hay nada que avisar.";
  if (t < T_AVISO) return "Se detuvo un ventilador y el CO₂ empieza a subir.";
  if (t < PICO) return "El CO₂ pasó el límite. El aviso ya salió.";
  if (t < T_NORMAL) return "Alguien revisó el galpón y la ventilación volvió.";
  return "Todo en orden otra vez, con la noche guardada en el historial.";
}
