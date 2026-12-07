# Piezas para la plataforma de Luis — guía técnica para Claude

Estas piezas sustituyen **solo** cinco cosas de la plataforma que hoy están dibujadas a mano o son aproximadas.
Todo lo demás de la plataforma **se queda exactamente igual**.

## Reglas (obligatorias)

1. **No cambies el diseño de la plataforma**: ni colores, ni tipografías, ni márgenes, ni el orden de las secciones, ni ningún texto.
2. **No muevas nada de sitio.** Solo cambia el *contenido* de los huecos concretos que se indican abajo.
3. **No toques** la base de datos, las tablas, los usuarios, el inicio de sesión, las notas, las entregas ni las acciones del servidor (server actions). **El formato en que se guardan los programas no cambia.**
4. **Trabaja siempre en la rama `piezas-robotica`.** Nunca hagas push a `main` ni unas (merge) nada a `main`: eso lo decide Luis al final.
5. **No redibujes las piezas a mano.** Usa estos archivos tal cual, sin modificarlos. Si algo no encaja, explícaselo a Luis en vez de imitarlo.
6. Al terminar cada etapa: commit y push a la rama, el **link de prueba (Preview) de Vercel** de la rama, y la lista de archivos tocados. Luego espera a Luis.
7. **Para probar, usa solo las cuentas de prueba** (alumno y profesor de prueba). El link de prueba suele usar la misma base de datos que la web real.

## Archivos

| Archivo | Qué es |
|---|---|
| `bloques-lego.js` + `bloques-lego.css` | Los bloques reales (iguales a LEGO SPIKE Prime). Un solo archivo con dos piezas: `window.VisorBloques` (dibuja programas, solo lectura) y `window.MesaBloques` (el editor de los alumnos). Lleva su propio Blockly dentro: no usa ni cambia el Blockly que ya tenga el proyecto. Pesa ~800 KB: cárgalo solo en las páginas que lo usan. |
| `piezas-dibujo.js` + `piezas-dibujo.css` | Dibujos en SVG con proporciones fijas: el Hub visto desde arriba y las vigas. Expone `window.PiezasDibujo`. Sin dependencias. |
| `modelos-lego.json` / `modelos-lego.js` | Los 33 modelos oficiales de LEGO Education con el enlace a sus instrucciones, y qué modelo va en cada unidad. El `.js` expone `window.ModelosLego`. |
| `FORMATO-FILAS.md` | **El formato de programas recomendado**: «filas», el mismo que ya guarda la mesa de bloques de la plataforma, con los nombres de su catálogo. Cada bloque con un ejemplo. |
| `ejemplos-programas.json` | Programas de ejemplo (en «filas» y en formato de Blockly). |
| `CATALOGO-BLOQUES.md` | Solo si se usa el formato de Blockly: tipos internos, campos y valores. |

Resultado esperado (para comparar, no para copiar a mano):
- Piezas: `https://blockly-lego.vercel.app/piezas.html`
- Editor de los alumnos: `https://blockly-lego.vercel.app/prueba-mesa.html`

## Cómo cargarlas

Copia esta carpeta, sin cambiar nada, en la carpeta pública del proyecto (en Next.js: `public/piezas-robotica/`).
Carga los archivos **solo en las páginas que los usan**:

```html
<link rel="stylesheet" href="/piezas-robotica/bloques-lego.css">
<link rel="stylesheet" href="/piezas-robotica/piezas-dibujo.css">
<script src="/piezas-robotica/bloques-lego.js"></script>
<script src="/piezas-robotica/piezas-dibujo.js"></script>
```

En React/Next.js, usa la función `cargarBloquesLego()` de la Pieza 5 (sirve también para la Pieza 1): carga el archivo una sola vez y espera a que esté listo.

## Pieza 1 — Bloques de ejemplo (sustituye los bloques dibujados a mano)

Dónde: en cada sitio donde hoy se dibujan bloques en las explicaciones (bloques de la unidad, programas de ejemplo, soluciones de prácticas, programaciones de la prueba), en ese mismo hueco.

```js
VisorBloques.render(elemento, programa, { lang: 'es', escala: 0.9 });   // lang: 'es' o 'en'
VisorBloques.destroy(elemento);                                         // quitarlo (p. ej. al desmontar)
```

`programa` puede ser:
- **«filas» (recomendado)**: la lista que ya usa la plataforma, con los nombres de su catálogo. Ver `FORMATO-FILAS.md`.
  ```json
  [ { "texto": "Cuando se inicia el programa", "nivel": 0, "valores": [] },
    { "texto": "escribir Hello", "nivel": 0, "valores": ["Hola"] } ]
  ```
- o el formato de Blockly (ver `CATALOGO-BLOQUES.md` y `ejemplos-programas.json`).

