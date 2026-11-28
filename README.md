# Generador Rápido de Flyers Profesionales (Chile)

Aplicación web liviana (Vite + HTML + CSS + JavaScript puro, sin backend ni base de datos) lista para publicar en línea (GitHub Pages / Cloud Run) y usar desde PC o celular.

## Qué incluye

1. **7 plantillas pensadas para Chile (máximo 4 bloques cortos por flyer):**
   - **1. Mi Anuncio:** para vender flyers (`$8.000` / `$10.000` / `$18.000` en FB/Yapo y `$10.000` / `$12.000` / `$20.000` en Mercado Libre).
   - **2. Desbrozadora / Pasto:** corte de pasto con desbrozadora en patio real chileno.
   - **3. Cañones y Leña:** limpieza de cañones, estufas a leña y picado de leña.
   - **4. Aseo de Casas:** limpieza profunda por día o media jornada.
   - **5. Gasfitería / Lavadoras:** maestro técnico a domicilio.
   - **6. Fletes y Mudanzas:** camioneta disponible en la comuna.
   - **7. Comida / Completos:** promoción del día con precio gigante.
2. **Exportación PNG exacta:** `1080 × 1080` (Facebook / Mercado Libre / Yapo) o `1080 × 1920` (Estados de WhatsApp), con marca de agua diagonal opcional `"MUESTRA"`.
3. **Pestaña "2. Texto + Google IA":**
   - Genera automáticamente el texto de venta listo para copiar (Grupos de Facebook, Mensaje Gancho con Muestra, Yapo / Mercado Libre y WhatsApp).
   - Conexión opcional con **Google AI Studio (API Key guardada solo en tu navegador)** para generar fotos chilenas y redactar variantes de texto con Gemini.
   - Botón para copiar prompts optimizados para **Google Flow / Gemini Pro** sin letras deformadas.

## Uso en local (opcional)

```bash
npm install
npm run dev
```

## Cómo reemplazar las fotos base

1. Desde la app: pestaña **1. Diseñar Flyer** → sección **5. Foto de fondo** → **"Subir foto desde mi PC / Celular"**.
2. En el repositorio: reemplaza cualquier imagen dentro de `public/backgrounds/` manteniendo el mismo nombre.
