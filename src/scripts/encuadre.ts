// Encuadre de secciones para los enlaces del menú: cada [data-panel] tiene una posición "ideal" de scroll.
// - Las secciones de una pantalla (.pantalla), la portada y las marcadas data-panel="borde" parten en el
//   borde superior: su relleno ya deja el espacio de la cabecera.
// - Un panel que cabe en la pantalla queda centrado en el espacio visible bajo la cabecera.
// - Uno más alto queda con su inicio justo bajo la cabecera.
// El scroll normal es libre: la página no se acomoda sola.
const alturaCabecera = () => document.querySelector<HTMLElement>('[data-cabecera]')?.offsetHeight ?? 0;

export function posicionPanel(panel: HTMLElement) {
  const top = panel.getBoundingClientRect().top + window.scrollY;
  if (panel.classList.contains('pantalla') || panel.id === 'inicio' || panel.dataset.panel === 'borde') return Math.max(0, top);
  const alto = panel.offsetHeight;
  const cabecera = alturaCabecera();
  const visible = window.innerHeight - cabecera;
  const y = alto <= visible ? top - cabecera - (visible - alto) / 2 : top - cabecera - 24;
  return Math.max(0, Math.round(y));
}

// Para un id de sección (#planes), el primer panel que contiene o la sección misma.
export function posicionSeccion(seccion: HTMLElement) {
  const panel = seccion.matches('[data-panel]') ? seccion : seccion.querySelector<HTMLElement>('[data-panel]');
  return panel ? posicionPanel(panel) : seccion.getBoundingClientRect().top + window.scrollY;
}
