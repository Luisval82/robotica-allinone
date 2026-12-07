/*
 * DIBUJOS DE PIEZAS (JS simple, sin dependencias): Hub con sus puertos y tabla de vigas.
 * Todo se dibuja en SVG con proporciones fijas: nunca se estira, sea cual sea el ancho de la página.
 *
 *   PiezasDibujo.hubPuertos(elemento, { puertos: { A: 'Motor mediano', ... }, dentro: ['Matriz de luces 5x5', ...], nota: '...' })
 *   PiezasDibujo.hub({ matriz: '0909099999...', luz: '#00b94d' })   -> texto SVG del Hub solo
 *   PiezasDibujo.vigas(elemento, [{ agujeros: 3, color: '#f5c400', cantidad: 6 }, ...])
 */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Símbolo de Bluetooth (runa ᛒ), centrado en (0,0), alto 10
  const bluetooth = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-2.6 -2.4 L2.6 2.6 L0 5 V-5 L2.6 -2.6 L-2.6 2.4" fill="none" stroke="#3a3a3a" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>`;

  /** Hub visto desde arriba (vertical): USB y Bluetooth arriba, matriz 5x5 en el centro, botón central abajo; puertos A/C/E a la izquierda y B/D/F a la derecha. */
  function hub(o = {}) {
    const W = 200, H = 290;
    const m = /^[0-9]{25}$/.test(o.matriz || '') ? o.matriz : '0'.repeat(25);
    const luz = o.luz || '#ffffff';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="pd-hub" role="img" aria-label="Hub de SPIKE Prime">`;
    // Cuerpo amarillo (se ve por los lados) y tapa blanca
    s += `<rect x="4" y="6" width="${W - 8}" height="${H - 12}" rx="18" fill="#f5c400" stroke="#c99d00" stroke-width="1.5"/>`;
    s += `<rect x="14" y="10" width="${W - 28}" height="${H - 20}" rx="14" fill="#f4f4f2" stroke="#cfcfcb" stroke-width="1.5"/>`;
    // Tornillos de las esquinas
    for (const [x, y] of [[30, 26], [W - 30, 26], [30, H - 26], [W - 30, H - 26]])
      s += `<circle cx="${x}" cy="${y}" r="7.5" fill="#e6e6e3" stroke="#bdbdb8" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="3.2" fill="#d2d2ce"/>`;
    // Arriba: USB (izquierda) y botón de Bluetooth (derecha)
    s += `<rect x="66" y="18" width="26" height="9" rx="2.5" fill="#3a3a3a"/><rect x="70" y="21" width="18" height="3" rx="1" fill="#777"/>`;
    s += `<circle cx="134" cy="46" r="11" fill="#ffffff" stroke="#c4c4c0" stroke-width="1.4"/>` + bluetooth(134, 46, 1);
    // Puertos: ranura negra en el borde y su letra
    const ys = [82, 145, 208];
    [['A', 'C', 'E'], ['B', 'D', 'F']].forEach((col, lado) => col.forEach((p, k) => {
      const x = lado ? W - 22 : 14;
      s += `<rect x="${x}" y="${ys[k] - 11}" width="8" height="22" rx="2" fill="#2b2b2b"/>`;
      s += `<text x="${lado ? W - 34 : 34}" y="${ys[k] + 4}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="11" font-weight="600" fill="#8a8a86">${p}</text>`;
    }));
    // Matriz de luces 5x5
    const lado = 13, hueco = 4.5, x0 = W / 2 - (5 * lado + 4 * hueco) / 2, y0 = 92;
    for (let i = 0; i < 25; i++) {
      const b = Number(m[i]);
      s += `<rect x="${x0 + (i % 5) * (lado + hueco)}" y="${y0 + Math.floor(i / 5) * (lado + hueco)}" width="${lado}" height="${lado}" rx="2.5" fill="${b ? '#fff7d6' : '#e3e3df'}" stroke="${b ? '#f0c64a' : '#d6d6d2'}" stroke-width="1"${b ? ` opacity="${0.45 + 0.55 * b / 9}"` : ''}/>`;
    }
    // Abajo: botón central con su anillo de luz, entre las flechas izquierda y derecha
    const cy = 236;
    s += `<rect x="${W / 2 - 46}" y="${cy - 13}" width="92" height="26" rx="13" fill="#e9e9e6" stroke="#cfcfcb" stroke-width="1.2"/>`;
    s += `<path d="M${W / 2 - 34} ${cy} l7 -5.5 v11 z" fill="#7a7a76"/><path d="M${W / 2 + 34} ${cy} l-7 -5.5 v11 z" fill="#7a7a76"/>`;
    s += `<circle cx="${W / 2}" cy="${cy}" r="21" fill="${luz}" opacity=".9"/><circle cx="${W / 2}" cy="${cy}" r="16.5" fill="#fbfbfa" stroke="#d5d5d1" stroke-width="1.2"/>`;
    return s + '</svg>';
  }

  /** Hub con las cajas de lo que va en cada puerto (como en "Teoría · los puertos"). */
  function hubPuertos(el, o = {}) {
    const P = o.puertos || {};
    const caja = (p) => `<div class="pd-caja${P[p] ? ' ocupado' : ''}">${esc(P[p] || 'Libre')}</div>`;
    const fila = (izq, der) => `<div class="pd-fila">${caja(izq)}<span class="pd-guion"></span><span class="pd-letra">${izq}</span><span class="pd-hueco"></span><span class="pd-letra">${der}</span><span class="pd-guion"></span>${caja(der)}</div>`;
    el.classList.add('pd-puertos');
    el.innerHTML = `<div class="pd-grid">${fila('A', 'B')}${fila('C', 'D')}${fila('E', 'F')}<div class="pd-centro">${hub(o)}</div></div>
      ${o.dentro ? `<div class="pd-dentro"><b>DENTRO DEL HUB</b>${o.dentro.map((d) => `<span>${esc(d)}</span>`).join('')}</div>` : ''}
      ${o.nota ? `<p class="pd-nota">${esc(o.nota)}</p>` : ''}`;
  }

  /** Una viga sola (SVG) a escala real. `max` = agujeros de la viga más larga de la tabla, para que todas usen la misma escala. */
  function viga(agujeros, color, o = {}) {
    const n = agujeros, M = 20, w = n * M, oscuro = o.borde || 'rgba(0,0,0,.28)', max = o.max || n;
    let ag = '';
    for (let i = 0; i < n; i++) {
      const cx = M / 2 + i * M;
      ag += `<circle cx="${cx}" cy="${M / 2}" r="${M * 0.32}" fill="rgba(0,0,0,.22)" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/><circle cx="${cx}" cy="${M / 2 + 1}" r="${M * 0.21}" fill="rgba(0,0,0,.38)"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${w + 2} ${M + 2}" preserveAspectRatio="xMinYMid meet" style="display:block;height:auto;width:${(n / max) * 100}%;max-width:100%" role="img" aria-label="Viga de ${n} agujeros"><rect x="0" y="0" width="${w}" height="${M}" rx="${M / 2}" fill="${color}" stroke="${oscuro}" stroke-width="1.2"/><rect x="${M * 0.35}" y="${M * 0.12}" width="${w - M * 0.7}" height="${M * 0.16}" rx="${M * 0.08}" fill="#fff" opacity=".25"/>${ag}</svg>`;
  }

  /** Tabla de vigas a escala real: todas con el mismo tamaño de agujero; la de 15 mide 5 veces la de 3. */
  function vigas(el, lista) {
    const max = Math.max(...lista.map((v) => v.agujeros));
    el.classList.add('pd-vigas');
    el.innerHTML = lista.map((v) =>
      `<div class="pd-viga"><b>${v.agujeros}</b><div class="pd-barra">${viga(v.agujeros, v.color, { max, borde: v.borde })}</div><span>×${v.cantidad}</span></div>`).join('');
  }

  window.PiezasDibujo = { hub, hubPuertos, vigas, viga };
})();
