// 598 + el celular sin el 0 inicial. Se puede cambiar con la variable de entorno.
const NUMERO = process.env.NEXT_PUBLIC_WHATSAPP_CONTACTO || "59895859021";

export const enlaceWhatsapp = (mensaje: string) =>
  `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;
