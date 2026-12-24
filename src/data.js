// ============================================================
// EDITA SOLO ESTE ARCHIVO para personalizar tu portafolio.
// Todo lo que se muestra en la web sale de aquí.
// ============================================================

export const perfil = {
  nombre: 'Lionel Huamani Levano',
  rol: 'Desarrollador Full Stack',
  // Frase corta que aparece bajo tu nombre en la portada
  presentacion:
    'Construyo aplicaciones web funcionales, rápidas y con buena experiencia de usuario.',
  // Ruta o URL de tu foto (puedes poner una imagen en /public/foto.jpg y usar '/foto.jpg')
  foto: '/foto.jpg',
  ubicacion: 'Perú',
  cvUrl: '#', // Enlace a tu CV en PDF (Google Drive, etc.)
}

export const redes = [
  { nombre: 'GitHub',   url: 'https://github.com/lionelhuamanilevano' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/lionel-henrry-huamani-levano-00a6ba357' },
  { nombre: 'X',        url: 'https://x.com/henrry_lhl' },
  { nombre: 'Email',    url: 'mailto:lionelhenrryhuamanilevano@gmail.com' },
]

export const sobreMi = [
  'Soy desarrollador de software interesado en la tecnología y en la creación de soluciones digitales. Disfruto desarrollar aplicaciones, resolver problemas y transformar ideas en proyectos funcionales.',
  'Durante mi formación he participado en proyectos de desarrollo frontend y backend, trabajando con tecnologías como Angular, Java, Spring Boot y bases de datos SQL.',
  'Estudio Análisis de Sistemas en el Instituto de Educación Superior Tecnológico Privado Valle Grande.',
  'También he trabajado con arquitecturas de microservicios, desarrollo de APIs REST, pruebas unitarias y procesos de integración continua (CI/CD).',
  'Me considero una persona comprometida, curiosa y en constante aprendizaje, con interés en seguir creciendo profesionalmente y afrontar nuevos desafíos tecnológicos.',
]

export const sobreMiDestacados = [
  { icono: '</>',  titulo: 'Desarrollo',    subtitulo: 'Frontend y Backend' },
  { icono: '≡',   titulo: 'Arquitectura',  subtitulo: 'APIs y microservicios' },
  { icono: '↗',   titulo: 'Aprendizaje',   subtitulo: 'Mejora continua' },
]

export const habilidades = [
  {
    categoria: 'Front-end',
    icono: '🖥️',
    descripcion: 'Construcción de interfaces modernas, responsivas y con buena experiencia de usuario.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Flutter', 'Tailwind CSS'],
  },
  {
    categoria: 'Back-end',
    icono: '⚙️',
    descripcion: 'Desarrollo de servicios y APIs robustas, con arquitecturas limpias y escalables.',
    items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'REST API', 'Microservicios', 'Python'],
  },
  {
    categoria: 'Base de datos',
    icono: '🗄️',
    descripcion: 'Diseño de esquemas relacionales y no relacionales, consultas optimizadas y persistencia de datos.',
    items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle Database', 'MongoDB'],
  },
  {
    categoria: 'Testing y DevOps',
    icono: '🧪',
    descripcion: 'Pruebas unitarias, cobertura de código e integración continua para entregas confiables.',
    items: ['JUnit', 'Mockito', 'JaCoCo', 'Docker', 'GitLab CI/CD'],
  },
  {
    categoria: 'Automatización',
    icono: '🤖',
    descripcion: 'Automatización de flujos con Google Workspace para eliminar tareas repetitivas.',
    items: ['Google Apps Script', 'Google Sheets', 'Google Forms', 'Google Drive', 'Gmail API'],
  },
  {
    categoria: 'Seguridad y blockchain',
    icono: '🔐',
    descripcion: 'Buenas prácticas de seguridad, autenticación y desarrollo sobre redes descentralizadas.',
    items: ['JWT', 'Seguridad informática', 'Ethereum', 'Solidity', 'Smart contracts'],
  },
  {
    categoria: 'Herramientas',
    icono: '🛠️',
    descripcion: 'Control de versiones, documentación de APIs y análisis de calidad de código.',
    items: ['Git', 'GitHub', 'GitLab', 'Postman', 'Swagger', 'SonarQube'],
  },
]

