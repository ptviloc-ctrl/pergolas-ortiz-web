# Pérgolas Ortiz · www.pergolasortiz.es

Web estática bilingüe (español / inglés) de **Pérgolas Ortiz**, carpintería de exterior en la provincia de Alicante. Lleva un panel de contenidos **Decap CMS** en `/admin` y está optimizada para SEO local.

- No necesita compilación ni Node.js: son HTML, CSS y JavaScript sin dependencias.
- No usa cookies ni analítica, así que no hace falta banner de cookies.
- Español en `/` y inglés en `/en/`, enlazadas entre sí con `hreflang`.

---

## 1. Estructura del proyecto

```
pergolasortiz/
├── index.html              ← Versión en español (principal)
├── en/index.html           ← Versión en inglés
├── styles.css              ← Estilos (paleta corporativa #7C5027 / #111111)
├── app.js                  ← Slider, modales, galería, filtros, lightbox, FAQ, calculadora
├── data/                   ← Contenido editable desde el CMS
│   ├── galeria.json        ← Fotos de la galería (categoría, títulos ES/EN, localidad)
│   ├── faq.json            ← Preguntas frecuentes ES/EN
│   ├── textos.json         ← Textos principales ES/EN
│   └── contacto.json       ← Teléfonos, WhatsApp, email, dirección y horario
├── admin/
│   ├── index.html          ← Panel Decap CMS
│   └── config.yml          ← Configuración del panel
├── images-seo/             ← TUS IMÁGENES (cópialas aquí, ver punto 2)
├── sitemap.xml
├── robots.txt
└── README.md
```

## 2. Antes de subir: copia la carpeta de imágenes

Copia tu carpeta `images-seo/` **dentro** de `pergolasortiz/`, al mismo nivel que `index.html`. La web busca exactamente estas rutas:

| Carpeta | Archivos |
|---|---|
| `images-seo/00-logos/` | `logo-pergolas-ortiz.png`, `proveedor-onesta.png`, `proveedor-maderas-castellar.png`, `proveedor-gabarro.png`, `proveedor-forestgreen.png`, `proveedor-maderas-menga.png` (si es `.jpg` también funciona: la web lo prueba sola), `proveedor-urbanmader.png` |
| `images-seo/01-portada/` | `pergolas-porches-madera-alicante-01.jpg` … `03.jpg` |
| `images-seo/02-servicios/` | `servicio-carpinteria-madera-alicante-01.jpg` … `06.jpg` |
| `images-seo/03-proceso-obra/` | `montaje-estructura-madera-alicante-01.jpg` … `04.jpg` |
| `images-seo/04-galeria/` | `proyecto-pergola-porche-alicante-01.jpg` … `33.jpg` |
| `images-seo/05-detalles/` | `acabado-madera-certificada-alicante-01.jpg` y `02.jpg` |

> Los nombres distinguen mayúsculas y minúsculas en el servidor: `Foto-01.JPG` no es lo mismo que `foto-01.jpg`.

### Revisa las categorías de la galería

Para asignar categoría y título a cada foto de la galería he supuesto que numeraste las 33 fotos (01 → 33) **en el orden en que aparecían ordenadas por nombre** las originales (001, 002, 007, 015…):

| Nº | Categoría | Título | Nº | Categoría | Título |
|---|---|---|---|---|---|
| 01 | Pérgolas | Pérgola con cubierta junto a patio | 18 | Jardín | Tarima de madera exterior |
| 02 | Cubiertas | Tela asfáltica roja | 19 | Pérgolas | Pérgola a dos aguas, casa de piedra |
| 03 | Jardín | Caseta con porche cerrado | 20 | Jardín | Casa de madera de jardín |
| 04 | Pérgolas | Pérgola con tejado de teja | 21 | Pérgolas | Pérgola junto a piscina |
| 05 | Jardín | Mesa rústica maciza | 22 | Cubiertas | Tejado cerámico sobre madera |
| 06 | Pérgolas | Pérgola para comedor exterior | 23 | Pérgolas | Cenador en finca |
| 07 | Pérgolas | Cenador con teja roja | 24 | Porches | Porche con teja árabe |
| 08 | Pérgolas | Pérgola en terraza con balaustrada | 25 | Pérgolas | Pérgola en jardín |
| 09 | Porches | Porche adosado a vivienda | 26 | Porches | Porche con vigas vistas |
| 10 | Pérgolas | Pérgola en tono nogal | 27 | Jardín | Mesas de madera a medida |
| 11 | Jardín | Caseta con persianas | 28 | Pérgolas | Pérgola a dos aguas |
| 12 | Cubiertas | Chapa roja sobre madera | 29 | Pérgolas | Pérgola para terraza |
| 13 | Porches | Porche con columnas blancas | 30 | Porches | Porche en entrada |
| 14 | Pérgolas | Pérgola adosada en terraza | 31 | Porches | Porche en fachada principal |
| 15 | Cubiertas | Tejado de teja cerámica | 32 | Pérgolas | Pérgola con lamas |
| 16 | Pérgolas | Pérgola con teja azul | 33 | Porches | Gran porche zona de estar |
| 17 | Porches | Porche junto a fachada | | | |

