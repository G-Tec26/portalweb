/**
 * Datos principales del Portal Web CETPRO.
 * Puedes editar este archivo para personalizar el nombre de tu CETPRO,
 * el estado de las inscripciones, tus cursos y tus actividades institucionales.
 */

export const INITIAL_INSTITUTION = {
  nombre: 'CETPRO Innova Técnica',
  siglas: 'CETPRO',
  lema: 'Formación técnico-productiva con certificación oficial para impulsar tu futuro laboral y emprendedor.',
  resolucion: 'R.D. N.º 0412-MINEDU · Gestión Pública / Convenio',
  ciudad: 'Lima, Perú',
  direccion: 'Av. Los Próceres 1245, Sector Industrial',
  telefono: '(01) 482-3910',
  whatsapp: '+51 987 654 321',
  correo: 'admision@cetproinnovatecnica.edu.pe',
  horarioAtencion: 'Lunes a Viernes de 8:00 a. m. a 8:00 p. m. · Sábados de 8:30 a. m. a 1:00 p. m.',
};

export const INITIAL_ENROLLMENT_CONFIG = {
  activas: true,
  periodo: 'Periodo Académico 2026-II',
  fechaInicio: '16 de noviembre de 2026',
  fechaCierre: '18 de diciembre de 2026',
  inicioClases: '4 de enero de 2027',
  mensajeActivo:
    '¡Matrículas abiertas! Reserva tu vacante en línea en nuestros módulos ocupacionales y cursos cortos con certificación oficial.',
  mensajeCerrado:
    'El proceso de matrícula regular ha concluido por este periodo. Déjanos tus datos en la lista de espera para recibir aviso de la próxima convocatoria.',
  requisitos: [
    'Copia simple de DNI vigente (o Carné de Extranjería).',
    'Ser mayor de 14 años (menores acompañados por apoderado).',
    'Ficha de matrícula o constancia de pre-inscripción web.',
    '02 fotografías tamaño carné con fondo blanco (al confirmar presencialmente).',
  ],
  pasos: [
    {
      numero: '01',
      titulo: 'Elige tu curso o módulo',
      descripcion: 'Revisa los horarios, turnos y cupos disponibles en nuestro catálogo.',
    },
    {
      numero: '02',
      titulo: 'Registra tu pre-inscripción',
      descripcion: 'Completa el formulario en línea y obtén tu código de reserva al instante.',
    },
    {
      numero: '03',
      titulo: 'Confirma tu vacante',
      descripcion: 'Presenta tu código y DNI en secretaría académica dentro de 48 horas.',
    },
  ],
};

export const COURSE_CATEGORIES = [
  'Todos',
  'Tecnología',
  'Diseño',
  'Gastronomía',
  'Textil',
  'Electricidad',
  'Gestión',
];

