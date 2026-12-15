# Specs del front — TuAgro

14/12/2026. Sale de leer `server/` (rama `migracion-nest`), `tuagro-front/` y el mock. No se probó contra un server corriendo.

## Alcance y orden
| Etapa | Rama | Contra qué back | Depende de |
|---|---|---|---|
| A. Rediseño | `restyling`, desde `production` | Express actual | Nada |
| B. Adaptación a Nest (auth, catálogo, consultas) | `migracion-nest` | Nest | Fases 1, 2 y 4 (hechas) |
| C. Carrito, pedidos y pagos | `migracion-nest` | Nest | Fases 3 y 5 (no hechas) |

El corte a Nest no puede salir antes de C: hoy Nest no tiene carrito ni pedidos.

## A. Guía visual

### Colores
| Token | Hex | Uso |
|---|---|---|
| `--green-950` | `#081a11` | navbar, hero, footer |
| `--green-900` | `#102d1f` | tarjetas y bloques oscuros |
| `--green-600` | `#2a7f16` | botón primario |
| `--green-400` | `#6ccf2b` | acento: subrayado activo, badge, íconos |
| `--cream` | `#f3eee2` | fondo claro y texto sobre oscuro |
| `--ink` | `#101c15` | texto sobre crema |

El amarillo `#F7CC0F` deja de usarse en títulos y chips.

### Tipografía
| Rol | Fuente | Medida |
|---|---|---|
| Títulos | DM Serif Display 400 | h1 48–104 px, interlineado 0,98; h2 32–51 px |
| Texto e interfaz | Inter 400–700 | base 16 px |
| Etiquetas de sección | Inter 600, mayúsculas, espaciado 0,3–0,4 em | 13–14 px |

Ambas son OFL y se sirven desde el repo con `next/font/local`. Se retiran Chelsea Market y Road Rage.

### Componentes
- **Navbar:** una sola barra oscura, 76 px (68 en mobile), sticky. Reemplaza la franja de contacto y la barra blanca.
  - Desktop: logo blanco · Inicio, Productos (desplegable de categorías), Servicios, Nosotros, Contacto · cuenta · carrito con contador · botón "Consultá por WhatsApp".
  - Menos de 1180 px: WhatsApp y teléfono pasan a íconos. Menos de 920 px: menú hamburguesa.
  - La lupa del mock queda afuera: no hay búsqueda.
- **Botones:** píldora. Primario verde con borde claro; secundario transparente con borde blanco.
- **Hero:** `redesign/hero-desktop.webp` y `hero-mobile.webp` (corte en 720 px), con degradado para el texto.
- **Nuestras líneas:** 4 tarjetas alternando oscura y crema; 4 columnas, 2 en tablet y mobile. En crema, `mix-blend-mode: multiply`.
- **Destacados:** carrusel de categorías, 4 visibles en desktop y 2 en mobile, sobre `paisaje-grabado.webp`.
- **Radios:** 12–16 px en tarjetas, 999 px en botones.

### Voz y textos
- Voseo, directo y concreto: "Ver catálogo", "Consultá por WhatsApp".
- Sin superlativos ("el mejor", "perfecto").
- Ortografía: "¿Buscás…?", "Catálogo", "Gestión", "Sesión".

### A confirmar con el cliente antes de publicar
| Texto o elemento | Duda |
|---|---|
| "Productos con garantía" | Qué garantía y quién responde |
| "Entrega y logística regional" | Si entrega, y en qué zonas |
| "Asesoramiento técnico sin costo" | Ya está en el sitio; confirmar que sigue vigente |
| "Semillas" | Si las vende: no vi la categoría en el código. Mientras tanto, la tarjeta va a Contacto |
| Venta online de agroquímicos | Condiciones de venta y director técnico |

### Criterios de aceptación
- Sin scroll horizontal en 360, 390, 768 y 1440 px.
- Zoom habilitado (hoy está `user-scalable=no`).
- Texto sobre imagen con contraste 4,5:1 o más.
- Navbar y menú usables con teclado.
- `next build` sin errores.

## B. Adaptación a Nest