// ============================================================
// PROYECTOS POR AÑO Y SEMESTRE DE LA FORMACIÓN
//
// Cada proyecto tiene:
// - id        → identificador interno (único), no lo repitas
// - resumen   → texto CORTO que se muestra en la tarjeta del listado
// - detalles  → párrafos con más contenido para la página de detalle
// - logros    → lista con viñetas para la página de detalle
// - url       → sitio web publicado que verá el reclutador ('#' lo oculta)
// - repoUrl   → repositorio de GitHub ('' lo oculta)
// - imagen    → captura guardada en /public (ej: '/ferreteria.png')
// ============================================================
export const mallaProyectos = [
  {
    anio: 'Primer año',
    periodos: [
      {
        periodo: 'Semestre I',
        proyectos: [
          {
            id: 'apps-script',
            titulo: 'Automatización del procedimiento de liquidación',
            resumen: 'Flujo con Google Workspace para registrar solicitudes, generar el documento de liquidación y enviarlo por correo.',
            descripcion:
              'Proyecto académico en equipo para automatizar el procedimiento de liquidación. El flujo recibe la solicitud mediante Google Forms, registra la información en Google Sheets, la traslada a una plantilla y utiliza Google Apps Script para apoyar la generación y gestión del documento. Las copias se almacenan en Google Drive y el PDF se envía por Gmail a quien lo solicita.',
            detalles: [
              'El proceso documentado comienza cuando el usuario solicita el formato. Google Forms recopila los datos y Google Sheets guarda las respuestas y contiene la plantilla usada para trasladarlos, similar a una boleta.',
              'Google Apps Script automatiza tareas repetitivas relacionadas con el procesamiento de datos y la actualización de la hoja. Google Drive conserva copias de las plantillas y registros de los envíos; Gmail se usa para remitir los PDF adjuntos a los solicitantes.',
              'El equipo representó el recorrido de la solicitud con un diagrama de flujo y pseudocódigo, desde el registro inicial hasta la aprobación del formato.',
            ],
            logros: [
              'Integración de Forms, Sheets, Apps Script, Drive y Gmail en un flujo de liquidación.',
              'Documentación del proceso desde la solicitud hasta la aprobación y el envío del PDF.',
              'Propuesta orientada a reducir tareas administrativas repetitivas y errores de procesamiento.',
            ],
            imagen: '/apps-script.png',
            url: '#',
            repoUrl: '',
            tags: ['Google Apps Script', 'JavaScript', 'Google Workspace'],
          },
        ],
      },
      {
        periodo: 'Semestre II',
        proyectos: [
          {
            id: 'sitio-ods',
            titulo: 'Landing page ODS: Fin de la Pobreza',
            resumen: 'Presentación general de las 17 ODS con enfoque principal en la ODS 1: Fin de la Pobreza.',
            descripcion:
              'Desarrollo grupal de una landing page sobre los Objetivos de Desarrollo Sostenible. El sitio presenta las 17 ODS como contexto, mientras que el contenido y el enfoque principal del equipo se centran en la ODS 1: Fin de la Pobreza, con información y estadísticas relacionadas con ese objetivo.',
            detalles: [
              'El diseño de la página se prototipó en Figma y luego se implementó con HTML y CSS. La guía también documenta mejoras de las imágenes utilizadas en la landing page.',
              'El trabajo incluyó el despliegue de la página web para que pudiera visualizarse en línea.',
            ],
            logros: [
              'Presentación de las 17 ODS y desarrollo del tema principal alrededor de la ODS 1: Fin de la Pobreza.',
              'Inclusión de información y estadísticas relacionadas con la pobreza.',
              'Creación del prototipo en Figma y publicación de la landing page.',
            ],
            imagen: '/sitio-ods.png',
            url: '#',
            repoUrl: '',
            tags: ['HTML', 'CSS', 'ODS', 'Figma'],
          },
        ],
      },
    ],
  },
  {
    anio: 'Segundo año',
    periodos: [
      {
        periodo: 'Semestre III',
        proyectos: [
          {
            id: 'ferreteria-1',
            titulo: 'Primer avance del sistema de ferretería',
            resumen: 'Prototipo inicial en Figma y primeros avances de frontend y backend para el proyecto de ferretería.',
            descripcion:
              'Primera etapa del proyecto de gestión para una ferretería. El trabajo se enfocó en definir la propuesta visual mediante un prototipo en Figma y avanzar la estructura inicial del frontend y el backend.',
            detalles: [
              'El prototipo sirvió para plantear la interfaz y la organización inicial del sistema antes de continuar su desarrollo.',
              'En esta etapa se avanzaron componentes iniciales del frontend y del backend; las funciones y reportes posteriores corresponden a las etapas siguientes del proyecto.',
            ],
            logros: [
              'Diseño del prototipo inicial de la solución en Figma.',
              'Primer avance de frontend y backend del sistema.',
            ],
            imagen: '/ferreteria1.png',
            url: '#',
            repoUrl: '',
            tags: ['Figma', 'Frontend', 'Backend'],
          },
        ],
      },
      {
        periodo: 'Semestre IV',
        proyectos: [
          {
            id: 'ferreteria-2',
            titulo: 'Base de datos y reportes para ferretería',
            resumen: 'Base de datos Oracle Autonomous y reportes de productos y compras con JasperReports.',
            descripcion:
              'Implementación de la base de datos en Oracle Autonomous para el sistema de ferretería, con Producto como tabla maestra y Compra como tabla transaccional. Se trabajó en reportes JasperReports y en su generación desde el backend con Spring Boot.',
            detalles: [
              'Se administraron tablas y vistas para conectar los datos con JasperReports. La documentación muestra reportes para productos y compras.',
              'El backend expone la generación de reportes y se documenta su consulta y verificación mediante API y Postman.',
            ],
            logros: [
              'Configuración y uso de Oracle Autonomous para los datos de ferretería.',
              'Creación de reportes de tablas maestras y transaccionales con JasperReports.',
              'Integración de reportes en el backend desarrollado con Spring Boot.',
            ],
            imagen: '/ferreteria.png',
            url: '#',
            repoUrl: '',
            tags: ['Oracle Autonomous', 'JasperReports', 'Spring Boot'],
          },
          {
            id: 'automatizacion-4',
            titulo: 'Sistema de declaraciones juradas y solicitudes',
            resumen: 'Panel administrativo para gestionar usuarios, declaraciones juradas, solicitudes y reportes de actividad.',
            descripcion:
              'Segunda etapa del proyecto de automatización, enfocada en la gestión de declaraciones juradas. El frontend se desarrolló con React y el backend con Python, conectado a una base de datos Oracle. El backend se desplegó en Render. El panel administrativo reúne el estado de declaraciones y solicitudes, permite revisar registros y organiza la atención de cambios solicitados por los usuarios.',
            detalles: [
              'El administrador puede gestionar usuarios, revisar declaraciones y solicitudes, aprobarlas o rechazarlas y consultar notificaciones.',
              'El usuario puede solicitar cambios en sus datos; el administrador evalúa cada solicitud. También se plantean reportes de usuarios y de actividad semanal.',
            ],
            logros: [
              'Organización de declaraciones y solicitudes en un flujo de revisión administrativa.',
              'Gestión de solicitudes de cambios de datos con aprobación o rechazo.',
              'Incorporación de vistas de resumen, notificaciones y reportes de actividad.',
            ],
            imagen: '/automatizacion.png',
            url: '#',
            repoUrl: '',
            tags: ['React', 'Python', 'Oracle', 'Render'],
          },
          {
            id: 'flutter-app',
            titulo: 'Sistema web y móvil de maestros y transacciones',
            resumen: 'Control de acceso y gestión de maestros, clientes, productos, compras y ventas desde web y móvil.',
            descripcion:
              'Sistema web y móvil para administrar registros maestros y operaciones transaccionales. Incluye control de acceso y un CRUD de maestros en la aplicación móvil, junto con módulos para gestionar clientes, productos, compras y ventas.',
            detalles: [
              'La aplicación web incluye inicio de sesión y navegación por módulos, con operaciones CRUD, filtros, validaciones y generación de PDF en las pantallas documentadas.',
              'La aplicación móvil permite trabajar con registros maestros y transaccionales. La documentación también explica roles y permisos, y la persistencia de datos en Oracle.',
            ],
            logros: [
              'Desarrollo de una experiencia web y móvil para administrar datos del sistema.',
              'Implementación de control de acceso, CRUD, filtros y validaciones.',
              'Conexión de los módulos con datos almacenados en Oracle.',
            ],
            imagen: '/flutter-app.png',
            url: '#',
            repoUrl: '',
            tags: ['Flutter', 'Web', 'CRUD', 'Oracle'],
          },
        ],
      },
    ],
  },
  {
    anio: 'Tercer año',
    periodos: [
      {
        periodo: 'Semestre V',
        proyectos: [
          {
            id: 'prs-5',
            titulo: 'PRS — sistema de gestión por microservicios',
            resumen: 'Desarrollo del sistema PRS organizado en microservicios como un producto mínimo viable.',
            descripcion:
              'Proyecto de gestión PRS desarrollado mediante una arquitectura de microservicios. El trabajo se organizó por etapas para construir y validar un producto mínimo viable con los componentes esenciales del sistema.',
            detalles: [
              'La solución cuenta con servicios separados para maestros y operaciones transaccionales, sobre los que se agregaron avances en semestres posteriores.',
            ],
            logros: [
              'Construcción progresiva de un MVP organizado en microservicios.',
              'Base del sistema ampliada posteriormente con nuevas funciones e integración.',
            ],
            imagen: '/prs1.png',
            url: '#',
            repoUrl: '',
            tags: ['PRS', 'Microservicios', 'Calidad de software'],
          },
          {
            id: 'apis-ai',
            titulo: 'Herramienta de IA para videos e imágenes',
            resumen: 'Herramienta breve con dos funciones: traducir o transcribir un video de Instagram desde su URL y generar imágenes.',
            descripcion:
              'Herramienta desarrollada rápidamente como parte del trabajo con APIs en quinto semestre. Incluye dos funciones: recibe la URL de un video de Instagram para traducir su contenido o mostrar por escrito lo que se dice, y permite generar imágenes.',
            detalles: [
              'El procesamiento del video comienza con la URL proporcionada por el usuario y devuelve una traducción o una transcripción textual del contenido hablado.',
              'La segunda función genera imágenes a partir de una descripción ingresada en la herramienta.',
            ],
            logros: [
              'Integración de una función para traducir o transcribir videos de Instagram mediante URL.',
              'Implementación de generación de imágenes como segunda función de la herramienta.',
            ],
            imagen: '/apis-ai.png',
            url: '#',
            repoUrl: '',
            tags: ['Angular 17', 'Spring Boot', 'APIs de IA', 'Generación de imágenes'],
          },
        ],
      },
      {
        periodo: 'Semestre VI',
        proyectos: [
          {
            id: 'prs-6',
            titulo: 'PRS — transacciones, notificaciones y seguridad',
            resumen: 'Mejoras en transacciones distribuidas, notificaciones, reportes y control de acceso de los microservicios.',
            descripcion:
              'Continuación del PRS mediante la integración y mejora de funcionalidades entre microservicios. El avance incluyó transacciones distribuidas, notificaciones y reportes, además de trabajo de autenticación y autorización para proteger el frontend y los servicios de Caritas.',
            detalles: [
              'Se revisaron funcionalidades asignadas y deuda técnica, se integraron los cambios con los microservicios involucrados y se verificó su funcionamiento en un servidor VPS bajo límites de recursos definidos.',
              'Para el control de acceso se integraron Keycloak, JWT y OAuth, con roles y permisos para distinguir el acceso autorizado a los recursos protegidos.',
              'También se revisaron métricas e indicadores de calidad y estándares de los microservicios.',
            ],
            logros: [
              'Implementación e integración de transacciones distribuidas, notificaciones y reportes.',
              'Configuración de autenticación, autorización, roles y permisos con Keycloak, JWT y OAuth.',
              'Verificación del funcionamiento de los cambios en el entorno desplegado.',
            ],
            imagen: '/prs.png',
            url: '#',
            repoUrl: '',
            tags: ['Microservicios', 'Keycloak', 'JWT', 'OAuth'],
          },
          {
            id: 'seguridad',
            titulo: 'Pruebas funcionales y análisis de seguridad web',
            resumen: 'Mini aplicación CRUD de productos revisada con pruebas Selenium y análisis básico con OWASP ZAP.',
            descripcion:
              'Mini proyecto web de gestión de productos creado para practicar pruebas funcionales automatizadas y realizar un análisis básico de seguridad web. La aplicación permite registrar, consultar, editar y eliminar productos.',
            detalles: [
              'Se automatizaron con Selenium y Python interacciones con formularios, el registro de productos y la comprobación de resultados. También se compararon Selenium y Playwright.',
              'Se analizó localmente la aplicación con OWASP ZAP, revisando alertas, clasificando hallazgos y planteando medidas preventivas y correctivas.',
            ],
            logros: [
              'Automatización de pruebas funcionales para registrar y verificar productos.',
              'Análisis básico de seguridad web con OWASP ZAP y revisión de sus hallazgos.',
            ],
            imagen: '/seguridad.png',
            url: '#',
            repoUrl: '',
            tags: ['Selenium', 'Python', 'Playwright', 'OWASP ZAP'],
          },
          {
            id: 'blockchain',
            titulo: 'AgroChain — gestión de redes blockchain',
            resumen: 'DApp agrícola con conexión de wallet, cambio entre tres testnets e historial de transacciones.',
            descripcion:
              'Mejoras para AgroChain, una DApp orientada al sector agrícola que incorpora catálogo de productos, trazabilidad y un flujo de compra mediante wallet. El avance implementó cierre de sesión y gestión de varias redes blockchain de prueba.',
            detalles: [
              'Se configuraron Sepolia, Hoodi y Polygon Amoy. Desde la interfaz, el usuario puede cambiar la red activa, realizar transacciones y consultar el historial asociado a la wallet, filtrado por red.',
              'El cierre de sesión controla la desconexión de la wallet y evita una reconexión sin que el usuario lo sepa o la confirme.',
            ],
            logros: [
              'Implementación del cierre de sesión de la wallet conectada.',
              'Integración de Sepolia, Hoodi y Polygon Amoy como redes de prueba.',
              'Consulta y filtrado del historial de transacciones según la red seleccionada.',
            ],
            imagen: '/blockchain.png',
            url: 'https://agrochain-v2.onrender.com',
            repoUrl: '',
            tags: ['Blockchain', 'DApp', 'Wallet', 'Testnets'],
          },
        ],
      },
    ],
  },
]