export const INITIAL_COURSES = [
  {
    id: 'cur-soporte-ti',
    titulo: 'Soporte Técnico y Redes de Computadoras',
    categoria: 'Tecnología',
    nivel: 'Auxiliar Técnico',
    duracion: '300 horas · 4 meses',
    turno: 'Mañana y Noche',
    modalidad: 'Presencial',
    estadoInscripcion: 'abierta', // 'abierta' | 'ultimos_cupos' | 'proximamente' | 'cerrada'
    cuposTotales: 28,
    cuposOcupados: 19,
    docente: 'Lic. Carlos Mendoza Ríos',
    certificacion: 'Certificado Modular con valor oficial MINEDU',
    imagen: '/images/curso-tecnologia.jpg',
    resumen:
      'Aprende diagnóstico, ensamblaje, mantenimiento preventivo de equipos, instalación de sistemas operativos y cableado estructurado de redes LAN.',
    temario: [
      'Arquitectura y ensamblaje de equipos de cómputo',
      'Instalación y configuración de sistemas Windows y Linux',
      'Mantenimiento preventivo, correctivo y seguridad básica',
      'Implementación de redes locales (LAN) y Wi-Fi empresarial',
    ],
    horarios: ['Lunes, Miércoles y Viernes · 8:00 a. m. – 12:00 m.', 'Lunes a Viernes · 6:30 p. m. – 9:30 p. m.'],
  },
  {
    id: 'cur-diseno-grafico',
    titulo: 'Diseño Gráfico Digital y Branding',
    categoria: 'Diseño',
    nivel: 'Auxiliar Técnico',
    duracion: '260 horas · 3.5 meses',
    turno: 'Tarde y Noche',
    modalidad: 'Semipresencial',
    estadoInscripcion: 'ultimos_cupos',
    cuposTotales: 24,
    cuposOcupados: 21,
    docente: 'Mg. Valeria Paredes Soto',
    certificacion: 'Certificado Modular + Portafolio Comercial',
    imagen: '/images/curso-tecnologia.jpg',
    resumen:
      'Domina identidad visual, ilustración vectorial, retoque fotográfico y piezas publicitarias para redes sociales e imprenta.',
    temario: [
      'Fundamentos del diseño, color y tipografía aplicada',
      'Ilustración vectorial y creación de logotipos profesionales',
      'Edición fotográfica y fotomontaje publicitario',
      'Diseño de piezas digitales y preparación de artes finales',
    ],
    horarios: ['Martes y Jueves · 2:30 p. m. – 6:30 p. m.', 'Lunes, Miércoles y Viernes · 6:30 p. m. – 9:30 p. m.'],
  },
  {
    id: 'cur-pasteleria',
    titulo: 'Panadería, Pastelería y Emprendimiento',
    categoria: 'Gastronomía',
    nivel: 'Auxiliar Técnico',
    duracion: '280 horas · 4 meses',
    turno: 'Mañana y Tarde',
    modalidad: 'Presencial',
    estadoInscripcion: 'abierta',
    cuposTotales: 22,
    cuposOcupados: 13,
    docente: 'Chef Rosa Elena Quispe',
    certificacion: 'Certificado Modular con prácticas en taller',
    imagen: '/images/curso-gastronomia.jpg',
    resumen:
      'Elabora panes artesanales, tortas comerciales, postres de vitrina y aprende costeo real para lanzar tu propio negocio gastronómico.',
    temario: [
      'Buenas prácticas de manufactura e higiene alimentaria',
      'Masas fermentadas, panadería comercial y artesanal',
      'Pastelería fina, rellenos, coberturas y decoración',
      'Costos, recetas estándar y presentación para ventas',
    ],
    horarios: ['Lunes, Miércoles y Viernes · 8:30 a. m. – 12:30 p. m.', 'Martes y Jueves · 2:00 p. m. – 6:30 p. m.'],
  },
  {
    id: 'cur-confeccion',
    titulo: 'Patronaje y Confección Textil Industrial',
    categoria: 'Textil',
    nivel: 'Técnico',
    duracion: '320 horas · 4 meses',
    turno: 'Mañana',
    modalidad: 'Presencial',
    estadoInscripcion: 'abierta',
    cuposTotales: 20,
    cuposOcupados: 12,
    docente: 'Prof. Marisol Huamán Díaz',
    certificacion: 'Certificado Modular MINEDU',
    imagen: '/images/hero-cetpro.jpg',
    resumen:
      'Manejo de máquinas industriales (recta, remalladora, recubridora), trazado de moldes por tallas y control de calidad de prendas.',
    temario: [
      'Operatividad y mantenimiento básico de máquinas industriales',
      'Patronaje y escalado de prendas deportivas y casuales',
      'Tendidos, corte industrial y ensamblaje en serie',
      'Acabados, control de calidad y ficha técnica de producción',
    ],
    horarios: ['Lunes a Viernes · 8:00 a. m. – 12:00 m.'],
  },
  {
    id: 'cur-electricidad',
    titulo: 'Instalaciones Eléctricas Domiciliarias y Solares',
    categoria: 'Electricidad',
    nivel: 'Auxiliar Técnico',
    duracion: '240 horas · 3 meses',
    turno: 'Noche',
    modalidad: 'Presencial',
    estadoInscripcion: 'ultimos_cupos',
    cuposTotales: 24,
    cuposOcupados: 22,
    docente: 'Ing. Jorge Luis Salazar',
    certificacion: 'Certificado Modular + Seguridad Eléctrica',
    imagen: '/images/hero-cetpro.jpg',
    resumen:
      'Lectura de planos eléctricos, tableros de distribución, puesta a tierra, normativa vigente e introducción a sistemas fotovoltaicos.',
    temario: [
      'Fundamentos de electricidad y uso de instrumentos de medición',
      'Circuitos de alumbrado, tomacorrientes y tableros térmicos',
      'Sistemas de puesta a tierra y prevención de riesgos eléctricos',
      'Dimensionamiento básico de paneles solares domiciliarios',
    ],
    horarios: ['Lunes, Miércoles y Viernes · 6:00 p. m. – 9:30 p. m.'],
  },
  {
    id: 'cur-ofimatica',
    titulo: 'Ofimática Empresarial y Excel Aplicado',
    categoria: 'Gestión',
    nivel: 'Curso Corto',
    duracion: '120 horas · 2 meses',
    turno: 'Tarde y Noche',
    modalidad: 'Semipresencial',
    estadoInscripcion: 'proximamente',
    cuposTotales: 30,
    cuposOcupados: 0,
    docente: 'Lic. Patricia Campos Vela',
    certificacion: 'Certificado de Capacitación Técnica',
    imagen: '/images/curso-tecnologia.jpg',
    resumen:
      'Domina herramientas de oficina, reportes automatizados en Excel, tablas dinámicas, presupuestos y documentación administrativa.',
    temario: [
      'Redacción corporativa y documentos profesionales',
      'Excel intermedio: funciones lógicas, búsqueda y validación',
      'Tablas dinámicas, gráficos y tableros de control',
      'Herramientas colaborativas en la nube para oficinas',
    ],
    horarios: ['Próxima apertura: Febrero 2027 · Turnos Tarde y Noche'],
  },
];