Pasa a este formato **el mismo programa** que hoy está dibujado. Comprueba con `MesaBloques.comprobar(filas).igual === true`.
El visor ajusta su alto al programa y ocupa el ancho de su contenedor: no le cambies el tamaño a la sección que lo rodea.

```jsx
'use client';
import { useEffect, useRef } from 'react';
import { cargarBloquesLego } from './MesaBloquesLego';   // la función de la Pieza 5
export default function ProgramaBloques({ programa, lang = 'es' }) {
  const ref = useRef(null);
  useEffect(() => {
    let vivo = true; const el = ref.current;
    cargarBloquesLego().then(() => { if (vivo && el) window.VisorBloques.render(el, programa, { lang }); });
    return () => { vivo = false; if (window.VisorBloques && el) window.VisorBloques.destroy(el); };
  }, [JSON.stringify(programa), lang]);
  return <div ref={ref} />;
}
```

## Pieza 2 — Hub (sustituye solo el dibujo del Hub de "Teoría · los puertos")

**Mantén las cajas de los puertos, las letras y los textos de la plataforma.** Cambia solo el dibujo del Hub:

```js
contenedorDelDibujo.innerHTML = PiezasDibujo.hub({ matriz: '0000000000000000000000000', luz: '#ffffff' });
```

- Es un SVG que ocupa el ancho de su contenedor (`width:100%`) y mantiene su proporción. No lo estires.
- `matriz`: 25 cifras (0 apagado – 9 máximo), por filas. `luz`: color del anillo del botón central.
- Orientación (como el Hub real): USB y Bluetooth arriba, matriz 5×5 en el centro, botón central abajo, puertos A/C/E a la izquierda y B/D/F a la derecha.

## Pieza 3 — Vigas (sustituye solo el dibujo de cada viga de "El color dice la medida")

**Mantén las filas, los números y las cantidades de la plataforma.** En cada fila, cambia solo el dibujo de la viga:

```js
celdaDeLaViga.innerHTML = PiezasDibujo.viga(agujeros, color, { max: 15 });
```

- `max` = agujeros de la viga más larga de la tabla: así todas usan la misma escala y la de 15 mide 5 veces la de 3.
- Usa los mismos colores que la plataforma ya usa para cada medida.

## Pieza 4 — Enlace al modelo oficial de LEGO (en "Teoría · el montaje")

```js
const m = ModelosLego.deUnidad('1ESO', 5);   // { clave, nombre, url, pasos } o null
```

- Añade **un botón con el estilo de botones de la plataforma** (no un estilo nuevo), al principio de la sección "Teoría · el montaje":
  texto `Instrucciones oficiales de LEGO: <nombre>`, `href={m.url}`, `target="_blank" rel="noopener noreferrer"`.
- Si `m` es `null` (unidad que solo usa el Hub), no añadas nada. **No borres** los pasos de montaje que ya hay.
- Las instrucciones de LEGO no se pueden mostrar dentro de la página (LEGO lo bloquea): siempre en otra pestaña.

## Pieza 5 — Editor de los alumnos («TU PROGRAMA»), con los bloques reales

La plataforma ya tiene un componente «mesa de bloques» (búscalo por el texto `La mesa de bloques no ha podido abrirse`). Recibe
`{ bloques, filas, onChange, soloLectura = false, alto = 460, etiqueta }` y guarda los programas como «filas».
`MesaBloques` tiene **exactamente el mismo contrato y el mismo formato**: recibe los mismos datos y devuelve las mismas filas.
Por eso **no hay que tocar nada más**: ni las prácticas, ni el guardado, ni la base de datos, ni las vistas del profesor.

```js
const mesa = MesaBloques.crear(elemento, {
  bloques,            // los nombres permitidos en esta práctica (los mismos que recibe la mesa actual)
  filas,              // lo guardado
  onChange,           // (filas) => ... en cada cambio, igual que la mesa actual
  soloLectura, alto, etiqueta,
  lang: 'es',
  sinMarco: true,     // el borde y las esquinas los pone el contenedor de la plataforma
});
mesa.getFilas(); mesa.setFilas(filas); mesa.destroy();
MesaBloques.comprobar(filas);   // { igual, antes, despues }: abrir y volver a guardar sin tocar nada
```

Cómo cambiarlo **con un interruptor** (así se puede apagar con un solo cambio):

1. Crea `MesaBloquesLego` (por ejemplo, junto a la mesa actual), con este código:

