import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cargarEncuadre, posicionSeccion } from './encuadre';
import { cargarGaleria } from './galeria';
import { cargarOnline } from './online';
import { cargarFocoPlanes } from './planes';
import { cargarTransicion } from './servicios';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | undefined;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((segundos) => lenis?.raf(segundos * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Apariciones al entrar en pantalla.
const aparicion = new IntersectionObserver(
  (entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add('is-in');
      aparicion.unobserve(entrada.target);
    }
  },
  { rootMargin: '0px 0px -10% 0px' },
);
document.querySelectorAll('[data-reveal]').forEach((el) => aparicion.observe(el));

cargarTransicion();
cargarGaleria();
cargarFocoPlanes();
cargarOnline();
if (lenis) cargarEncuadre(lenis, (fn) => ScrollTrigger.addEventListener('refresh', fn));

// Los enlaces del menú llevan a la sección ya encuadrada (centrada o bajo la cabecera).
const altura = (hash: string) => {
  const elemento = document.getElementById(hash.slice(1));
  return elemento ? posicionSeccion(elemento) : null;
};

document.addEventListener('click', (evento) => {
  const enlace = (evento.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!enlace || enlace.hash === '#contenido') return;
  const y = altura(enlace.hash);
  if (y === null) return;
  evento.preventDefault();
  history.pushState(null, '', enlace.hash);
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo(0, y);
});

// La cabecera se aclara al bajar y su línea muestra cuánto se ha recorrido.
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
const marcas = [...document.querySelectorAll<HTMLAnchorElement>('[data-marca]')];
const pintar = () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  cabecera?.classList.toggle('is-clara', window.scrollY > 40);
  cabecera?.style.setProperty('--p', String(total > 0 ? window.scrollY / total : 0));
  const tops = marcas.map((marca) => document.getElementById(marca.hash.slice(1))?.getBoundingClientRect().top ?? 0);
  const indice = tops.findLastIndex((top) => top <= window.innerHeight * 0.4);
  marcas.forEach((marca, i) => marca.setAttribute('aria-current', String(i === indice)));
};
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pintar, onRefresh: pintar });
pintar();

menu?.addEventListener('click', (evento) => {
  if ((evento.target as Element).closest('a')) menu.open = false;
});
document.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Escape' || !menu?.open) return;
  menu.open = false;
  menu.querySelector('summary')?.focus();
});
