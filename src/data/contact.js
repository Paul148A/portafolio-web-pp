import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';
// See https://fontawesome.com/icons?d=gallery&s=brands,regular&m=free
// to add other icons.

const data = [
  {
    link: 'https://github.com/Paul148A',
    label: 'Github',
    icon: faGithub,
  },
  {
    link: 'https://linkedin.com/in/paul-alexander-ponce-pozo-0b3b80244',
    label: 'LinkedIn',
    icon: faLinkedinIn,
  },
  {
    link: 'mailto:paul.ponce.dev@gmail.com',
    label: 'Email',
    icon: faEnvelope,
  },
  {
    link: 'https://wa.me/593998085372',
    label: 'WhatsApp',
    icon: faWhatsapp,
  }
];

export default data;
