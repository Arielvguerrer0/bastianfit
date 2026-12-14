import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Paso de la portada a Servicios, ligado al scroll: la portada se apaga hacia el negro
// mientras la foto de Servicios aparece desde ese mismo negro y los servicios suben de a uno.
export function cargarTransicion() {
  const portada = document.querySelector<HTMLElement>('.portada');
  const seccion = document.querySelector<HTMLElement>('[data-servicios]');
  if (!portada || !seccion) return;
  const q = gsap.utils.selector(seccion);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to(portada.querySelector('.contenedor'), {
      opacity: 0,
      y: -80,
      ease: 'none',
      scrollTrigger: { trigger: portada, start: 'top top', end: 'bottom 35%', scrub: 0.4 },
    });
    gsap.to(portada.querySelector('.portada-foto'), {
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: portada, start: '30% top', end: 'bottom top', scrub: 0.4 },
    });

    gsap.from(q('[data-servicios-foto]'), {
      opacity: 0,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: seccion, start: 'top 95%', end: 'top 30%', scrub: 0.6 },
    });
    gsap.from(q('[data-servicios-titulo], [data-servicio]'), {
      opacity: 0,
      y: 40,
      stagger: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: seccion, start: 'top 75%', end: 'center 60%', scrub: 0.6 },
    });
  });
}
