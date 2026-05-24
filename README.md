# Opita Code — Stream Assets

Overlays y pantallas para OBS Studio con la identidad visual de Opita Code.

## Estructura

```
opita-stream-assets/
├── shared/
│   ├── brand.css                              ← Tokens de marca
│   ├── opita-code-horizontal-black-v4.png     ← Logo horizontal
│   └── opita-code-symbol-black-v4.png         ← Logo símbolo
├── screens/                                   ← Pantallas completas (1920×1080)
│   ├── starting-soon.html
│   ├── brb.html
│   └── outro.html
└── overlays/                                  ← Overlays transparentes
    ├── webcam-frame.html
    ├── bottom-bar.html
    └── topic-panel.html
```

## Configuración en OBS

Cada archivo se agrega como **Browser Source** en OBS:

### Pantallas (screens/)

| Archivo | Dimensiones | Descripción |
|---------|-------------|-------------|
| `starting-soon.html` | 1920 × 1080 | Pantalla de inicio con logo y título |
| `brb.html` | 1920 × 1080 | Pantalla de pausa con animación de espera |
| `outro.html` | 1920 × 1080 | Pantalla de cierre con links sociales |

**Configuración del Browser Source:**
1. Fuentes → Agregar → **Browser**
2. Marcar **Local file** y seleccionar el `.html`
3. Ancho: `1920` — Alto: `1080`
4. Desmarcar "Shutdown source when not visible" para evitar que la animación reinicie

### Overlays (overlays/)

| Archivo | Dimensiones | Descripción |
|---------|-------------|-------------|
| `webcam-frame.html` | 480 × 310 | Marco para cámara con indicador LIVE |
| `bottom-bar.html` | 1920 × 48 | Barra inferior con ticker informativo |
| `topic-panel.html` | 400 × 80 | Panel de proyecto/tema actual |
| `alert-box.html` | 450 × 120 | Notificaciones de alertas (Follows, Subs, etc.) |
| `chat-box.html` | 400 × 500 | Caja de chat estilizada con mensajes simulados |

**Configuración del Browser Source:**
1. Fuentes → Agregar → **Browser**
2. Marcar **Local file** y seleccionar el `.html`
3. Usar las dimensiones indicadas arriba
4. Marcar **Refresh browser when scene becomes active** si el contenido cambió

### Tip: Ruta absoluta vs relativa

Si los estilos no cargan (logo no visible, sin fuentes), usa la ruta absoluta en vez de local file:

```
file:///C:/Users/nicou/Documents/dev/Opita-Code/opita-stream-assets/screens/starting-soon.html
```

## Personalización

### Contenido editable

Los archivos tienen comentarios `<!-- EDITAR: ... -->` marcando las zonas que cambian:

- **outro.html**: Links sociales, fecha del próximo stream
- **bottom-bar.html**: Proyecto actual, stack, links
- **topic-panel.html**: Nombre del proyecto, tarea actual
- **webcam-frame.html**: Tu nombre y handle
- **alert-box.html**: Lista de alertas simuladas, tiempos de exposición
- **chat-box.html**: Lista de mensajes del chat para simulación de loop

### Tokens de marca (brand.css)

| Token | Valor | Uso |
|-------|-------|-----|
| `--oc-bg` | `#FAFAFA` | Fondo principal |
| `--oc-surface` | `#FFFFFF` | Cards, paneles |
| `--oc-text` | `#09090B` | Texto principal |
| `--oc-muted` | `#71717A` | Texto secundario |
| `--oc-accent` | `#c2410c` | Naranja Opita |
| `--oc-border` | `#E4E4E7` | Bordes |
| `--oc-tag-bg` | `#F4F4F5` | Fondo de pills |
| `--oc-live` | `#16a34a` | Indicador LIVE |

## Logo

> **IMPORTANTE**: Los logos en `shared/` son copias exactas de los archivos oficiales.
> No los modifiques, reescales desproporcionalmente ni los recrees.
