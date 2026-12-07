/**
 * El interruptor de la mesa de bloques de los alumnos.
 *
 * true  = la mesa usa los bloques reales de LEGO (MesaBloquesLego).
 * false = vuelve el editor anterior, exactamente como estaba.
 *
 * Es lo único que hay que cambiar para ir de una a otra: todas las pantallas
 * que usan la mesa —las prácticas, el taller y las vistas del profesor—
 * siguen llamando al mismo componente con los mismos datos.
 */
export const USAR_BLOQUES_LEGO = true;
