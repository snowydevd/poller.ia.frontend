import { v } from "convex/values";
import { normalizarCelular } from "../src/telefono";
import { internalMutation } from "./_generated/server";

// Freno contra envíos automáticos: altas nuevas por hora en total.
const MAXIMO_POR_HORA = 60;

// Todo es interno: nadie puede leer la lista desde afuera. Se consulta en el panel de Convex.
export const agregar = internalMutation({
  args: { nombre: v.string(), telefono: v.string(), localidad: v.string(), galpones: v.number() },
  returns: v.union(v.literal("ok"), v.literal("limite")),
  handler: async (ctx, datos) => {
    const fila = { ...datos, aceptoEn: Date.now() };
    const existente = await ctx.db
      .query("listaDeEspera")
      .withIndex("por_telefono", (q) => q.eq("telefono", datos.telefono))
      .unique();
    if (existente) {
      await ctx.db.patch(existente._id, fila);
      return "ok" as const;
    }
    const recientes = await ctx.db
      .query("listaDeEspera")
      .withIndex("by_creation_time", (q) => q.gt("_creationTime", Date.now() - 3_600_000))
      .take(MAXIMO_POR_HORA);
    if (recientes.length >= MAXIMO_POR_HORA) return "limite" as const;
    await ctx.db.insert("listaDeEspera", fila);
    return "ok" as const;
  },
});

/** Para cuando alguien pide salir: npx convex run lista:quitar '{"telefono":"099123456"}' */
export const quitar = internalMutation({
  args: { telefono: v.string() },
  returns: v.boolean(),
  handler: async (ctx, { telefono }) => {
    const celular = normalizarCelular(telefono);
    if (!celular) throw new Error("El celular no es válido.");
    const fila = await ctx.db
      .query("listaDeEspera")
      .withIndex("por_telefono", (q) => q.eq("telefono", celular))
      .unique();
    if (fila) await ctx.db.delete(fila._id);
    return fila !== null;
  },
});
