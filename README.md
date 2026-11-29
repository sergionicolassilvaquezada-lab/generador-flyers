# Generador Rápido de Flyers Profesionales (Chile)

Aplicación web liviana (Vite + HTML + CSS + JavaScript puro, sin backend ni base de datos) publicada en línea para diseñar flyers rápidos, donde **la foto del trabajo se ve limpia** y **cada cliente puede llevarse un diseño distinto**.

## Qué incluye

1. **7 plantillas pensadas para oficios reales de Chile:**
   - **1. Mi Anuncio:** para vender tus propios flyers (`$8.000` Flyer + texto · `$10.000` Combo Facebook + WhatsApp · `$15.000` Pack 2 avisos).
   - **2. Desbrozadora / Pasto:** corte de pasto con desbrozadora en patio real chileno.
   - **3. Cañones y Leña:** limpieza de cañones con escobillón, estufas y leña.
   - **4. Aseo de Casas:** limpieza profunda por día o por hora.
   - **5. Gasfitería / Lavadoras:** maestro técnico con llave en terreno.
   - **6. Fletes y Mudanzas:** camioneta disponible en la comuna.
   - **7. Comida / Completos:** promoción del día con precio destacado.
2. **7 estilos de diseño intercambiables + botón "Variar diseño":**
   - *Foto + pie degradado*, *Titular arriba*, *Panel lateral*, *Marco + sello*, *Tarjeta flotante*, *Oferta impacto* y *Lista de precios*.
   - Puedes mezclar cualquier oficio con cualquier estilo y paleta para que dos clientes del mismo grupo de Facebook nunca tengan el mismo aviso.
3. **Control total del encuadre de la foto:**
   - Subida desde PC o celular, zoom, **mover foto arriba/abajo e izquierda/derecha** y oscurecimiento.
4. **Exportación PNG exacta en 3 formatos:**
   - `1080 × 1080` (Facebook / Marketplace / Mercado Libre / Yapo)
   - `1080 × 1920` (Estados de WhatsApp / Historias)
   - `1260 × 700` (**Tarjeta de presentación 9 × 5 cm** en alta resolución lista para llevar a cualquier imprenta)
   - Con marca de agua diagonal opcional `"MUESTRA"`.
5. **Pestaña "2. Texto + Google IA":**
   - Textos de venta persuasivos con emojis listos para copiar (Grupos de Facebook, Mensaje Gancho con Muestra, Yapo / Mercado Libre y WhatsApp).
   - Botón **"Copiar Prompt Maestro para Gemini"** para seguir trabajando gratis desde Gemini normal sin perder el contexto del negocio.
   - Conexión opcional con **Google AI Studio** y botón para copiar prompts chilenos para **Google Flow / Gemini Pro**.

## Uso en local (opcional)

```bash
npm install
npm run dev
```

## Cómo reemplazar las fotos base

1. Desde la app: pestaña **1. Diseñar Flyer** → sección **6. Foto de fondo** → **"Subir foto desde mi PC / Celular"**.
2. En el repositorio: reemplaza cualquier imagen dentro de `public/backgrounds/` manteniendo el mismo nombre.
