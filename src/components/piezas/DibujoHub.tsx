"use client";

// El Hub de SPIKE Prime dibujado por el paquete («Pieza 2»), en el mismo
// hueco que ocupaba el dibujo anterior.
//
// Las dos proporciones coinciden —los dos SVG son 200 × 290—, así que el
// hueco mide lo mismo y nada de alrededor se mueve: las cajas de los puertos,
// las letras y los textos siguen donde estaban.
//
// Si el archivo no llega, se queda el dibujo de siempre en vez de un hueco
// vacío: aquí el Hub es la referencia de dónde va cada cosa.

import { useEffect, useRef, useState } from "react";
import { HubReal } from "@/components/brand/Hub";
import { cargarPiezasDibujo } from "@/components/piezas/cargarPiezasDibujo";

export function DibujoHub({
  className,
  puertosUsados = [],
}: {
  className?: string;
  /** Solo para el dibujo de respaldo: el del paquete no marca puertos. */
  puertosUsados?: readonly string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    const el = ref.current;
    if (!el) return;

    cargarPiezasDibujo()
      .then(() => {
        if (!vivo || !window.PiezasDibujo) return;
        el.innerHTML = window.PiezasDibujo.hub();
      })
      .catch(() => {
        if (vivo) setFallo(true);
      });

    return () => {
      vivo = false;
    };
  }, []);

  if (fallo) return <HubReal puertosUsados={puertosUsados} className={className} />;

  // El SVG del paquete trae viewBox y nada más, así que el ancho lo pone este
  // contenedor y el alto sale solo de la proporción. No se estira nunca.
  // Decorativo, igual que el dibujo anterior: quién va en cada puerto lo dicen
  // las cajas de al lado, que sí llevan su texto para el lector de pantalla.
  // aria-hidden tapa también el SVG del paquete, que trae su propia etiqueta,
  // para que no se anuncie dos veces.
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${className ?? ""} [&>svg]:block [&>svg]:h-auto [&>svg]:w-full`}
      // Reserva el sitio mientras llega el archivo, para que no dé un salto.
      style={{ aspectRatio: "200 / 290" }}
    />
  );
}