Si numeraste las fotos en otro orden, corrige la categoría y el título desde el panel (**Galería de trabajos**). En el campo **Localidad** puedes poner el municipio real de cada trabajo (Altea, Torrevieja, Jávea…). Ese municipio se añade al texto alternativo de la foto y ayuda mucho al SEO local. No pongas una localidad que no sea la real.

## 3. Probar en tu ordenador

Si abres `index.html` con doble clic se verá la web, pero los cambios del CMS (`data/*.json`) no se cargan desde `file://`. Para probarla igual que en el servidor:

```bash
cd pergolasortiz
python -m http.server 8080
# abre http://localhost:8080  y  http://localhost:8080/en/
```

Para probar el panel en local sin iniciar sesión, abre otra terminal y ejecuta:

```bash
npx decap-server
# abre http://localhost:8080/admin/
```

## 4. Subir a GitHub

**Opción sencilla (desde el navegador):**
1. Entra en github.com → **New repository** → nombre `pergolasortiz` → **Private** o Public → **Create repository**.
2. Pulsa **uploading an existing file**, arrastra todo el contenido de la carpeta `pergolasortiz/` (incluida `images-seo/`) y pulsa **Commit changes**.

**Con Git (terminal):**
```bash
cd pergolasortiz
git init
git add .
git commit -m "Web Pérgolas Ortiz bilingüe con Decap CMS"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/pergolasortiz.git
git push -u origin main
```

## 5. Publicar la web y activar el CMS

Elige **una** de estas dos opciones.

### Opción A · Netlify + Identity (recomendada para el cliente)

Es la más sencilla, porque el cliente entra en el panel con su email y una contraseña, sin necesitar cuenta de GitHub. Netlify había anunciado que retiraría Identity, pero en febrero de 2026 dio marcha atrás y sigue siendo una opción con soporte.

1. En app.netlify.com: **Add new site → Import an existing project → GitHub** y elige `pergolasortiz`.
2. Deja **Build command** vacío y pon `.` como **Publish directory**. Pulsa **Deploy**.
3. En **Site configuration → Identity**, pulsa **Enable Identity**.
4. En **Registration**, elige **Invite only** para que nadie pueda registrarse por su cuenta.
5. En **Identity → Services → Git Gateway**, pulsa **Enable Git Gateway**.
6. En la pestaña **Identity**, pulsa **Invite users** y escribe el email del cliente y el tuyo.
7. Abre el email de invitación y crea la contraseña. El enlace lleva a la web y esta te redirige sola a `/admin/`.
8. Para el dominio: en **Domain management → Add a domain**, escribe `www.pergolasortiz.es` y sigue las instrucciones de DNS. El certificado HTTPS se activa automáticamente.

`admin/config.yml` ya viene preparado para esta opción (`backend: git-gateway`).

### Opción B · Cloudflare Pages + GitHub

Esta opción es para quien prefiere Cloudflare. Quien edite necesitará una cuenta de GitHub con acceso al repositorio.

1. **Cloudflare → Workers & Pages → Create → Pages → Connect to Git** y elige el repositorio. Deja **Build command** vacío y pon `/` como **Build output directory**.
2. **Worker de autenticación:** despliega el proyecto de código abierto `sveltia-cms-auth` (github.com/sveltia/sveltia-cms-auth, compatible con Decap) en tu cuenta de Cloudflare. Su README tiene un botón de despliegue directo. Te dará una URL tipo `https://pergolas-cms-auth.TU-CUENTA.workers.dev`.
3. **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App:**
   - Homepage URL: `https://www.pergolasortiz.es`
   - Authorization callback URL: `https://pergolas-cms-auth.TU-CUENTA.workers.dev/callback`
   - Copia el **Client ID** y genera un **Client secret**.