export const ACTIVITY_CATEGORIES = [
  'Todas',
  'Ferias',
  'Talleres',
  'Proyección Social',
  'Certificación',
];

export const INITIAL_ACTIVITIES = [
  {
    id: 'act-feria-emprende',
    titulo: 'X Feria Técnico-Productiva "Emprende CETPRO 2026"',
    categoria: 'Ferias',
    estado: 'proxima', // 'proxima' | 'en_curso' | 'realizada'
    fecha: '05 Dic 2026',
    hora: '9:00 a. m. – 4:00 p. m.',
    lugar: 'Patio Central del CETPRO',
    publico: 'Ingreso libre · Estudiantes, familias y empresas aliadas',
    destacada: true,
    imagen: '/images/actividad-feria.jpg',
    resumen:
      'Exhibición y venta de productos elaborados por los estudiantes de Gastronomía, Confección Textil, Diseño Gráfico y Soporte Técnico, con rueda de emprendedores.',
    detalles: [
      'Más de 25 stands demostrativos de todos los módulos ocupacionales.',
      'Demostraciones en vivo de decoración de tortas, estampado textil y diagnóstico de PC.',
      'Premiación a los 3 mejores proyectos productivos innovadores del semestre.',
      'Módulo informativo de orientación vocacional e inscripciones 2026-II.',
    ],
  },
  {
    id: 'act-taller-solar',
    titulo: 'Taller Abierto: Mantenimiento de Equipos y Energía Limpia',
    categoria: 'Talleres',
    estado: 'proxima',
    fecha: '11 Dic 2026',
    hora: '3:00 p. m. – 6:00 p. m.',
    lugar: 'Laboratorio de Electricidad y TI (Pabellón B)',
    publico: 'Jóvenes y adultos interesados en carreras técnicas',
    destacada: false,
    imagen: '/images/curso-tecnologia.jpg',
    resumen:
      'Sesión demostrativa gratuita para conocer nuestros talleres equipados, practicar mediciones reales y conversar con los docentes.',
    detalles: [
      'Recorrido guiado por los laboratorios de cómputo y electricidad.',
      'Práctica introductoria supervisada sin necesidad de experiencia previa.',
      'Entrega de constancia digital de participación.',
    ],
  },
  {
    id: 'act-campana-comunidad',
    titulo: 'Jornada de Proyección Social y Servicio Técnico Comunitario',
    categoria: 'Proyección Social',
    estado: 'en_curso',
    fecha: '27 – 29 Nov 2026',
    hora: '9:00 a. m. – 1:30 p. m.',
    lugar: 'Plaza Cívica del Distrito',
    publico: 'Vecinos y emprendedores de la comunidad',
    destacada: false,
    imagen: '/images/hero-cetpro.jpg',
    resumen:
      'Nuestros estudiantes realizan diagnóstico gratuito de computadoras, compostura básica de prendas y degustación saludable para vecinos.',
    detalles: [
      'Atención comunitaria organizada con supervisión docente.',
      'Espacio de vinculación entre el CETPRO y las familias del distrito.',
      'Recepción de consultas sobre becas y horarios flexibles.',
    ],
  },
  {
    id: 'act-ceremonia-titulacion',
    titulo: 'Ceremonia de Entrega de Certificados Modulares y Títulos',
    categoria: 'Certificación',
    estado: 'proxima',
    fecha: '19 Dic 2026',
    hora: '5:00 p. m. – 7:30 p. m.',
    lugar: 'Auditorio Institucional',
    publico: 'Egresados 2026-I y familiares',
    destacada: false,
    imagen: '/images/actividad-feria.jpg',
    resumen:
      'Reconocimiento oficial a más de 140 egresados que culminaron satisfactoriamente sus módulos técnico-productivos y experiencias formativas.',
    detalles: [
      'Entrega de certificados oficiales registrados ante la UGEL.',
      'Reconocimiento a los primeros puestos de cada especialidad.',
      'Feria breve de bolsa laboral con empresas locales aliadas.',
    ],
  },
  {
    id: 'act-festival-gastronomico',
    titulo: 'Festival Gastronómico de Panadería Regional y Repostería',
    categoria: 'Talleres',
    estado: 'realizada',
    fecha: '14 Nov 2026',
    hora: '10:00 a. m. – 3:00 p. m.',
    lugar: 'Taller de Gastronomía',
    publico: 'Comunidad educativa y emprendedores',
    destacada: false,
    imagen: '/images/curso-gastronomia.jpg',
    resumen:
      'Exitosa muestra culinaria donde los estudiantes presentaron recetas regionales con técnicas modernas de panificación y empaque comercial.',
    detalles: [
      'Participación de 45 estudiantes de los turnos mañana y tarde.',
      'Evaluación por jurado invitado de panaderías locales.',
      'Recetario digital compartido con toda la comunidad CETPRO.',
    ],
  },
];

export const ENROLLMENT_STATUS_META = {
  abierta: {
    label: 'Inscripciones abiertas',
    shortLabel: 'Abierta',
    tone: 'open',
    canEnroll: true,
  },
  ultimos_cupos: {
    label: 'Últimos cupos',
    shortLabel: 'Últimos cupos',
    tone: 'warning',
    canEnroll: true,
  },
  proximamente: {
    label: 'Próximamente',
    shortLabel: 'Próximamente',
    tone: 'upcoming',
    canEnroll: false,
  },
  cerrada: {
    label: 'Inscripciones cerradas',
    shortLabel: 'Cerrada',
    tone: 'closed',
    canEnroll: false,
  },
};

export const ACTIVITY_STATUS_META = {
  proxima: { label: 'Próxima', tone: 'upcoming' },
  en_curso: { label: 'En curso ahora', tone: 'live' },
  realizada: { label: 'Realizada', tone: 'done' },
};
