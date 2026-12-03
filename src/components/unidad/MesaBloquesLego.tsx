"use client";

// La mesa de bloques de los alumnos, con los bloques reales de LEGO
// («Pieza 5» del paquete).
//
// Tiene EXACTAMENTE el mismo contrato que la mesa anterior: recibe los mismos
// datos y devuelve las mismas filas. Por eso no hay que tocar nada más —ni las
// prácticas, ni el guardado, ni la base de datos, ni las vistas del profesor—:
// el formato en que se guardan los programas no cambia.
//
// El contenedor, el alto, el role, la etiqueta y el mensaje de error son los
// de la mesa de siempre, copiados tal cual. Lo único que cambia es quién
// dibuja dentro.

import { useEffect, useRef, useState } from "react";
import { cargarBloquesLego, type MesaViva } from "@/components/piezas/cargarBloquesLego";
import type { ProgramRow } from "@/lib/types";

export function MesaBloquesLego({
  bloques,
  filas,
  onChange,
  soloLectura = false,
  alto = 460,
  etiqueta,
}: {
  bloques: string[];
  filas: ProgramRow[];
  onChange?: (filas: ProgramRow[]) => void;
  soloLectura?: boolean;
  alto?: number;
  etiqueta: string;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const avisar = useRef(onChange);
  avisar.current = onChange;
  // Igual que en la mesa anterior: el programa de partida se usa una sola vez
  // al abrir. Si se volviera a aplicar en cada cambio, el alumno no podría
  // mover nada.
  const partida = useRef(filas);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    let mesa: MesaViva | null = null;
    let vigilante: IntersectionObserver | null = null;
    const el = caja.current;
    if (!el) return;

    const abrir = () =>
      cargarBloquesLego()
        .then(() => {
          if (!vivo || !window.MesaBloques) return;
          mesa = window.MesaBloques.crear(el, {
            bloques,
            filas: partida.current,
            soloLectura,
            alto,
            etiqueta,
            lang: "es",
            // El borde y las esquinas los pone el contenedor de la plataforma.
            sinMarco: true,
            onChange: (f) => avisar.current?.(f as ProgramRow[]),
          });
        })
        .catch((e: Error) => {
          if (vivo) setError(e.message);
        });

    // Igual que la mesa anterior: se abre cuando se acerca a la pantalla.
    if (typeof IntersectionObserver === "undefined") {
      abrir();
    } else {
      vigilante = new IntersectionObserver(
        (entradas) => {
          if (entradas.some((x) => x.isIntersecting)) {
            vigilante?.disconnect();
            abrir();
          }
        },
        { rootMargin: "400px" },
      );
      vigilante.observe(el);
    }

    return () => {
      vivo = false;
      vigilante?.disconnect();
      try {
        mesa?.destroy();
      } catch {
        /* la mesa ya estaba recogida */
      }
    };
    // La mesa se monta una vez por práctica: `filas` no entra aquí a
    // propósito, porque volver a montarla a cada cambio sería inmanejable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bloques.join("|"), soloLectura]);

  if (error) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-ink-300 bg-ink-50 p-5 font-bold text-ink-600">
        La mesa de bloques no ha podido abrirse ({error}). Avisa a tu profesor.
      </p>
    );
  }

  return (
    <div
      ref={caja}
      role="application"
      aria-label={etiqueta}
      style={{ height: alto, touchAction: "none" }}
      className="editor-bloques w-full overflow-hidden rounded-2xl border-2 border-ink-100"
    />
  );
}
