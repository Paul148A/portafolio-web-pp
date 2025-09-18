const skills = [
  {
    title: 'Javascript',
    competency: 5,
    category: ['Lenguajes'],
  },
  {
    title: 'Typescript',
    competency: 5,
    category: ['Lenguajes'],
  },
  {
    title: 'Dart',
    competency: 1,
    category: ['Lenguajes'],
  },
  {
    title: 'Java',
    competency: 1,
    category: ['Lenguajes'],
  },
  {
    title: 'HTML + SASS/SCSS/CSS',
    competency: 5,
    category: ['Lenguajes'],
  },
  {
    title: 'React',
    competency: 5,
    category: ['Lenguajes', 'Herramientas'],
  },
  {
    title: 'C#',
    competency: 4,
    category: ['Lenguajes'],
  },
  {
    title: 'PHP',
    competency: 3,
    category: ['Lenguajes'],
  },
  {
    title: 'SQL',
    competency: 3,
    category: ['Lenguajes'],
  },
  {
    title: 'JQuery',
    competency: 3,
    category: ['Lenguajes'],
  },
  {
    title: 'Python',
    competency: 3,
    category: ['Lenguajes'],
  },
  {
    title: 'NestJS',
    competency: 5,
    category: ['Frameworks'],
  },
  {
    title: 'Angular',
    competency: 4,
    category: ['Frameworks'],
  },
  {
    title: 'Vite',
    competency: 4,
    category: ['Frameworks'],
  },
  {
    title: 'Android Studio',
    competency: 2,
    category: ['Frameworks'],
  },
  {
    title: 'Laravel',
    competency: 2,
    category: ['Frameworks'],
  },
  {
    title: 'Sharepoint Framework',
    competency: 4,
    category: ['Frameworks'],
  },
  {
    title: 'Flask',
    competency: 3,
    category: ['Frameworks'],
  },
  {
    title: 'Flutter',
    competency: 1,
    category: ['Frameworks'],
  },
  {
    title: '.NET',
    competency: 5,
    category: ['Frameworks'],
  },
  {
    title: 'Windows Forms',
    competency: 3,
    category: ['Frameworks'],
  },
  {
    title: 'Patron MVC',
    competency: 4,
    category: ['Frameworks'],
  },
  {
    title: 'NodeJS',
    competency: 4,
    category: ['Herramientas', 'Frameworks'],
  },
  {
    title: 'PostgreSQL',
    competency: 5,
    category: ['Bases de datos'],
  },
  {
    title: 'MySQL',
    competency: 4,
    category: ['Bases de datos'],
  },
  {
    title: 'SQL Server',
    competency: 4,
    category: ['Bases de datos'],
  },
  {
    title: 'Listas de Sharepoint',
    competency: 4,
    category: ['Bases de datos'],
  },
  {
    title: 'Amazon Web Services (AWS)',
    competency: 4,
    category: ['Nube', 'Herramientas'],
  },
  {
    title: 'Azure',
    competency: 2,
    category: ['Nube'],
  },
  {
    title: 'Microsoft 365',
    competency: 4,
    category: ['Nube'],
  },
  {
    title: 'Docker',
    competency: 5,
    category: ['Herramientas', 'Nube'],
  },
  {
    title: 'Snowflake',
    competency: 2,
    category: ['Herramientas', 'Nube'],
  },
  {
    title: 'Visual Studio Code',
    competency: 5,
    category: ['Herramientas'],
  },
  {
    title: 'Visual Studio',
    competency: 4,
    category: ['Herramientas'],
  },
  {
    title: 'Postman',
    competency: 5,
    category: ['Herramientas'],
  },
  {
    title: 'XAMPP',
    competency: 2,
    category: ['Herramientas'],
  },
  {
    title: 'Excel',
    competency: 3,
    category: ['Herramientas'],
  },
  {
    title: 'Git Bash',
    competency: 4,
    category: ['Herramientas', 'Versionamiento'],
  },
  {
    title: 'GitHub',
    competency: 4,
    category: ['Versionamiento'],
  },
  {
    title: 'GitLab',
    competency: 2,
    category: ['Versionamiento'],
  },
  {
    title: 'Ubuntu',
    competency: 4,
    category: ['Sistemas Operativos'],
  },
  {
    title: 'Windows',
    competency: 4,
    category: ['Sistemas Operativos'],
  },
  {
    title: 'MUI',
    competency: 5,
    category: ['Librerías'],
  },
  {
    title: 'PrimeNG',
    competency: 5,
    category: ['Librerías'],
  },
  {
    title: 'JWT',
    competency: 5,
    category: ['Librerías', 'Herramientas'],
  },
  {
    title: 'TypeORM',
    competency: 4,
    category: ['Librerías', 'Herramientas'],
  },
  {
    title: 'Pandas',
    competency: 3,
    category: ['Librerías', 'Herramientas'],
  },
  {
    title: 'Bootstrap',
    competency: 4,
    category: ['Librerías'],
  },
  {
    title: 'TailwindCSS',
    competency: 3,
    category: ['Librerías'],
  },
  {
    title: 'Power Automate',
    competency: 4,
    category: ['Tecnologías', 'Herramientas'],
  },
  {
    title: 'Sharepoint',
    competency: 4,
    category: ['Tecnologías', 'Herramientas', 'Nube'],
  },
  {
    title: 'AWS EC2 + S3 + Aurora + Lambda',
    competency: 4,
    category: ['Tecnologías', 'Nube'],
  },
].map((skill) => ({ ...skill, category: skill.category.sort() }));

// this is a list of colors that I like. The length should be === to the
// number of categories. Re-arrange this list until you find a pattern you like.
const colors = [
  '#6968b3',
  '#37b1f5',
  '#40494e',
  '#515dd4',
  '#e47272',
  '#cc7b94',
  '#3896e2',
  '#c3423f',
  '#d75858',
  '#747fff',
  '#64cb7b',
];

const categories = [...new Set(skills.flatMap(({ category }) => category))]
  .sort()
  .map((category, index) => ({
    name: category,
    color: colors[index],
  }));

export { categories, skills };
