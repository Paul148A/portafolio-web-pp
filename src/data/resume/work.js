/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * @property {string} name - Name of the company
 * @property {string} position - Position title
 * @property {string} url - Company website
 * @property {string} startDate - Start date of the position in YYYY-MM-DD format
 * @property {string|undefined} endDate - End date of the position in YYYY-MM-DD format.
 * If undefined, the position is still active.
 * @property {string|undefined} summary - html/markdown summary of the position
 * @property {string[]} highlights - plain text highlights of the position (bulleted list)
 */
const work = [
  {
    name: 'Aterrizar Global',
    position: 'Desarrollador de software',
    url: 'https://aterrizarglobal.com',
    startDate: 'Septiembre 2021',
    endDate: 'Marzo 2022',
    summary: 'Aterrizar Global es una corporación dedicada a ofrecer paquetes turísticos y asesorías de visado a la población de todo el Ecuador.',
    highlights: [
      'Formé parte del departamento de TICS donde desempeñé el rol de gestor de calidad de equipos informáticos ademas de ofrecer servicios como desarrollador Full-Stack',
      'Participé en el desarrollo de un E-commerce orientado a la gestión de productos de un supermercado.',
    ],
  },
  {
    name: 'Ministerio de Turismo del Ecuador',
    position: 'Desarrollador de software',
    url: 'https://www.turismo.gob.ec',
    startDate: 'Junio 2023',
    endDate: 'Septiembre 2023',
    summary: `El departamento de tecnologías de la información del Ministerio de Turismo del Ecuador se encarga de
    realizar, desarrollar e implementar sistemas informáticos que ayuden a instituciones de diversidad y cultura nacional,
    así como también, transforma e innova nuevas soluciones de planificación con herramientas modernas y seguras.`,
    highlights: [
      'Encargado de la migración de una base de datos relacional estandarizada usando TypeORM y PostgreSQL.',
      'Establecer un algoritmo de autenticación y autorización usando JWT',
      'Implementar interfaces de tipado para un correcto orden y estructura de datos usando TypeScript.',
      'Implementar la funcionalidad de importar y exportar diversos datos procesados a un formato Excel.',
      'Procesamiento de PDFs y manejo de códigos QR.',
    ],
  },
  {
    name: 'Grupo 360',
    position: 'Desarrollador de software y analista de sistemas informáticos',
    url: 'https://cloud360.com.ec',
    startDate: 'Junio 2024',
    endDate: 'Septiembre 2025',
    summary: `Grupo 360 es una empresa ecuatoriana que ofrece soluciones innovadoras basadas en la nube de Microsoft
    para garantizar el crecimiento de empresas pequeñas y medianas en el Ecuador.`,
    highlights: [
      'Creación y mantenimiento de flujos automatizados de Power Automate.',
      'Desarrollo de componentes web utilizando SharePoint Framework (SPFx) y React.js.',
      'Implementación de actualizaciones en componentes web existentes para mejorar su funcionalidad y rendimiento.',
      'Manejo y estandarización de las Listas de Sharepoint para que se orquesten con diferentes aplicaciones de Microsoft 365.',
      'Desarrollo e implementación de un procedimiento almacenado en SQL Server para la automatización de la gestión de colaboradores.',
    ],
  },
];

export default work;