// ============================================================
// CERTIFICADOS E INSIGNIAS
//
// - imagen       → guarda la imagen/captura en public/certificados/
//                  (ej: '/certificados/aws-cloud.png') o pon '' para
//                  mostrar solo el texto.
// - credencialUrl → enlace público de verificación (AWS Certification,
//                  Credly, DataCamp, etc.). Con '#' no se muestra.
// ============================================================
export const certificados = [
  // --- AWS ---
  {
    titulo: 'AWS Academy Cloud Foundations',
    emisor: 'Amazon Web Services',
    fecha: '2025',
    imagen: '/certificados/aws.png',
    credencialUrl: '#',
    tipo: 'insignia',
  },
  // --- IBM ---
  {
    titulo: 'Enterprise Design Thinking Practitioner',
    emisor: 'IBM',
    fecha: '2025',
    imagen: '/certificados/ibm.png',
    credencialUrl: '#',
    tipo: 'insignia',
  },
  // --- Linux Foundation ---
  {
    titulo: 'Introduction to Kubernetes',
    emisor: 'The Linux Foundation',
    fecha: '2025',
    imagen: '/certificados/kubernetes.png',
    credencialUrl: '#',
    tipo: 'insignia',
  },
  // --- DataCamp ---
  {
    titulo: 'Analysis with Sheets',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-analysis-sheets.pdf',
    tipo: 'pdf',
  },
  {
    titulo: 'Databricks',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-databricks.pdf',
    tipo: 'pdf',
  },
  {
    titulo: 'Data Python',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-data-python.pdf',
    tipo: 'pdf',
  },
  {
    titulo: 'Docker',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-docker.pdf',
    tipo: 'pdf',
  },
  {
    titulo: 'Oracle',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-oracle.pdf',
    tipo: 'pdf',
  },
  {
    titulo: 'Sheets',
    emisor: 'DataCamp',
    fecha: '2025',
    imagen: '',
    credencialUrl: '/certificados/datacamp-sheets.pdf',
    tipo: 'pdf',
  },
]

export const contacto = {
  titulo: '¿Interesado en trabajar juntos?',
  texto: 'Puedes escribirme por correo o encontrarme en mis redes. Respondo rápido.',
  email: 'lionelhenrryhuamanilevano@gmail.com',
}
