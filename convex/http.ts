import { httpRouter } from "convex/server";
import { normalizarCelular } from "../src/telefono";
import { internal } from "./_generated/api";
import { httpAction } from "./_generated/server";

const http = httpRouter();
const CORS = { "Access-Control-Allow-Origin": "*" };
const responder = (status: number) => new Response(null, { status, headers: CORS });

const texto = (valor: unknown) => {
  const limpio = typeof valor === "string" ? valor.trim() : "";
  return limpio.length > 0 && limpio.length <= 80 ? limpio : null;
};

http.route({
  path: "/lista-de-espera",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const cuerpo = await request.text();
    if (cuerpo.length > 2000) return responder(413);

    let datos: Record<string, unknown>;
    try {
      datos = Object(JSON.parse(cuerpo));
    } catch {
      return responder(400);
    }
    // Campo trampa: las personas no lo ven, los robots lo completan.
    if (datos.sitio) return responder(204);

    const nombre = texto(datos.nombre);
    const localidad = texto(datos.localidad);
    const telefono = normalizarCelular(texto(datos.telefono) ?? "");
    const galpones = datos.galpones;
    if (
      !nombre || !localidad || !telefono || datos.acepto !== true ||
      typeof galpones !== "number" || !Number.isInteger(galpones) || galpones < 1 || galpones > 999
    ) {
      return responder(400);
    }

    const resultado = await ctx.runMutation(internal.lista.agregar, { nombre, telefono, localidad, galpones });
    return responder(resultado === "ok" ? 204 : 429);
  }),
});

http.route({
  path: "/lista-de-espera",
  method: "OPTIONS",
  handler: httpAction(async () =>
    new Response(null, {
      status: 204,
      headers: { ...CORS, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" },
    }),
  ),
});

export default http;
