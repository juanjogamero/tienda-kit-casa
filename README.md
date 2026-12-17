# Taller en Casa · Tienda del Kit Casa

Web de venta (Next.js 16.5 + React 19 + Tailwind 4, exportada como web estática) y servidor de pagos (Node + Stripe) para el **Kit Casa**: 9 puntas PH2 magnéticas y 50 tacos de expansión de 6×14 mm.

```
Cliente ──► tienda.unespacio.es (GitHub Pages, gratis)
               │  elige pack y pulsa «Comprar ahora» (formulario POST)
               ▼
            api-tienda.unespacio.es (tu VPS: Nginx + PM2 + server/)
               │  crea el pago con el precio del servidor
               ▼
            Stripe Checkout (tarjeta, PayPal, Apple Pay, Google Pay)
               │  pago correcto
               ├──► cliente vuelve a /gracias/
               └──► webhook a tu VPS: guarda el pedido, te avisa por email y aparece en /admin
```

## Estructura

| Ruta | Qué es |
|---|---|
| `packs.json` | **Packs y precios** (fuente única: los usan la web y el servidor) |
| `src/config/site.ts` | Marca, email, envío, días de devolución y datos legales |
| `src/components/` | Secciones de la web (cinta, galería, compra, detalles, ayuda, botón fijo) |
| `src/app/` | Páginas: inicio, `gracias`, `aviso-legal`, `privacidad`, `condiciones` y favicon (`icon.svg`) |
| `public/productos/` | **Fotos del producto** (ver abajo) |
| `public/logo.svg` | Logotipo para redes, facturas, etc. |
| `server/` | Servidor de pagos para el VPS |
| `.github/workflows/deploy.yml` | Publicación automática en GitHub Pages |

## Identidad

- **Logotipo:** una casa con la cabeza de un tornillo Phillips. El nombre se escribe «Taller» en negro y «en Casa» en naranja.
- **Colores:** naranja `#ea580c` para comprar y para la marca, negro `#111827`, amarillo `#facc15` para destacar, rojo `#dc2626` para el ahorro y verde `#059669` para las garantías.
- **Tipografía:** Inter, alojada en la propia web.

## Fotos del producto

1. Pide permiso al proveedor de AliExpress por el chat de la tienda para usar sus fotos en tu web y en tus anuncios.
2. Descárgalas y cópialas en `public/productos/`, con nombres que marquen el orden: `01-kit-completo.jpg`, `02-puntas-ph2.jpg`… El texto del nombre se usa como descripción de la foto. Mejor cuadradas y de menos de 200 KB.
3. Haz push. Se colocan solas al principio de la galería, delante de las 5 imágenes propias en español.

## 1. Stripe (pasarela de pago)

1. Crea la cuenta en stripe.com y completa la verificación: datos personales o de empresa y cuenta bancaria.
2. **Configuración → Métodos de pago:** activa tarjeta, PayPal, Apple Pay y Google Pay. El código no fija los métodos, así que Stripe muestra los que actives.
3. **Desarrolladores → Claves de API:** copia la clave secreta (`sk_test_…` para pruebas y `sk_live_…` para cobrar de verdad).
4. **Desarrolladores → Webhooks → Añadir endpoint:**
   - URL: `https://api-tienda.unespacio.es/webhook`
   - Eventos: `checkout.session.completed` y `checkout.session.async_payment_succeeded`
   - Copia el *Signing secret* (`whsec_…`).
5. Para las pruebas usa la tarjeta `4242 4242 4242 4242`, con cualquier fecha futura y cualquier CVC.

## 2. Servidor de pagos en el VPS

Requisitos: Node 20 o superior, Nginx, PM2 y Certbot. Crea en tu DNS un registro `A` de `api-tienda.unespacio.es` que apunte a la IP del VPS.