### Sesión
- Cookie `tuagro_session` (`httpOnly`, `secure` en producción, `sameSite=lax`, 12 h) puesta por una server action.
- El servidor de Next llama al API con `Authorization: Bearer`. El navegador nunca ve el token.
- Se borran `localStorage.authToken`, el token en la URL de `/auth-redirect` y el reenvío de `Cookie: authToken`.
- `GET /auth/me` devuelve el usuario directo, no `{ user }`. No trae `cart`.
- Usuario: `{ id, first_name, last_name, email, address?, age?, role }`.
- Contraseña de 8 caracteres como mínimo. Mandar `role` o campos de más da 400.
- Las llamadas desde Next mandan `x-proxy-secret` y `x-client-ip`; sin eso, el límite por IP agrupa a todos los visitantes.
- `NEXT_PUBLIC_RENDER_API_URL` pasa a `API_URL`, solo de servidor.

### Endpoints
| Hoy | Nest | Cambio en el front |
|---|---|---|
| `POST /login` | `POST /auth/login` | recibe `{ accessToken, user }` |
| `POST /register` | `POST /auth/register` | igual; 5 por minuto |
| `/verify-session` | `GET /auth/me` | Bearer |
| `/recovery-link` | `POST /auth/password/forgot` | desde el servidor; responde 202 siempre |
| `/recovery-password/:token` | `POST /auth/password/reset` | `{ token, password }` → 204 |
| `/auth/google` | `GET /auth/google` | redirigir el navegador al API, no hacer `fetch` |
| `/products` | `GET /products?category=&limit=&offset=` | array plano; máximo 100; total en `X-Total-Count` |
| `/products/:category` | `GET /products?category=` | cambiar ruta |
| `/product/:_id` | `GET /products/:id` | cambiar ruta |
| `/products/create` | `POST /products` | admin |
| `/product/edit/:_id` | `PATCH /products/:id` | admin |
| `DELETE /product/:_id` | `DELETE /products/:id` | admin |
| `/categories` | `GET /categories` + `POST`, `PATCH`, `DELETE` admin | falta pantalla de categorías (opcional) |
| `/consults` | `POST /consults` | 3 por minuto |
| listado de consultas | `GET /consults?limit=&offset=` | ahora es `{ items, total, limit, offset }` |
| — | `PATCH /consults/:id` `{ attended }` | marcar atendida |

### Productos con variantes (el cambio más grande)
`price`, `stock` y `size` desaparecen. Cada producto trae:

```ts
variants: { presentation: string; price: number; currency: 'ARS' | 'USD'; stock: number }[]
legacyStock?: number
```

| Pantalla o componente | Qué cambia |
|---|---|
| `ProductsCards`, `ProductDetails` | elegir presentación; precio y moneda salen de la variante |
| `AddCart`, `CartContext`, `CartItems`, `CartContainer` | la línea del carrito es producto + presentación; no sumar ARS con USD |
| `CreateProductsForm`, `EditForm` | editor de variantes (1 a 20, sin repetir presentación) |
| `ProductsTable` | una fila de precio y stock por variante |
| `CartList` | precio de la variante |

Los productos viejos llegan con `stock: 0` en todas las variantes. **Antes del corte, el admin tiene que repartir el `legacyStock`**, o el catálogo entero aparece sin stock.

### Problemas encontrados que hay que resolver
| Dónde | Problema |
|---|---|
| Google, con error | Nest redirige a `/login?error=google` y esa página no existe (el login está en `/auth`) |
| Mail de recuperación | El link es `/recovery-pass?token=`; la página tiene que leer ese parámetro y sacarlo de la URL |
| `api/consult/route.js` | Una llamada apunta fija a `http://localhost:8080` |
| `api/categories/route.js` | Usa `error` sin definir cuando la respuesta falla |
| `auth/@admin` | Ocultar el panel es cosmético: validar el rol en el servidor con `/auth/me` |

## C. Pendiente del back
Carrito, pedidos, pagos (Payway) y stock por voz. No hay contrato todavía; el front de esas pantallas se especifica cuando exista.
