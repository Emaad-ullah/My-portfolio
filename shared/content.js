export const projects = [
  {
    slug: 'phantom-workspace',
    title: 'Phantoms Workspace',
    url: 'https://phantomworkspace.vercel.app/',
    order: 1,
    cover: 'phantom',
    description:
      'Store owners can compare the agency’s e-commerce services and send a project inquiry.',
    label: 'Selected project / 01',
  },
  {
    slug: 'elysia-hotel',
    title: 'Elysia Hotel',
    url: 'https://elysia-frontend-hotel.vercel.app/',
    order: 2,
    cover: 'elysia',
    description:
      'Guests can compare rooms, browse the hotel’s photos and start a booking from the same site.',
    label: 'Selected project / 02',
  },
  {
    slug: 'rafat-law-associates',
    title: 'Rafat Law Associates',
    url: 'https://rafat-law.vercel.app/',
    order: 3,
    cover: 'rafat-law',
    description:
      'Visitors can match a legal issue to a practice area, read lawyer profiles and request a consultation.',
    label: 'Selected project / 03',
  },
  {
    slug: 'dragon-wok',
    title: 'Dragon Wok',
    url: 'https://drogon-wook.vercel.app/',
    order: 4,
    cover: 'dragon-wok',
    description:
      'Diners in Multan can browse the pan-Asian menu, compare combos and add dishes to one order.',
    label: 'Selected project / 04',
  },
  {
    slug: 'siraj',
    title: 'SIRAJ',
    url: 'https://siraj-liard.vercel.app/',
    order: 5,
    cover: 'siraj',
    description:
      'Shoppers can preview clothing for women and kids without leaving the collection and switch prices between PKR and USD.',
    label: 'Selected project / 05',
  },
  {
    slug: 'madx-technologies',
    title: 'MAD X Technologies',
    url: 'https://madx-technologies-madx-frontend.vercel.app/',
    order: 6,
    cover: 'madx',
    description:
      'Businesses can explore the software agency’s services, review past projects and request a quote.',
    label: 'Selected project / 06',
  },
];

export const projectCovers = projects.map(({ cover }) => cover);

export const services = [
  {
    slug: 'business-tools',
    title: 'Software Development',
    summary: 'Custom software for day-to-day operations.',
    description:
      'I build internal tools, CRMs, and dashboards so teams can track leads, update records, and see which tasks need attention.',
    tags: ['Custom software', 'CRM systems', 'Admin dashboards'],
    order: 1,
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    summary: 'Responsive websites built with React.',
    description:
      'I build responsive websites with React, from a single landing page to a hotel site with room listings, photo galleries, and booking forms.',
    tags: ['Responsive websites', 'Frontend development', 'Interaction design'],
    order: 2,
  },
  {
    slug: 'full-stack',
    title: 'App Development',
    summary: 'Full-stack apps for customers and teams.',
    description:
      'I build apps for tasks like placing an order or managing a booking. I connect the screens to Node.js and Express APIs, with MongoDB or SQL for storage.',
    tags: ['Full-stack apps', 'REST APIs', 'Database integration'],
    order: 3,
  },
  {
    slug: 'automation',
    title: 'AI Automation',
    summary: 'Automated workflows for recurring tasks.',
    description:
      'I use n8n and AI APIs to automate recurring tasks, like sorting incoming requests, extracting details, and passing them to the right tool.',
    tags: ['n8n workflows', 'AI APIs', 'LLM integrations'],
    order: 4,
  },
];