```bash
git clone https://github.com/TU-USUARIO/taller-en-casa.git /opt/taller-en-casa
cd /opt/taller-en-casa/server
npm ci --omit=dev
cp .env.example .env && nano .env          # claves de Stripe, SITE_URL, usuario y clave del panel
npm test                                   # opcional: 7 pruebas del flujo de pago
pm2 start ecosystem.config.cjs && pm2 save

sudo cp deploy/nginx-api.conf /etc/nginx/sites-available/api-tienda.unespacio.es
sudo ln -s ../sites-available/api-tienda.unespacio.es /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d api-tienda.unespacio.es
```

Comprueba que funciona: `https://api-tienda.unespacio.es/health` debe responder `{"ok":true}`.

**Panel de pedidos:** `https://api-tienda.unespacio.es/admin`, con el usuario y la clave del `.env`. En cada pedido ves el pack, el cliente, el teléfono y la dirección. Cambias el estado (pendiente → pedido al proveedor → enviado) y pones el número de seguimiento. Al marcarlo como «enviado», el cliente recibe un email con el seguimiento si configuraste el SMTP.

Los pedidos con código postal de Baleares, Canarias, Ceuta o Melilla salen marcados en rojo, porque Stripe no permite limitar por códigos postales. Reembólsalos desde Stripe.

**Actualizar el servidor:** `cd /opt/taller-en-casa && git pull && cd server && npm ci --omit=dev && pm2 restart taller-pagos`.

**Copia de seguridad:** los pedidos se guardan en `server/data/orders.json`. Stripe guarda además todos los pagos.

## 3. Web en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub (la rama `main`).
2. **Settings → Pages → Source:** «GitHub Actions».
3. **Settings → Secrets and variables → Actions → Variables:** crea `NEXT_PUBLIC_API_URL` = `https://api-tienda.unespacio.es`.
4. **Dominio:** cambia `public/CNAME` por tu dominio. En el DNS, crea registros `A` del dominio raíz a las IP de GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153) y un `CNAME` de `www` a `TU-USUARIO.github.io`. Después, en Settings → Pages, marca «Enforce HTTPS».
5. Cada push a `main` publica la web sola.

Si no usas dominio propio (`usuario.github.io/repo`), borra `public/CNAME` y añade `basePath: "/repo"` en `next.config.ts`.

## Desarrollo local

```bash
npm install && npm run dev                          # web en http://localhost:3000
cd server && npm install && npm run dev             # servidor en http://127.0.0.1:4242 (necesita .env)
npm run build && python3 scripts/preview.py         # vista previa autocontenida en preview/
```

Para probar el pago de principio a fin en local, crea `.env.local` con `NEXT_PUBLIC_API_URL=http://127.0.0.1:4242` y `SITE_URL=http://localhost:3000` en el `.env` del servidor. Recibe los webhooks con `stripe listen --forward-to 127.0.0.1:4242/webhook`.

## Antes de lanzar (pendiente)

- [ ] Marca y dominio libres (OEPM y registrador). Si cambias el nombre: `src/config/site.ts`, `public/logo.svg` y `public/CNAME`.
- [ ] Datos del titular en `src/config/site.ts`. Las páginas legales son plantillas: revísalas.
- [ ] Confirmar con el proveedor la medida del tornillo (4×16 mm), el encaje de 1/4″ y los pasos de instalación (`src/components/Details.tsx`).
- [ ] Fotos del proveedor en `public/productos/`.
- [ ] Alta censal en Hacienda antes de cobrar: Stripe te pedirá datos fiscales igualmente.
- [ ] Píxel de Meta, que necesita un banner de consentimiento de cookies antes de cargarse.

## Lo que no incluye a propósito

- **Reseñas, estrellas o número de clientes inventados.** Añádelos cuando tengas reseñas reales.
- **Precio tachado falso, cuenta atrás o «quedan X unidades».** El único tachado es el precio real de comprar lo mismo por separado en esta tienda.
- **Contrareembolso**, porque AliExpress no lo ofrece. Las preguntas frecuentes explican el pago seguro y la protección de PayPal.
