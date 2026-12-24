import type { L, YearMonth } from "./types";

export type Talk = {
  id: string;
  title: L;
  venue: string;
  date: YearMonth;
  summary: L;
  slidesUrl: string;
};

export const TALKS_INTRO: L = {
  en: "I’ve spoken at conferences, meetups, and bootcamps since 2018. Here are the slides from sessions on React, Remix, building web apps, and getting started in programming.",
  es: "Desde 2018 he dado charlas en conferencias, meetups y bootcamps. Aquí están las diapositivas de sesiones sobre React, Remix, desarrollo web y primeros pasos en programación.",
};

export const COMMUNITY = {
  name: "Remix Community CDMX",
  role: {
    en: "Co-founder, organizer, and speaker",
    es: "Cofundador, organizador y ponente",
  } satisfies L,
  summary: {
    en: "We started Remix Community CDMX with online meetups in 2022. I later organized and hosted an in-person meetup at Wizeline with sponsorship from Sanity. My talks covered Remix, React Router, and server rendering.",
    es: "Iniciamos Remix Community CDMX con meetups en línea en 2022. Más adelante organicé y presenté un encuentro presencial en Wizeline con el patrocinio de Sanity. Di charlas sobre Remix, React Router y renderizado en el servidor.",
  } satisfies L,
};

/** Newest first. */
export const TALKS: Talk[] = [
  {
    id: "fullstack-python",
    title: { en: "Fullstack Python", es: "Fullstack Python" },
    venue: "EBAC Online",
    date: "2026-05",
    summary: {
      en: "An introduction to building complete web applications with Python tools and frameworks.",
      es: "Una introducción a construir aplicaciones web completas con herramientas y frameworks de Python.",
    },
    slidesUrl: "https://canva.link/p0313s4hwyfztri",
  },
  {
    id: "remix-user-experience",
    title: { en: "Remix and the User Experience", es: "Remix y la experiencia de usuario" },
    venue: "Wizeline CDMX",
    date: "2022-05",
    summary: {
      en: "A talk on the user experience of web apps built with Remix.",
      es: "Una charla sobre la experiencia de usuario en aplicaciones web hechas con Remix.",
    },
    slidesUrl: "https://remix-gm8fezpok-joss.vercel.app/",
  },
  {
    id: "sanity-remix",
    title: { en: "Sanity and Remix", es: "Sanity y Remix" },
    venue: "Remix Mexico",
    date: "2022-04",
    summary: {
      en: "Using Sanity as a headless CMS for a Remix application.",
      es: "Cómo usar Sanity como CMS headless en una aplicación de Remix.",
    },
    slidesUrl: "https://sanity-mix.vercel.app/",
  },
  {
    id: "programming-pandemic",
    title: { en: "Programming in Pandemic Times", es: "Programar en tiempos de pandemia" },
    venue: "AwesomeFest",
    date: "2020-12",
    summary: {
      en: "Why programming mattered during the pandemic.",
      es: "Por qué programar importó durante la pandemia.",
    },
    slidesUrl: "https://www.canva.com/design/DAEPy1bRvhc/wF-o8w-y_Szw8lfxqsJXUA/view",
  },
  {
    id: "javascript-intro",
    title: { en: "JavaScript Intro", es: "Introducción a JavaScript" },
    venue: "Talent Land",
    date: "2020-05",
    summary: {
      en: "An introduction to JavaScript and what you can build with it.",
      es: "Una introducción a JavaScript y a lo que puedes construir con él.",
    },
    slidesUrl: "https://introjs.now.sh/#0",
  },
  {
    id: "react-intro-bedu",
    title: { en: "React Intro", es: "Introducción a React" },
    venue: "Bedu",
    date: "2019-04",
    summary: {
      en: "Building a first single-page application with React.",
      es: "Construir una primera aplicación de una sola página con React.",
    },
    slidesUrl: "https://ireact.now.sh/#0",
  },
  {
    id: "programming-career",
    title: {
      en: "Programming as a Professional Career",
      es: "La programación como carrera profesional",
    },
    venue: "CECYTEM",
    date: "2019-04",
    summary: {
      en: "Career guidance for high-school students considering programming.",
      es: "Orientación vocacional para estudiantes de bachillerato que consideran la programación.",
    },
    slidesUrl: "https://progprofesional.now.sh/#0",
  },
  {
    id: "learn-to-code",
    title: { en: "Learn to Code", es: "Aprende a programar" },
    venue: "Ironhack Mexico",
    date: "2019-02",
    summary: {
      en: "An accessible introduction to learning programming.",
      es: "Una introducción accesible para aprender a programar.",
    },
    slidesUrl: "https://programacion-ih.now.sh/#0",
  },
  {
    id: "redux-intro",
    title: { en: "Redux Intro", es: "Introducción a Redux" },
    venue: "Bedu",
    date: "2018-12",
    summary: {
      en: "A practical introduction to Redux for JavaScript applications.",
      es: "Una introducción práctica a Redux para aplicaciones JavaScript.",
    },
    slidesUrl: "https://intro-a-redux-bfkjqoawjs.now.sh/#0",
  },
  {
    id: "state-management",
    title: { en: "State Management in Web Apps", es: "Manejo de estado en aplicaciones web" },
    venue: "Bedu",
    date: "2018-12",
    summary: {
      en: "Comparing built-in and external state-management tools for React.",
      es: "Comparación entre las herramientas nativas y externas de manejo de estado para React.",
    },
    slidesUrl: "https://dist-akaozitoxf.now.sh/#0",
  },
  {
    id: "netlify-apollo-graphql",
    title: { en: "Apps with Netlify, Apollo & GraphQL", es: "Apps con Netlify, Apollo y GraphQL" },
    venue: "Facebook Developer Circles",
    date: "2018-11",
    summary: {
      en: "Building web apps with GraphQL, Apollo, and Netlify.",
      es: "Construir aplicaciones web con GraphQL, Apollo y Netlify.",
    },
    slidesUrl: "https://apollonetlify.now.sh/",
  },
  {
    id: "getting-started-react",
    title: { en: "How to Get Started in React", es: "Cómo empezar con React" },
    venue: "Ironhack Mexico",
    date: "2018-11",
    summary: {
      en: "Getting started with React and its component model.",
      es: "Primeros pasos con React y su modelo de componentes.",
    },
    slidesUrl: "https://iniciar-con-react.now.sh/",
  },
  {
    id: "react-intro-ironhack",
    title: { en: "React Intro", es: "Introducción a React" },
    venue: "Ironhack Mexico",
    date: "2018-04",
    summary: {
      en: "An introduction to building UI components with React.",
      es: "Una introducción a construir componentes de interfaz con React.",
    },
    slidesUrl: "https://slides.com/jossdz/ihreact",
  },
];
