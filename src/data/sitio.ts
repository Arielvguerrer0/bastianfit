// Este es el único archivo que hay que rellenar. Lo que falta se ve en la página como espacio reservado.

/** Dirección de un archivo de public/, con la subcarpeta donde se publique el sitio. */
export const ruta = (archivo: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${archivo}`;

/** `imagen` va en public/media. Vacía, se ve el espacio reservado. `foco` es la altura que se conserva al recortar. */
export type Foto = { etiqueta: string; imagen: string; alt: string; foco: string };
export type Servicio = { titulo: string; texto: string };
/** `frecuencia` va bajo el título; `nota` bajo el precio. Con `recomendado`, la tarjeta se destaca. */
export type Plan = {
  foto: Foto;
  titulo: string;
  frecuencia?: string;
  texto: string;
  incluye: string[];
  precio: string;
  nota?: string;
  boton: string;
  recomendado?: boolean;
};

const foto = (etiqueta: string): Foto => ({ etiqueta, imagen: '', alt: '', foco: '40%' });

export const sitio = {
  nombre: 'BastianFit',
  // Se borra cuando los textos sean definitivos: mientras esté en true, Google no indexa la página.
  borrador: true,
  titular: 'Tu mejor versión comienza hoy',
  lema: 'No importa dónde estés ni cuánto tiempo lleves sin entrenar. Lo importante es dar el primer paso.',
  portada: { etiqueta: 'Foto principal', imagen: 'media/portada.jpg', alt: 'Retrato de Bastian con polera negra sobre fondo oscuro', foco: '30%' },

  // Solo números, con código de país. Ejemplo: '56912345678'
  whatsapp: '56958419564',
  // Mensaje de los botones Contactar (cabecera, portada y sección Contacto).
  mensajeWhatsapp: 'Hola, me interesa un plan.',
  // Solo el usuario, sin @.
  instagram: 'b.reyesfit',

  bio: {
    foto: { etiqueta: 'Foto biografía', imagen: 'media/biografia.jpg', alt: 'Retrato de Bastian sonriendo, con polera negra sobre fondo oscuro', foco: '60%' },
    entrada: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    // Un párrafo por línea.
    parrafos: [
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    ],
  },

  serviciosFoto: { etiqueta: 'Foto servicios', imagen: 'media/servicios.jpg', alt: 'Retrato de Bastian sonriendo, con polera negra sobre fondo oscuro', foco: '60%' } as Foto,
  // Se muestran numerados junto a la foto; pueden ser los que se necesiten.
  servicios: [
    { titulo: 'Entrenamiento presencial', texto: 'Sesiones de 60 minutos en Smart Fit, tu gimnasio o el gym de tu edificio, enfocadas en técnica y progresión.' },
    { titulo: 'Planificación en TeamBuildr', texto: 'Tu rutina para los días que entrenas solo, con registros e historial en la app y ajustes cada mes.' },
    { titulo: 'Seguimiento y alimentación', texto: 'Evaluación inicial, revisión mensual de avances, orientación de alimentación y dudas por WhatsApp hasta las 21:00.' },
    { titulo: 'Plan online', texto: 'Planificación a distancia, revisión de tu técnica por video y seguimiento mensual por videollamada.' },
  ] as Servicio[],

  planesIntro: {
    etiqueta: 'Planes',
    titulo: 'Entrena conmigo a tu ritmo',
    prueba: 'Tu primera clase presencial es gratis',
    pruebaTexto: '60 minutos para conocernos. Después decides.',
    lugar: 'Entrenamos donde te acomode: Smart Fit, tu gimnasio o el gym de tu edificio.',
  },

  // Planes presenciales, en el orden en que se muestran.
  planes: [
    {
      foto: { etiqueta: 'Foto plan básico', imagen: 'media/plan-basico.jpg', alt: 'Bastian observa a un alumno entrenar en el SkiErg', foco: '55%' },
      titulo: 'Plan Básico',
      frecuencia: '1 sesión por semana',
      texto: 'Ideal si ya entrenas y solo quieres pulir tu técnica con una planificación profesional.',
      incluye: [
        'Clase de prueba gratuita de 60 min',
        '1 sesión semanal de 60 min (4 al mes), enfocada en técnica y progresión',
        'Evaluación inicial: objetivos, historial y molestias',
        'Planificación para tus días extra en la app TeamBuildr',
        'Ajuste mensual de tu rutina',
        'Orientación general de alimentación',
        'Dudas por WhatsApp hasta las 21:00',
      ],
      precio: '$100.000',
      nota: '$25.000 por sesión. Si es un gimnasio, su mensualidad va aparte.',
      boton: 'Quiero este plan',
    },
    {
      foto: { etiqueta: 'Foto plan intermedio', imagen: 'media/plan-intermedio.jpg', alt: 'Bastian corrige la postura de un alumno en la máquina de jalón', foco: '45%' },
      titulo: 'Plan Intermedio',
      frecuencia: '2 sesiones por semana',
      texto: 'Ideal si estás partiendo o quieres recomposición corporal. Dos sesiones a la semana son la base para aprender bien la técnica, avanzar con seguridad y ver cambios reales.',
      incluye: [
        'Clase de prueba gratuita de 60 min',
        '2 sesiones semanales de 60 min (8 al mes)',
        'Evaluación inicial: objetivos, historial, molestias y patrones de movimiento',
        'Planificación para tus días extra en la app TeamBuildr',
        'Registros, comentarios e historial en un solo lugar',
        'Ajuste mensual de tu rutina',
        'Revisión mensual de avances con fotos',
        'Orientación de alimentación',
        'Dudas por WhatsApp hasta las 21:00',
      ],
      precio: '$160.000',
      nota: '$20.000 por sesión. Si es un gimnasio, su mensualidad va aparte.',
      boton: 'Quiero empezar con este plan',
      recomendado: true,
    },
    {
      foto: { etiqueta: 'Foto plan premium', imagen: 'media/plan-premium.jpg', alt: 'Bastian supervisa a una alumna en la máquina de poleas', foco: '42%' },
      titulo: 'Plan Premium',
      frecuencia: '3 sesiones por semana',
      texto: 'Para quienes quieren el máximo acompañamiento y acelerar sus resultados con seguimiento casi diario.',
      incluye: ['Todo lo del Plan Intermedio', '3 sesiones semanales de 60 min (12 al mes)'],
      precio: '$216.000',
      nota: '$18.000 por sesión. Si es un gimnasio, su mensualidad va aparte.',
      boton: 'Quiero este plan',
    },
  ] as Plan[],

  planOnline: {
    pregunta: '¿No puedes entrenar presencial?',
    plan: {
      foto: { etiqueta: 'Foto plan online', imagen: 'media/plan-online.jpg', alt: 'Bastian sentado en una banca con dos mancuernas', foco: '22%' },
      titulo: 'Plan Online',
      texto: 'Para quienes ya entrenan y quieren un plan profesional a su ritmo, en el gimnasio o en su casa.',
      incluye: [
        'Anamnesis inicial: objetivos, historial médico y de entrenamiento',
        'Planificación completa en TeamBuildr, adaptada a donde entrenas',
        'Revisión de tu técnica por video, con comentarios en la app',
        'Ajuste mensual de tu rutina',
        'Revisión mensual de avances por videollamada',
        'Orientación de alimentación',
        'Dudas por WhatsApp hasta las 21:00',
      ],
      precio: '$60.000',
      boton: 'Quiero el plan online',
    } as Plan,
  },

  planesAyuda: {
    titulo: '¿No sabes cuál elegir?',
    texto: 'Escríbeme y te recomiendo el plan ideal para tu objetivo.',
    boton: 'Escríbeme por WhatsApp',
    mensaje: 'Hola, ¿me ayudas a elegir el plan ideal para mi objetivo?',
  },

  contacto: {
    foto: { etiqueta: 'Foto contacto', imagen: 'media/contacto.jpg', alt: 'Mancuernas cromadas ordenadas en un rack', foco: '55%' },
    texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },

  // Galería en carrusel: la foto del centro se destaca. Están en public/media.
  fotos: [
    { etiqueta: 'Galería 1', imagen: 'media/galeria-01.jpg', alt: 'Bastian observa a un alumno entrenar en el SkiErg', foco: '50%' },
    { etiqueta: 'Galería 2', imagen: 'media/galeria-02.jpg', alt: 'Bastian sonriendo frente a una pared de listones negros', foco: '30%' },
    { etiqueta: 'Galería 3', imagen: 'media/galeria-03.jpg', alt: 'Retrato de Bastian con polera negra sobre fondo oscuro', foco: '45%' },
    { etiqueta: 'Galería 4', imagen: 'media/galeria-04.jpg', alt: 'Retrato de Bastian sonriendo sobre fondo oscuro', foco: '55%' },
    { etiqueta: 'Galería 5', imagen: 'media/galeria-05.jpg', alt: 'Mancuernas cromadas ordenadas en un rack', foco: '50%' },
    { etiqueta: 'Galería 6', imagen: 'media/galeria-06.jpg', alt: 'Bastian sentado en una banca con dos mancuernas', foco: '30%' },
    { etiqueta: 'Galería 7', imagen: 'media/galeria-07.jpg', alt: 'Barra olímpica con discos sobre una plataforma de levantamiento', foco: '50%' },
    { etiqueta: 'Galería 8', imagen: 'media/galeria-08.jpg', alt: 'Bastian supervisa a una alumna en la máquina de poleas', foco: '40%' },
    { etiqueta: 'Galería 9', imagen: 'media/galeria-09.jpg', alt: 'Bastian corrige la postura de un alumno en la máquina de jalón', foco: '45%' },
  ] as Foto[],};

export const enlaceWhatsapp = (mensaje = sitio.mensajeWhatsapp) =>
  sitio.whatsapp ? `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}` : '';
export const enlaceInstagram = sitio.instagram ? `https://www.instagram.com/${sitio.instagram}` : '';

export const secciones = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'servicios', etiqueta: 'Servicios' },
  { id: 'planes', etiqueta: 'Planes' },
  { id: 'biografia', etiqueta: 'Biografía' },
  { id: 'fotos', etiqueta: 'Fotos' },
  { id: 'contacto', etiqueta: 'Contacto' },
];
