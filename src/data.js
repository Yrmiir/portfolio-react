const assetUrl = (path) => new URL(path, import.meta.url).href

export const heroData = {
  quoteIcon: assetUrl('./assets/icons/quote.svg'),
  photo: assetUrl('./assets/photo.png'),
  actions: [
    { href: '#portfolio', label: 'мои работы' },
    { href: '#contact', label: 'связаться со мной' },
  ],
}

export const aboutItems = [
  'Я студент 3 курса по специальности «информационные технологии в дизайне». Сейчас развиваюсь в направлении веб дизайна и frontend разработки',
  'Знаю основы дизайна и вёрстки, и продолжаю развиваться в этих направлениях',
  'Ценю аккуратность и эстетику, стараюсь отражать это в своих работах',
]

export const toolGroups = [
  {
    title: 'дизайн',
    tools: [
      {
        name: 'figma',
        alt: 'Figma',
        icon: assetUrl('./assets/icons/figma.svg'),
      },
      {
        name: 'photoshop',
        alt: 'Photoshop',
        icon: assetUrl('./assets/icons/photoshop.svg'),
      },
      {
        name: 'illustrator',
        alt: 'Illustrator',
        icon: assetUrl('./assets/icons/illustrator.svg'),
      },
    ],
  },
  {
    title: 'разработка',
    tools: [
      {
        name: 'html',
        alt: 'HTML',
        icon: assetUrl('./assets/icons/html.svg'),
      },
      {
        name: 'css',
        alt: 'CSS',
        icon: assetUrl('./assets/icons/css.svg'),
      },
      {
        name: 'JavaScript',
        alt: 'JavaScript',
        icon: assetUrl('./assets/icons/javascript.svg'),
      },
      {
        name: 'react',
        alt: 'React',
        icon: assetUrl('./assets/icons/react.svg'),
      },
    ],
  },
]

