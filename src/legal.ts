/**
 * Datos del responsable del sitio. La Ley 18.331 (art. 13) exige informar su identidad y domicilio.
 * Mientras falte alguno, las páginas legales lo marcan en pantalla y piden no ser indexadas.
 */
export const legal = {
  responsable: "Lautaro Chini Peyran", // persona física, sin empresa
  domicilio: "Sauce, Canelones, 90800, Uruguay",
  correo: "soporte@lautarochini.dev", // para consultas y pedidos sobre datos personales
  alojamiento: "", // opcional: empresa donde se publica el sitio y su país, cuando esté definida
  conservacion: "6 meses", // plazo máximo de borrado después de avisar a la lista que el producto está disponible
  actualizado: "28 de diciembre de 2026",
};

const { alojamiento: _opcional, ...obligatorios } = legal;
export const legalCompleto = Object.values(obligatorios).every(Boolean);
