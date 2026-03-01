# NextWC - Tienda Online con Next.js + WooCommerce

Tienda online headless construida con **Next.js 16** y **WooCommerce REST API**.

## Requisitos

- Node.js 18+
- pnpm
- WordPress local con WooCommerce instalado (ej. `http://next-wp.local`)

## Configuracion de WordPress

1. En `wp-config.php` agregar (necesario para entornos sin HTTPS):

```php
define( 'WP_ENVIRONMENT_TYPE', 'local' );
```

2. En WordPress admin ir a **Usuarios > Perfil > Contrasenas de aplicacion** y crear una nueva.

## Instalacion

```bash
pnpm install
```

## Variables de entorno

Crear `.env.local` en la raiz del proyecto:

```env
NEXT_PUBLIC_WORDPRESS_URL=http://next-wp.local
WP_APP_USER=admin
WP_APP_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx
```

- `NEXT_PUBLIC_WORDPRESS_URL`: URL de tu WordPress
- `WP_APP_USER`: Usuario de WordPress
- `WP_APP_PASSWORD`: Contrasena de aplicacion generada en WordPress

## Desarrollo

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura del proyecto

```
src/
  app/
    page.tsx                  # Landing page
    layout.tsx                # Layout global con navbar y footer
    not-found.tsx             # Pagina 404
    products/
      page.tsx                # Listado de productos con filtros
      [slug]/page.tsx         # Detalle de producto
    categories/
      page.tsx                # Listado de categorias
      [slug]/page.tsx         # Productos por categoria
  components/
    product-card.tsx          # Tarjeta de producto reutilizable
  lib/
    woocommerce.ts            # Cliente API de WooCommerce
```

## Paginas

| Ruta | Descripcion |
|------|-------------|
| `/` | Landing con hero, categorias destacadas y productos recientes |
| `/products` | Listado con filtro por categoria y ordenamiento |
| `/products/[slug]` | Detalle de producto con galeria, atributos y relacionados |
| `/categories` | Grid de todas las categorias |
| `/categories/[slug]` | Productos de una categoria especifica |

## Tech Stack

- **Next.js 16** (App Router, Server Components)
- **Tailwind CSS 4**
- **WooCommerce REST API v3**
- **TypeScript**
