import type Lenis from 'lenis';
import Snap from 'lenis/snap';

// Encuadre de secciones: cada [data-panel] tiene una posición "ideal" de scroll.
// - Si cabe en la pantalla (bajo la cabecera), queda centrado en el espacio visible.
// - Si es más alto, queda con su inicio justo bajo la cabecera.
// Al dejar de hacer scroll cerca de una de esas posiciones, la página se acomoda suavemente;
// los enlaces del menú llevan a esa misma posición.
const paneles = () => [...document.querySelectorAll<HTMLElement>('[data-panel]')];
const alturaCabecera = () => document.querySelector<HTMLElement>('[data-cabecera]')?.offsetHeight ?? 0;

export function posicionPanel(panel: HTMLElement) {
  const top = panel.getBoundingClientRect().top + window.scrollY;
  const alto = panel.offsetHeight;
  // Las secciones .pantalla ya reservan el espacio de la cabecera en su relleno.
  // Con data-panel="borde" la sección parte justo en el borde superior (su relleno deja aire bajo la cabecera).
  if (panel.classList.contains('pantalla') || panel.id === 'inicio' || panel.dataset.panel === 'borde') return Math.max(0, top);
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

export function cargarEncuadre(lenis: Lenis, alRefrescar: (fn: () => void) => void) {
  const snap = new Snap(lenis, {
    type: 'proximity',
    distanceThreshold: '45%',
    debounce: 250,
    duration: 0.9,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  let quitar: Array<() => void> = [];
  const recalcular = () => {
    quitar.forEach((fn) => fn());
    const maximo = document.documentElement.scrollHeight - window.innerHeight;
    const puntos = new Set(paneles().map((p) => Math.min(posicionPanel(p), maximo)));
    puntos.add(maximo);
    quitar = [...puntos].map((y) => snap.add(y));
  };

  alRefrescar(recalcular);
  recalcular();
}
