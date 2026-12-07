// Qué programas sabe dibujar el paquete de bloques de LEGO y cuáles no.
//
// Casi todo lo dibuja bien, y cuando un bloque no lo conoce cae a un bloque
// genérico con el color de la plataforma y el texto entero: feo pero correcto.
//
// Hay una excepción que no es cosmética. «Mis bloques: Crear un bloque con
// entradas» abre una boca —lo que va debajo, con sangría, es el cuerpo del
// bloque propio— y el paquete no tiene esa boca. El cuerpo se le sale de la
// definición, la definición se va al final y los bloques acaban montados unos
// encima de otros: el programa queda ilegible.
//
// Mientras el paquete no lo soporte, esos programas se dibujan como siempre.
// Son 30 de los 189 del temario, en 2.º UD8 y en 3.º UD3, UD5, UD8 y UD9.
//
// La segunda excepción es la misma historia: un programa con más de un
// sombrero («Cuando se inicia el programa», «Cuando se reciba el mensaje»…)
// son varias pilas sueltas, y el paquete las coloca casi en el mismo punto, de
// forma que se tapan unas a otras. Son 40 programas del temario, casi todos de
// 3.º, donde los mensajes son el pan de cada día.
//
// En los dos casos lo que se pierde es el programa entero, no un bloque: por
// eso se dibujan con el dibujo de siempre en vez de con los bloques de LEGO.
// Cuando el paquete lo arregle, se quita de aquí y vuelven solos.

import { getBlockInfo } from "@/lib/bloques";
import type { ProgramRow } from "@/lib/types";

/** Bloques que rompen el dibujo, no solo su estilo. */
const ROMPEN_EL_DIBUJO = new Set(["Mis bloques: Crear un bloque con entradas"]);

/** Los sombreros: los bloques con los que arranca una pila. */
function esSombrero(fila: ProgramRow): boolean {
  return (fila.nivel ?? 0) === 0 && getBlockInfo(fila.texto).forma === "inicio";
}

export function sePuedeDibujarConLego(filas: ProgramRow[]): boolean {
  if (filas.some((fila) => ROMPEN_EL_DIBUJO.has(fila.texto))) return false;
  return filas.filter(esSombrero).length < 2;
}
