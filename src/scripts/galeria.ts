// Carrusel infinito de fotos. La pista tiene tres copias de las fotos y parte en la copia del medio.
// La foto que queda al centro se marca como activa (se agranda y toma color). Cuando el scroll se
// detiene en la primera o la tercera copia, la pista salta sin animación a la misma foto de la copia
// central, así nunca se llega a un final.
export function cargarGaleria() {
  const pista = document.querySelector<HTMLElement>('[data-galeria-pista]');
  if (!pista) return;

  const fotos = [...pista.querySelectorAll<HTMLElement>('[data-galeria-foto]')];
  const n = fotos.length / 3;
  if (!Number.isInteger(n) || n === 0) return;
  const calma = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activa = fotos.findIndex((f) => f.classList.contains('is-activa'));

  const marcar = (indice: number) => {
    if (indice === activa) return;
    fotos[activa]?.classList.remove('is-activa');
    fotos[indice].classList.add('is-activa');
    activa = indice;
  };

  const izquierdaDe = (i: number) => fotos[i].offsetLeft - (pista.clientWidth - fotos[i].offsetWidth) / 2;

  // La foto cuyo centro está más cerca del centro de la pista.
  const masCentrada = () => {
    const centro = pista.scrollLeft + pista.clientWidth / 2;
    let mejor = 0;
    let distancia = Infinity;
    fotos.forEach((foto, i) => {
      const d = Math.abs(foto.offsetLeft + foto.offsetWidth / 2 - centro);
      if (d < distancia) [mejor, distancia] = [i, d];
    });
    return mejor;
  };

  // Salto invisible: misma foto, copia central. Se apagan las transiciones un instante para que no se note.
  const recentrar = () => {
    const i = masCentrada();
    if (i >= n && i < 2 * n) return;
    const destino = n + (i % n);
    pista.classList.add('sin-transicion');
    pista.scrollLeft += fotos[destino].offsetLeft - fotos[i].offsetLeft;
    marcar(destino);
    requestAnimationFrame(() => requestAnimationFrame(() => pista.classList.remove('sin-transicion')));
  };

  const ir = (indice: number) => {
    pista.scrollTo({ left: izquierdaDe(indice), behavior: calma.matches ? 'auto' : 'smooth' });
  };

  let pendiente = false;
  let quieto: number | undefined;
  pista.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(quieto);
      quieto = window.setTimeout(recentrar, 150);
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        marcar(masCentrada());
      });
    },
    { passive: true },
  );

  // Tocar una foto lateral la trae al centro.
  fotos.forEach((foto, i) => foto.addEventListener('click', () => i !== activa && ir(i)));

  pista.addEventListener('keydown', (evento) => {
    if (evento.key === 'ArrowRight') ir(activa + 1);
    else if (evento.key === 'ArrowLeft') ir(activa - 1);
    else return;
    evento.preventDefault();
  });

  // Posición inicial: primera foto de la copia central, sin animación.
  const inicio = () => {
    pista.classList.add('sin-transicion');
    pista.scrollLeft = izquierdaDe(n);
    marcar(n);
    requestAnimationFrame(() => requestAnimationFrame(() => pista.classList.remove('sin-transicion')));
  };
  inicio();
  window.addEventListener('resize', () => {
    pista.scrollLeft = izquierdaDe(activa);
  });
}
