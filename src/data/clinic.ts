export const CLINIC_INFO = {
  name: 'Dra. Jaqueline Pedroso',
  subtitle: 'Odontologia Estética',
  address: 'R. Ceará, 662, Vila Cristovam, Limeira/SP',
  cep: 'CEP 13480-565',
  fullAddress: 'R. Ceará, 662, Vila Cristovam, Limeira/SP — CEP 13480-565',
  hours: 'Seg–Sex 8h–18h',
  whatsappUrl:
    'https://wa.me/5519997225083?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20com%20a%20Dra.%20Jaqueline%20Pedroso.',
  whatsappBaseUrl: 'https://wa.me/5519997225083',
  instagramHandle: '@drajaquelinepedroso',
  instagramUrl: 'https://www.instagram.com/drajaquelinepedroso/',
  googleRating: '5,0',
  googleReviewCount: 43,
} as const;

export interface ServiceItem {
  name: string;
  description: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    name: 'Facetas em resina composta',
    description:
      'Planejamento estético individualizado para harmonizar forma, proporção e cor com naturalidade e preservação dentária.',
    featured: true,
  },
  {
    name: 'Harmonização facial / Botox',
    description:
      'Equilíbrio sutil dos traços faciais com foco em suavidade, proporção e expressão natural.',
  },
  {
    name: 'Branqueamento',
    description:
      'Protocolo seguro para devolver luminosidade ao sorriso respeitando a tonalidade harmônica do rosto.',
  },
  {
    name: 'Implantes',
    description:
      'Reabilitação funcional e estética com planejamento cuidadoso para segurança e conforto.',
  },
  {
    name: 'Próteses',
    description:
      'Restauração da função mastigatória e da estética do sorriso com acabamento discreto.',
  },
  {
    name: 'Canal',
    description:
      'Tratamento endodôntico preciso voltado à preservação do dente natural e alívio do desconforto.',
  },
  {
    name: 'Restaurações',
    description:
      'Reparo estético e funcional com resinas de alta fidelidade de cor e anatomia.',
  },
  {
    name: 'Limpeza',
    description:
      'Profilaxia e cuidado preventivo contínuo para manter gengivas e dentes saudáveis.',
  },
  {
    name: 'Avaliação',
    description:
      'Consulta inicial detalhada para ouvir suas expectativas e definir o plano mais adequado.',
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export const CLINIC_PHOTOS: GalleryPhoto[] = [
  {
    src: '/clinica/recepcao.jpg',
    alt: 'Balcão de recepção do Consultório Dra. Jaqueline Pedroso',
    caption: 'Recepção',
  },
  {
    src: '/clinica/sala-espera.jpg',
    alt: 'Sala de espera com poltronas confortáveis no consultório',
    caption: 'Sala de espera',
  },
  {
    src: '/clinica/acolhimento.jpg',
    alt: 'Ambiente interno de acolhimento e recepção do consultório',
    caption: 'Ambiente de acolhimento',
  },
  {
    src: '/clinica/atendimento.jpg',
    alt: 'Mesa de avaliação e planejamento clínico',
    caption: 'Sala de avaliação',
  },
  {
    src: '/clinica/sala-clinica.jpg',
    alt: 'Sala clínica equipada com iluminação natural',
    caption: 'Sala clínica',
  },
  {
    src: '/clinica/vista-limeira.jpg',
    alt: 'Vista externa da janela do consultório em Limeira/SP',
    caption: 'Vista em Limeira/SP',
  },
];
