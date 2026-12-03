"use client";

// Una viga dibujada por el paquete («Pieza 3»), en el hueco que ocupaba el
// dibujo anterior de «El color dice la medida».
//
// El ancho lo pone la propia pieza: `viga()` devuelve un SVG con
// `width: (agujeros / max) * 100%`, de modo que todas comparten escala y la
// de 15 mide cinco veces la de 3. Por eso el contenedor va al 100% y NO
// repite ese porcentaje: aplicado dos veces, la de 3 saldría cinco veces más
// corta de lo que debe.
//
// Si el archivo no llega, se queda el dibujo de siempre, que entra como
// `respaldo`: esta tabla es una regla, y sin las barras no dice nada.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cargarPiezasDibujo } from "@/components/piezas/cargarPiezasDibujo";

export function DibujoViga({
  agujeros,
  color,
  max,
  respaldo,
}: {
  agujeros: number;
  color: string;
  max: number;
  respaldo: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    const el = ref.current;
    if (!el) return;

    cargarPiezasDibujo()
      .then(() => {
        if (!vivo || !window.PiezasDibujo) return;
        el.innerHTML = window.PiezasDibujo.viga(agujeros, color, { max });
      })
      .catch(() => {
        if (vivo) setFallo(true);
      });

    return () => {
      vivo = false;
    };
  }, [agujeros, color, max]);

  if (fallo) return <>{respaldo}</>;

  return <span ref={ref} aria-hidden="true" className="block" />;
}
