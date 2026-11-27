# Sincronizar repos de idioma

El código se desarrolla en `salvador-boat` (`.com`). Los deploys `.es`, `.nl` y `.fr` son copias del mismo árbol con:

- `public/llms.txt` tomado de `content/llms/llms.{es,nl,fr}.txt`
- `TURBNB_DEFAULT_LOCALE` en `src/lib/turbnb-widget-assets.ts` (`es` / `nl` / `fr`)
- variables de Vercel propias (`NEXT_PUBLIC_SITE_URL`, emails, `SITE_URL`)

## Script

Desde la raíz de `salvador-boat`:

```bash
bash scripts/sync-locale-repos.sh
```

Copia `src/`, `content/`, `public` (sin machacar `.env*`) hacia las carpetas hermanas y aplica el `llms.txt` y el locale del widget.

No hace commit ni push. Revisar `git status` en cada repo antes de desplegar.

## Variables Vercel

| Proyecto | NEXT_PUBLIC_SITE_URL |
|----------|----------------------|
| salvador-boat | https://www.salvadoribiza.com |
| salvador-esp | https://www.salvadoribiza.es |
| salvador-boat-nl | https://www.salvadoribiza.nl |
| salvador-boat-fr | https://www.salvadoribiza.fr |

También `NEXT_PUBLIC_SITE_URL_EN/ES/NL/FR` en cada proyecto para hreflang.

## Después del deploy

- `https://www.salvadoribiza.XX/llms.txt` en el idioma del dominio
- `sitemap.xml` y `robots.txt` con Host de ese dominio
- Rich Results en `/boat-trips/day-trip` y `/faq`
