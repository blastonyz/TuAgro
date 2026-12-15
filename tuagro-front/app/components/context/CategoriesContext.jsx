'use client'
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const CategoriesContext = createContext();

export const useCategoriesContext = () => useContext(CategoriesContext)

/** Lee `{ error }` del handler; si la respuesta ni siquiera es JSON, usa un mensaje genérico. */
async function readError(response) {
  try {
    const body = await response.json();
    if (body?.error) return body.error;
  } catch {}
  return response.status === 429
    ? 'Demasiados pedidos seguidos. Probá de nuevo en unos minutos.'
    : 'No pudimos cargar las categorías.';
}

/**
 * Nunca lanza: deja el problema en `error` (texto para mostrar) y ofrece `retry`.
 * Así un fallo del backend no rompe la página, y cada componente decide cómo avisarlo.
 */
export const CategoriesProvider = ({ children }) => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/categories')
      if (!response.ok) {
        setError(await readError(response))
        return
      }
      const data = await response.json()
      if (!Array.isArray(data)) {
        setError('El servidor devolvió una respuesta inválida.')
        return
      }
      setCategories(data)
    } catch (err) {
      // Sin red o el servidor de Next caído: el fetch del navegador no llegó.
      console.warn('[categorías] No se pudo hacer el pedido:', err)
      setError('No hay conexión. Revisá tu internet y probá de nuevo.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  return (
    <CategoriesContext.Provider value={{ categories, loading, error, retry: load }}>
      {children}
    </CategoriesContext.Provider>
  );
}