4. En el Worker, en **Settings → Variables and Secrets**, añade `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` y `ALLOWED_DOMAINS` con el valor `www.pergolasortiz.es`.
5. En `admin/config.yml`, comenta el bloque `git-gateway` y descomenta el de la **opción B**. Pon tu `repo` y la `base_url` del Worker.
6. En `admin/index.html` puedes borrar la línea del script de Netlify Identity.
7. En **Custom domains** del proyecto de Pages, añade `www.pergolasortiz.es`.

## 6. Qué se edita desde el panel (/admin)

| Sección del panel | Qué cambia en la web |
|---|---|
| **Galería de trabajos** | Añadir, quitar o reordenar fotos, cambiar la categoría del filtro, los títulos ES/EN y la localidad (alt SEO) |
| **Preguntas frecuentes** | Preguntas y respuestas en ES/EN |
| **Textos principales** | Antetítulo y texto de portada, e introducciones de cada sección, en ES/EN |
| **Datos de contacto** | Teléfonos, WhatsApp, email, dirección y horario en toda la web |

Cada cambio guardado en el panel genera un *commit* en GitHub y el hosting publica la web de nuevo en uno o dos minutos.

**Cómo funciona:** el HTML ya lleva todo el contenido escrito, de modo que Google lo indexa sin depender de JavaScript. Al cargar la página, `app.js` lee `data/*.json` y aplica encima lo que se haya cambiado en el panel.

**Lo que no se cambia desde el panel** y conviene tocar directamente en `index.html` y `en/index.html` (o pedírmelo):
- El `<h1>`, `<title>`, la meta *description* y las etiquetas Open Graph.
- Los textos de las fichas de los 6 servicios y los textos legales.
- El bloque **Schema.org (JSON-LD)**. Si cambias un teléfono, el email, la dirección o el horario, cámbialo también ahí para que coincida con lo que ve Google.
- Las FAQ del bloque `FAQPage` del JSON-LD. Si cambias mucho las preguntas desde el panel, actualízalas también en el JSON-LD.

## 7. SEO local: qué incluye y próximos pasos

**Incluido:**
- Un único `<h1>` por idioma y estructura `header / nav / main / section / article / footer`.
- `title`, `description`, `canonical`, `hreflang` (es, en y x-default), Open Graph y Twitter Cards en los dos idiomas.
- JSON-LD `HomeAndConstructionBusiness` con dirección, teléfonos, horario, las 6 marcas de proveedores, las 26 localidades en `areaServed` y el catálogo de servicios. También `WebSite` y `FAQPage`.
- Imágenes con `alt` descriptivo y local, `loading="lazy"` y la primera foto de portada con `fetchpriority="high"` y `preload`.
- `sitemap.xml` con las dos versiones y sus imágenes, y `robots.txt` que bloquea `/admin/`.

**Después de publicar:**
1. **Google Search Console:** añade la propiedad `https://www.pergolasortiz.es`, envía `sitemap.xml` y pide la indexación de `/` y `/en/`.
2. **Ficha de Google (Business Profile):** pon `https://www.pergolasortiz.es` como sitio web. El nombre, la dirección, el teléfono y el horario tienen que coincidir exactamente con los de la web.
3. Valida el marcado en search.google.com/test/rich-results y en validator.schema.org.
4. Mide el rendimiento con PageSpeed Insights. Las fotos de la galería deberían pesar menos de 250 KB cada una.
5. Si añades analítica (Google Analytics, píxel de Meta…), tendrás que añadir un banner de consentimiento de cookies y actualizar la política de cookies.

## 8. Revisar antes de publicar

- [ ] Las **respuestas de las FAQ** (plazos, mantenimiento, garantía, licencias) están redactadas de forma prudente. Confirma con Pérgolas Ortiz que reflejan cómo trabajan.
- [ ] La frase **"Madera certificada"** aparece en la portada y en la sección de calidad. Comprueba que los proveedores la suministran certificada (PEFC/FSC u otra).
- [ ] Los **textos legales** recogen los datos del titular que facilitaste. Es recomendable que los revise un asesor legal.
- [ ] Los **logos de proveedores** se ven mejor con fondo blanco o transparente y una proporción parecida.
- [ ] Las **categorías y localidades de la galería** son correctas (punto 2).
