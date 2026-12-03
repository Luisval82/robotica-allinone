// Enlace a las instrucciones oficiales de montaje de LEGO Education
// («Pieza 4» del paquete), al principio de «Teoría · el montaje».
//
// Los datos salen del propio archivo del paquete. Se importa el .json y no el
// .js porque el .js solo sirve para dejar ModelosLego en `window`, y aquí
// hace falta en el servidor: es un enlace, no un dibujo, y tiene que estar en
// el HTML desde el primer momento, no aparecer después.
//
// LEGO no deja enseñar sus instrucciones dentro de otra web, así que siempre
// en otra pestaña.

import modelos from "../../../public/piezas-robotica/modelos-lego.json";
import { ExternalLinkIcon } from "@/components/ui/icons";
import type { Course } from "@/lib/types";

interface Modelo {
  nombre: string;
  url: string;
  pasos: number;
}

/** El modelo oficial de una unidad, o null si esa unidad solo usa el Hub. */
export function modeloDeUnidad(curso: Course, unidad: number): Modelo | null {
  const porCurso = (modelos.porUnidad as Record<string, Record<string, string | null>>)[curso];
  const clave = porCurso?.[String(unidad)];
  if (!clave) return null;
  return (modelos.modelos as Record<string, Modelo>)[clave] ?? null;
}

export function BotonModeloLego({ curso, unidad }: { curso: Course; unidad: number }) {
  const modelo = modeloDeUnidad(curso, unidad);
  if (!modelo) return null;

  // Mismo botón que el «Abrir LEGO® Education» de la cabecera: mismo color,
  // mismo radio, misma tipografía y el mismo alto de 3rem. Lo único distinto
  // es min-h en vez de alto fijo, porque aquí la etiqueta lleva el nombre del
  // modelo y en un móvil «Advanced Driving Base Parts» no cabe en una línea.
  return (
    <a
      href={modelo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center gap-2 self-start rounded-2xl bg-ink-900 px-5 py-2.5 font-display text-base font-semibold tracking-wide text-white transition hover:bg-ink-700"
    >
      Instrucciones oficiales de LEGO: {modelo.nombre}
      <ExternalLinkIcon className="size-4 shrink-0" />
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  );
}
