/** Celular uruguayo en formato +5989XXXXXXX, o null si no lo es. Acepta 099 123 456 y +598 99 123 456. */
export function normalizarCelular(texto: string): string | null {
  const partes = /^(?:00)?(?:598)?0?(9\d{7})$/.exec(texto.replace(/[\s().+-]/g, ""));
  return partes && `+598${partes[1]}`;
}
