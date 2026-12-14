// Foco en los planes: una tarjeta a la vez queda "activa" (foto a color con zoom lento, tarjeta levemente elevada)
// y las demás de su grupo se atenúan.
// - Computador con mouse (3 columnas): la activa es la que está bajo el mouse o el foco del teclado; si no hay ninguna, la recomendada.
// - Celular o tablet: la activa es la que cruza el centro de la pantalla al hacer scroll.
export function cargarFocoPlanes() {
  const seccion = document.querySelector<HTMLElement>('[data-planes]');
  if (!seccion) return;
  const grupos = [...seccion.querySelectorAll<HTMLElement>('[data-planes-grupo]')];
  const tarjetas = [...seccion.querySelectorAll<HTMLElement>('[data-plan]')];
  const conMouse = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');

  const activar = (grupo: HTMLElement, tarjeta: HTMLElement | null) => {
    grupo.querySelectorAll<HTMLElement>('[data-plan]').forEach((t) => t.classList.toggle('is-activa', t === tarjeta));
    grupo.classList.toggle('con-foco', Boolean(tarjeta));
  };
  const porDefecto = (grupo: HTMLElement) =>
    grupo.querySelector<HTMLElement>('[data-recomendado]') ?? grupo.querySelector<HTMLElement>('[data-plan]');

  // Modo computador: mouse y teclado.
  const alEntrar = (evento: Event) => {
    if (!conMouse.matches) return;
    const tarjeta = (evento.target as Element).closest<HTMLElement>('[data-plan]');
    const grupo = tarjeta?.closest<HTMLElement>('[data-planes-grupo]');
    if (tarjeta && grupo) activar(grupo, tarjeta);
  };
  const alSalir = (evento: Event) => {
    if (!conMouse.matches) return;
    const grupo = evento.currentTarget as HTMLElement;
    if (!grupo.contains(document.activeElement)) activar(grupo, porDefecto(grupo));
  };
  grupos.forEach((grupo) => {
    grupo.addEventListener('pointerover', alEntrar);
    grupo.addEventListener('focusin', alEntrar);
    grupo.addEventListener('pointerleave', alSalir);
    grupo.addEventListener('focusout', alSalir);
  });

  // Modo celular: la tarjeta que cruza una franja delgada en el centro de la pantalla.
  const centro = new IntersectionObserver(
    (entradas) => {
      if (conMouse.matches) return;
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        const tarjeta = entrada.target as HTMLElement;
        const grupo = tarjeta.closest<HTMLElement>('[data-planes-grupo]');
        if (grupo) activar(grupo, tarjeta);
      }
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );

  const aplicarModo = () => {
    if (conMouse.matches) {
      centro.disconnect();
      grupos.forEach((grupo) => activar(grupo, porDefecto(grupo)));
    } else {
      grupos.forEach((grupo) => activar(grupo, null));
      tarjetas.forEach((t) => centro.observe(t));
    }
  };
  conMouse.addEventListener('change', aplicarModo);
  aplicarModo();
}
