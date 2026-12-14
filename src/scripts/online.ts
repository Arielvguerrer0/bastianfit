import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Plan online, ligado al scroll:
// - "ONLINE" se rellena de blanco de izquierda a derecha.
// - La foto aparece desde el negro.
// - La línea de la ruta baja y cada paso se enciende cuando la línea lo alcanza.
export function cargarOnline() {
  const seccion = document.querySelector<HTMLElement>('[data-online]');
  if (!seccion) return;
  gsap.registerPlugin(ScrollTrigger);
  const q = gsap.utils.selector(seccion);
  const palabra = q('[data-online-palabra]')[0] as HTMLElement | undefined;
  const ruta = q('[data-online-ruta]')[0] as HTMLElement | undefined;
  const pasos = q('[data-online-paso]') as HTMLElement[];

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    if (palabra) {
      gsap.fromTo(
        palabra,
        { '--relleno': '0%' },
        { '--relleno': '100%', ease: 'none', scrollTrigger: { trigger: palabra, start: 'top 85%', end: 'bottom 35%', scrub: 0.6 } },
      );
    }

    gsap.from(q('[data-online-foto]'), {
      opacity: 0,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: { trigger: seccion, start: 'top 70%', end: 'top 10%', scrub: 0.6 },
    });

    if (ruta) {
      gsap.fromTo(
        ruta,
        { '--avance': 0 },
        {
          '--avance': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: ruta,
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: 0.6,
            onUpdate: (st) => {
              pasos.forEach((paso, i) => paso.classList.toggle('is-hecho', st.progress >= i / pasos.length));
            },
          },
        },
      );
    }

    return () => pasos.forEach((paso) => paso.classList.add('is-hecho'));
  });

  // Con movimiento reducido, todo queda encendido desde el inicio.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pasos.forEach((paso) => paso.classList.add('is-hecho'));
  }
}
