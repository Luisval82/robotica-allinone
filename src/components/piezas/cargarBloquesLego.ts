// Carga /piezas-robotica/bloques-lego.js y su CSS una sola vez.
//
// El archivo pesa unos 800 KB y trae su propio Blockly dentro, así que no se
// mete en el paquete de la web: se pide al vuelo y solo en las páginas que lo
// usan. La promesa se guarda para que varios visores en la misma página no lo
// pidan tres veces.
//
// Es la función de la «Pieza 5» del paquete (LEEME-PARA-CLAUDE.md), que sirve
// también para la «Pieza 1»: por eso vive aparte y no dentro de un componente.

/** Lo que el archivo deja en `window`. Solo lo que usamos. */
export interface VisorBloquesApi {
  render(
    elemento: Element,
    programa: unknown,
    opciones?: { lang?: string; escala?: number },
  ): void;
  destroy(elemento: Element): void;
}

/** Una mesa ya abierta. */
export interface MesaViva {
  getFilas(): unknown;
  setFilas(filas: unknown): void;
  destroy(): void;
}

export interface MesaBloquesApi {
  crear(
    elemento: Element,
    opciones: {
      bloques: string[];
      filas: unknown;
      onChange?: (filas: unknown) => void;
      soloLectura?: boolean;
      alto?: number;
      etiqueta?: string;
      lang?: string;
      sinMarco?: boolean;
    },
  ): MesaViva;
  comprobar(filas: unknown): { igual: boolean; antes: unknown; despues: unknown };
}

declare global {
  interface Window {
    VisorBloques?: VisorBloquesApi;
    MesaBloques?: MesaBloquesApi;
  }
}

let carga: Promise<void> | null = null;

export function cargarBloquesLego(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("sin navegador"));
  if (window.MesaBloques) return Promise.resolve();

  carga ??= new Promise<void>((ok, mal) => {
    if (!document.querySelector("link[data-bloques-lego]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "/piezas-robotica/bloques-lego.css";
      l.dataset.bloquesLego = "1";
      document.head.appendChild(l);
    }
    const s = document.createElement("script");
    s.src = "/piezas-robotica/bloques-lego.js";
    s.async = true;
    s.onload = () => ok();
    s.onerror = () => {
      carga = null;
      mal(new Error("no se ha podido cargar bloques-lego.js"));
    };
    document.head.appendChild(s);
  });

  return carga;
}