```jsx
'use client';
import { useEffect, useRef, useState } from 'react';

let carga = null;
/** Carga /piezas-robotica/bloques-lego.js y su CSS una sola vez. */
export function cargarBloquesLego() {
  if (typeof window === 'undefined') return Promise.reject(new Error('sin navegador'));
  if (window.MesaBloques) return Promise.resolve();
  if (!carga) carga = new Promise((ok, mal) => {
    if (!document.querySelector('link[data-bloques-lego]')) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/piezas-robotica/bloques-lego.css'; l.dataset.bloquesLego = '1';
      document.head.appendChild(l);
    }
    const s = document.createElement('script'); s.src = '/piezas-robotica/bloques-lego.js'; s.async = true;
    s.onload = () => ok(); s.onerror = () => { carga = null; mal(new Error('no se ha podido cargar bloques-lego.js')); };
    document.head.appendChild(s);
  });
  return carga;
}

export default function MesaBloquesLego({ bloques, filas, onChange, soloLectura = false, alto = 460, etiqueta }) {
  const ref = useRef(null);
  const cambio = useRef(onChange); cambio.current = onChange;
  const iniciales = useRef(filas);
  const [error, setError] = useState(null);
  useEffect(() => {
    let vivo = true, mesa = null, obs = null; const el = ref.current;
    const abrir = () => cargarBloquesLego().then(() => {
      if (!vivo || !el) return;
      mesa = window.MesaBloques.crear(el, { bloques, filas: iniciales.current, soloLectura, alto, etiqueta, lang: 'es', sinMarco: true,
        onChange: (f) => cambio.current?.(f) });
    }).catch((e) => { if (vivo) setError(e.message); });
    // Igual que la mesa actual: se abre cuando se acerca a la pantalla
    if (typeof IntersectionObserver === 'undefined') abrir();
    else { obs = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { obs.disconnect(); abrir(); } }, { rootMargin: '400px' }); obs.observe(el); }
    return () => { vivo = false; obs?.disconnect(); mesa?.destroy(); };
  }, [bloques.join('|'), soloLectura]);
  if (error) return /* el MISMO mensaje de error y el MISMO estilo que usa la mesa actual */ null;
  return /* el MISMO contenedor que usa la mesa actual (mismas clases, alto, role, aria-label), con ref={ref} */ <div ref={ref} />;
}
```

   - Copia de la mesa actual **el contenedor** (`<div>` con sus clases, `style={{ height: alto, touchAction: 'none' }}`, `role="application"`, `aria-label={etiqueta}`) y **el mensaje de error** con su estilo. No inventes estilos.

2. Crea un archivo de configuración con el interruptor, por ejemplo `src/lib/bloques-lego.ts`:

```ts
/** true = el editor de los alumnos usa los bloques reales de LEGO. false = vuelve el editor anterior. */
export const USAR_BLOQUES_LEGO = true;
```

3. En el archivo de la mesa actual, **renombra** el componente (por ejemplo a `MesaBloquesAnterior`) **sin cambiar nada de su código**, y exporta
   con **el mismo nombre de antes** un componente que elija según el interruptor:

```jsx
export function MesaBloques(props) {   // mismo nombre y misma forma de exportar que antes
  return USAR_BLOQUES_LEGO ? <MesaBloquesLego {...props} /> : <MesaBloquesAnterior {...props} />;
}
```

   Así **ningún otro archivo cambia**: todas las páginas que usan la mesa (prácticas, taller, vistas del profesor) pasan a la nueva a la vez.

Comprobaciones de esta pieza (con el alumno de prueba, en el link de prueba):
- En una práctica, la caja de bloques muestra **solo** los bloques de esa práctica, con su color.
- Se pueden arrastrar, encajar y borrar bloques (arrastrándolos de vuelta a la caja). Funciona con el dedo en el iPad.
- «Guardar borrador» y recargar la página: el programa vuelve igual.
- Una entrega ya guardada con el editor anterior se abre y, sin tocar nada, `MesaBloques.comprobar(filas).igual` es `true`.
- Las vistas del profesor (solo lectura) muestran el programa.
- Si `USAR_BLOQUES_LEGO = false`, todo vuelve exactamente al editor anterior.
- Los textos del catálogo que todavía no tienen bloque real (p. ej. «Fijar aceleración del motor», «Extensión Gráfico de líneas», «Mis bloques») se ven como bloques con su color y su texto, y se guardan igual que antes. Díselo a Luis.

## Comprobación al final de cada etapa

- La página se ve **igual que antes** en todo lo que no sea la pieza cambiada (compárala en el link de prueba con la web real).
- No hay errores en la consola del navegador.
- Se ve bien en el iPad (o con un ancho de 820 px).

## Al final: unir los cambios a la web real (solo cuando Luis lo diga)

1. Abre un **Pull Request** de `piezas-robotica` hacia `main` con el resumen de todo lo cambiado. **No lo unas tú.**
2. Si Luis te dice que lo unas: comprueba que la rama está al día con `main` (si `main` ha cambiado, trae esos cambios a la rama y vuelve a probar), une el Pull Request y comprueba que Vercel publica la web sin errores.
3. Si Luis quiere unir solo una parte: quita de la rama lo que no quiere (por ejemplo, `USAR_BLOQUES_LEGO = false` para dejar el editor anterior) antes de unir.
4. Si después de publicar algo va mal: en Vercel → Deployments → la versión anterior → «Instant Rollback».