export const projectsData = [
  {
    id: 'matcha-landing',
    title: 'Дизайн для продажи матчи',
    image: assetUrl('./assets/cards/matcha-landing.png'),
    imageAlt: 'Превью проекта «Дизайн для продажи матчи»',
    tags: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    screens: [
      assetUrl('./assets/projects/matcha-landing/matcha1.png'),
      assetUrl('./assets/projects/matcha-landing/matcha2.png'),
      assetUrl('./assets/projects/matcha-landing/matcha3.png'),
      assetUrl('./assets/projects/matcha-landing/mactha4.png'),
      assetUrl('./assets/projects/matcha-landing/matcha5.png'),
      assetUrl('./assets/projects/matcha-landing/matcha6.png'),
      assetUrl('./assets/projects/matcha-landing/matcha7.png'),
      assetUrl('./assets/projects/matcha-landing/matcha8.png'),
      assetUrl('./assets/projects/matcha-landing/matcha9.png'),
    ],
  },
  {
    id: 'cozy-winter',
    title: 'Дизайн игры «Cozy Winter»',
    image: assetUrl('./assets/cards/cozy-winter.png'),
    imageAlt: 'Превью проекта «Дизайн игры Cozy Winter»',
    tags: ['Figma'],
    screens: [
      assetUrl('./assets/projects/cozy-winter/slide1.png'),
      assetUrl('./assets/projects/cozy-winter/slide2.png'),
      assetUrl('./assets/projects/cozy-winter/slide3.png'),
      assetUrl('./assets/projects/cozy-winter/slide4.png'),
      assetUrl('./assets/projects/cozy-winter/slide5.png'),
      assetUrl('./assets/projects/cozy-winter/slide6.png'),
      assetUrl('./assets/projects/cozy-winter/slide7.png'),
      assetUrl('./assets/projects/cozy-winter/slide8.png'),
      assetUrl('./assets/projects/cozy-winter/slide9.png'),
    ],
  },
  {
    id: 'cuture',
    title: 'Учебный проект НИИ «Культура»',
    image: assetUrl('./assets/cards/nii-kultura.png'),
    imageAlt: 'Превью учебного проекта НИИ «Культура»',
    tags: ['React', 'Bootstrap'],
    screens: [
      assetUrl('./assets/projects/cuture/screen1.png'),
      assetUrl('./assets/projects/cuture/screen2.png'),
      assetUrl('./assets/projects/cuture/screen3.png'),
      assetUrl('./assets/projects/cuture/screen4.png'),
      assetUrl('./assets/projects/cuture/screen5.png'),
      assetUrl('./assets/projects/cuture/screen6.png'),
      assetUrl('./assets/projects/cuture/screen7.png'),
      assetUrl('./assets/projects/cuture/screen8.png'),
      assetUrl('./assets/projects/cuture/screen9.png'),
    ],
  },
  {
    id: 'massachusetts',
    title: 'Презентация «Massachusetts state»',
    image: assetUrl('./assets/cards/massachusetts.png'),
    imageAlt: 'Превью презентации «Massachusetts state»',
    tags: ['PowerPoint'],
    screens: [
      assetUrl('./assets/projects/massachusetts/Slide1.png'),
      assetUrl('./assets/projects/massachusetts/Slide2.png'),
      assetUrl('./assets/projects/massachusetts/Slide3.png'),
      assetUrl('./assets/projects/massachusetts/Slide4.png'),
      assetUrl('./assets/projects/massachusetts/Slide5.png'),
      assetUrl('./assets/projects/massachusetts/Slide6.png'),
      assetUrl('./assets/projects/massachusetts/Slide7.png'),
      assetUrl('./assets/projects/massachusetts/Slide8.png'),
      assetUrl('./assets/projects/massachusetts/Slide9.png'),
      assetUrl('./assets/projects/massachusetts/Slide10.png'),
      assetUrl('./assets/projects/massachusetts/Slide11.png'),
      assetUrl('./assets/projects/massachusetts/Slide12.png'),
    ],
  },
  {
    id: 'memorial-and-patriots',
    title: "Презентация «Memorial Day Patriots' Day»",
    image: assetUrl('./assets/cards/Memorial-day.png'),
    imageAlt: "Превью презентации «Memorial Day Patriots' Day»",
    tags: ['PowerPoint'],
    screens: [
      assetUrl('./assets/projects/memorial-and-patriots/Slide1.png'),
      assetUrl('./assets/projects/memorial-and-patriots/Slide2.png'),
      assetUrl('./assets/projects/memorial-and-patriots/Slide3.png'),
      assetUrl('./assets/projects/memorial-and-patriots/Slide4.png'),
      assetUrl('./assets/projects/memorial-and-patriots/Slide5.png'),
      assetUrl('./assets/projects/memorial-and-patriots/Slide6.png'),
    ],
  },
  {
    id: 'posters',
    title: 'Постеры «Shapes», «Type», «Colors»',
    image: assetUrl('./assets/cards/posters.png'),
    imageAlt: 'Превью постеров «Shapes», «Type», «Colors»',
    tags: ['Illustrator'],
    screens: [
      assetUrl('./assets/projects/posters/shapes.png'),
      assetUrl('./assets/projects/posters/type.png'),
      assetUrl('./assets/projects/posters/colors.png'),
    ],
  },
]

export const contactLinks = [
  {
    href: 'https://t.me/yrmiir',
    labelLines: ['TELEGRAM'],
    external: true,
  },
  {
    href: 'https://vk.com/yrmiir',
    labelLines: ['VKONTAKTE'],
    external: true,
  },
  {
    href: 'https://ru.pinterest.com/yrmiir/',
    labelLines: ['PINTEREST'],
    external: true,
  },
  {
    href: 'mailto:igor.yarmizin@gmail.com',
    labelLines: ['igor.yarmizin', '@gmail.com'],
    external: false,
  },
]
