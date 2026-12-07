// Carga /piezas-robotica/piezas-dibujo.js y su CSS una sola vez.
//
// Son 4 KB sin dependencias, pero se piden al vuelo igual que los bloques: en
// las páginas que no dibujan el Hub no hacen falta. La promesa se guarda para
// que varios dibujos en la misma página no lo pidan tres veces.

/** Lo que el archivo deja en `window`. Solo lo que usamos. */
export interface PiezasDibujoApi {
  /** El Hub visto desde arriba, como texto SVG. */
  hub(opciones?: { matriz?: string; luz?: string }): string;
  /** Una viga de n agujeros, como texto SVG. */
  viga(agujeros: number, color: string, opciones?: { max?: number; borde?: string }): string;
}

declare global {
  interface Window {
    PiezasDibujo?: PiezasDibujoApi;
  }
}

let carga: Promise<void> | null = null;

export function cargarPiezasDibujo(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("sin navegador"));
  if (window.PiezasDibujo) return Promise.resolve();

  carga ??= new Promise<void>((ok, mal) => {
    if (!document.querySelector("link[data-piezas-dibujo]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "/piezas-robotica/piezas-dibujo.css";
      l.dataset.piezasDibujo = "1";
      document.head.appendChild(l);
    }
    const s = document.createElement("script");
    s.src = "/piezas-robotica/piezas-dibujo.js";
    s.async = true;
    s.onload = () => ok();
    s.onerror = () => {
      carga = null;
      mal(new Error("no se ha podido cargar piezas-dibujo.js"));
    };
    document.head.appendChild(s);
  });

  return carga;
}
