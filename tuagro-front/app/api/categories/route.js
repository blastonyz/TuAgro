import { NextResponse } from "next/server";

const TIMEOUT_MS = 8000;

/** Error con forma fija para el cliente: `{ error, code }`, sin detalles internos. */
const fail = (status, code, error) => NextResponse.json({ error, code }, { status });

export async function GET() {
  const base = process.env.NEXT_PUBLIC_RENDER_API_URL;
  if (!base) {
    console.error("[api/categories] Falta NEXT_PUBLIC_RENDER_API_URL");
    return fail(500, "config", "El servidor no está configurado.");
  }

  let upstream;
  try {
    upstream = await fetch(`${base.replace(/\/+$/, "")}/categories`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: 3600 },
    });
  } catch (err) {
    const timeout = err?.name === "TimeoutError";
    console.error(`[api/categories] ${timeout ? "Timeout" : "Sin conexión"} con ${base}:`, err?.cause?.code ?? err?.message);
    return fail(timeout ? 504 : 502, timeout ? "timeout" : "unreachable",
      timeout ? "El servidor tardó demasiado en responder." : "No pudimos conectar con el servidor.");
  }

  if (!upstream.ok) {
    console.error(`[api/categories] El backend respondió ${upstream.status}`);
    if (upstream.status === 429) {
      return fail(429, "rate_limited", "Demasiados pedidos seguidos. Probá de nuevo en unos minutos.");
    }
    return fail(502, "upstream", "El servidor no pudo devolver las categorías.");
  }

  // El Express responde con Content-Type text/html: se parsea el texto a mano.
  let categories;
  try {
    categories = JSON.parse(await upstream.text());
  } catch {
    console.error("[api/categories] La respuesta del backend no es JSON");
    return fail(502, "bad_response", "El servidor devolvió una respuesta inválida.");
  }
  if (!Array.isArray(categories)) {
    console.error("[api/categories] Se esperaba una lista de categorías");
    return fail(502, "bad_response", "El servidor devolvió una respuesta inválida.");
  }

  return NextResponse.json(categories, {
    headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" },
  });
}
