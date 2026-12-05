export type Talk = {
  date: string;
  /** Fractional year, for the dot on the career orbit. */
  at: number;
  title: string;
  event: string;
  url: string;
  desc: string;
};

/** Oldest first. */
export const TALKS: Talk[] = [
  {
    date: "Apr 2018",
    at: 2018.3,
    title: "React Intro",
    event: "Ironhack Mex",
    url: "https://slides.com/jossdz/ihreact",
    desc: "A first introduction to React for building UI components.",
  },
  {
    date: "Nov 2018",
    at: 2018.85,
    title: "How to Get Started in React",
    event: "Ironhack Mex",
    url: "https://iniciar-con-react.now.sh/",
    desc: "React is a simple JavaScript library — not a magic tool.",
  },
  {
    date: "Nov 2018",
    at: 2018.88,
    title: "Apps with Netlify, Apollo & GraphQL",
    event: "Facebook Dev. Circles",
    url: "https://apollonetlify.now.sh/",
    desc: "Using GraphQL and Netlify to build web apps.",
  },
  {
    date: "Dec 2018",
    at: 2018.93,
    title: "State Management in Web Apps",
    event: "Bedu",
    url: "https://dist-akaozitoxf.now.sh/#0",
    desc: "Native and external tools for managing state in React apps, with use cases.",
  },
  {
    date: "Dec 2018",
    at: 2018.97,
    title: "Redux Intro",
    event: "Bedu",
    url: "https://intro-a-redux-bfkjqoawjs.now.sh/#0",
    desc: "A beginner-friendly introduction to Redux for state in complex apps.",
  },
  {
    date: "Feb 2019",
    at: 2019.12,
    title: "Learn to Code",
    event: "Ironhack Mex",
    url: "https://programacion-ih.now.sh/#0",
    desc: "Programming is for everyone, not only for prodigies.",
  },
  {
    date: "Apr 2019",
    at: 2019.27,
    title: "Programming as a Professional Career",
    event: "Cecytem",
    url: "https://progprofesional.now.sh/#0",
    desc: "Career guidance for high-school students on programming as a profession.",
  },
  {
    date: "Apr 2019",
    at: 2019.31,
    title: "React Intro",
    event: "Bedu",
    url: "https://ireact.now.sh/#0",
    desc: "Building a first single-page application with React.",
  },
  {
    date: "May 2020",
    at: 2020.37,
    title: "Javascript Intro",
    event: "Talent Land",
    url: "https://introjs.now.sh/#0",
    desc: "An introduction to JavaScript and what you can build with it.",
  },
  {
    date: "Dec 2020",
    at: 2020.95,
    title: "Programming in Pandemic Times",
    event: "AwesomeFest",
    url: "https://www.canva.com/design/DAEPy1bRvhc/wF-o8w-y_Szw8lfxqsJXUA/view",
    desc: "Why programming matters more than ever during the pandemic.",
  },
  {
    date: "Apr 2022",
    at: 2022.27,
    title: "Sanity and Remix",
    event: "Remix Mexico",
    url: "https://sanity-mix.vercel.app/",
    desc: "An introduction to Sanity as a headless CMS, used with Remix.",
  },
  {
    date: "May 2022",
    at: 2022.37,
    title: "Remix and the User Experience",
    event: "Wizeline CDMX",
    url: "https://remix-gm8fezpok-joss.vercel.app",
    desc: "Remix tools for strong user experiences with little effort.",
  },
  {
    date: "May 2026",
    at: 2026.37,
    title: "Fullstack Python",
    event: "EBAC Online",
    url: "https://canva.link/p0313s4hwyfztri",
    desc: "Building complete web apps, backend to frontend, with Python tools and frameworks.",
  },
];
