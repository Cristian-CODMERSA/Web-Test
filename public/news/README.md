# Imágenes de noticias

Coloca aquí las imágenes que acompañan a las noticias publicadas en `/noticias`.

Recomendaciones:
- Formato: JPG o WebP
- Proporción: 16:9 (por ejemplo 1280×720)
- Peso máximo: 300 KB

Para usar una imagen, en `src/routes/noticias.tsx` añade el campo `image` a la noticia:

```ts
{
  cat: "Comunicado",
  date: "10 de junio de 2026",
  title: "Título",
  excerpt: "Resumen...",
  image: "/news/mi-imagen.jpg",
}
```
