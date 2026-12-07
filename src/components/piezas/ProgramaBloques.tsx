"use client";

// Un programa dibujado con los bloques reales de LEGO SPIKE Prime («Pieza 1»
// del paquete). Sustituye al dibujo a mano DENTRO de su hueco: el contenedor,
// los márgenes y los textos de alrededor no los toca nadie.
//
// Recibe el MISMO programa que ya tenía la plataforma. No hay traducción de
// por medio: el formato «filas» del paquete (texto / valor / valores / nivel)
// es exactamente el ProgramRow que la plataforma guarda desde el principio,
// así que las filas se pasan tal cual y no pueden desviarse del original.

import { useEffect, useRef } from "react";
import { cargarBloquesLego } from "@/components/piezas/cargarBloquesLego";
import type { ProgramRow } from "@/lib/types";

export function ProgramaBloques({
  rows,
  label,
  lang = "es",
}: {
  rows: ProgramRow[];
  /** Para el lector de pantalla, igual que en el dibujo anterior. */
  label: string;
  lang?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const programa = JSON.stringify(rows);

  useEffect(() => {
    let vivo = true;
    const el = ref.current;
    if (!el) return;

    cargarBloquesLego()
      .then(() => {
        if (vivo && window.VisorBloques) window.VisorBloques.render(el, JSON.parse(programa), { lang });
      })
      .catch(() => {
        // Si el archivo no carga, el hueco se queda vacío en vez de romper la
        // página: esta pieza es una ilustración, no algo que haga falta para
        // preparar la clase.
      });

    return () => {
      vivo = false;
      window.VisorBloques?.destroy(el);
    };
  }, [programa, lang]);

  return <div ref={ref} role="img" aria-label={label} />;
}
