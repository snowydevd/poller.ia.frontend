import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  listaDeEspera: defineTable({
    nombre: v.string(),
    telefono: v.string(), // +5989XXXXXXX
    localidad: v.string(),
    galpones: v.number(),
    aceptoEn: v.number(), // cuándo aceptó la política de privacidad (Ley 18.331, art. 9)
  }).index("por_telefono", ["telefono"]),
});
