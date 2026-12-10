const en = {
  hero: {
    role: "Full-stack developer",
    greeting: "My personal portfolio",
    title: "Hi, I'm Elias Sørensen.",
    description:
      "I'm a full-stack developer working mostly with C# and .NET, as well as React and TypeScript. Right now I'm building a webshop with Razor Pages and getting more comfortable writing SQL by hand.",
    viewWork: "View my work",
    githubProfile: "GitHub profile",
  },
  skills: {
    eyebrow: "My toolbox",
    title: "Technologies I use",
    description:
      "These are the tools I've been using in my own projects.",
    items: {
      csharp: {
        title: "C# & .NET",
        description: "ASP.NET Core APIs and Razor Pages, Identity, LINQ and business logic in C#.",
      },
      react: {
        title: "TypeScript & React",
        description: "React components, TypeScript and responsive web interfaces.",
      },
      data: {
        title: "Data & APIs",
        description: "SQL Server, PostgreSQL, EF Core, Dapper and working with external APIs.",
      },
      docker: {
        title: "Docker & Aspire",
        description: "Docker Compose for app and database containers, Aspire for local orchestration, and GitHub Actions for CI.",
      },
    },
  },
  projects: {
    eyebrow: "On GitHub",
    title: "My projects",
    description:
      "Some of the applications and experiments I've built while learning web development. Each card links to its source code.",
    allRepositories: "All repositories",
    featured: "Featured project · 01",
    items: {
      razorstore: {
        title: "RazorStore",
        description:
          "I started this webshop to learn Razor Pages. It now has category filters, a basket, checkout with simulated credit and an admin dashboard. I've also been learning handwritten SQL with Dapper and set up Docker Compose with a GitHub Actions smoke test.",
        tags: ["C#", ".NET 11", "Razor Pages", "SQL Server", "EF Core", "Dapper", "Bootstrap", "Docker", "GitHub Actions"],
      },
      ecommerce: {
        title: "ECommerce",
        description:
          "A .NET 10 e-commerce API with product management, validation and pagination. It uses PostgreSQL and EF Core, with Aspire for local development.",
        tags: ["C#", ".NET 10", "PostgreSQL", "EF Core", "Aspire"],
      },
      gutendex: {
        title: "Gutendex v2",
        description:
          "A React and TypeScript project for exploring the public Gutendex book catalogue.",
        tags: ["TypeScript", "React", "REST API"],
      },
      cms: {
        title: "CMS REST API",
        description:
          "A REST API in C# for managing content and prizes.",
        tags: ["C#", ".NET", "REST API"],
      },
      dashboard: {
        title: "Personal Data Dashboard",
        description:
          "A JavaScript dashboard for displaying personal user data.",
        tags: ["JavaScript", "Dashboard", "Data"],
      },
      ai: {
        title: "AI + C# Integration",
        description:
          "A small experiment with integrating AI into a C# application.",
        tags: ["C#", ".NET", "AI"],
      },
    },
  },
  about: {
    eyebrow: "About me",
    title: "How I learn",
    introduction:
      "I like learning by building something I can actually use. With RazorStore, I started with Razor Pages and gradually added more features as I got familiar with how the application worked.",
    description:
      "More recently I've been writing SQL queries myself alongside EF Core. I want to understand what happens between a page request and the database, and why I'd choose one approach over another. I also set up Docker and CI so others can run the project without having to configure SQL Server separately.",
  },
  contact: {
    eyebrow: "On GitHub",
    title: "Find me on GitHub",
    description:
      "My source code, project documentation and experiments are available on GitHub.",
    viewGithub: "View my GitHub",
  },
  footer: {
    backToTop: "Back to top",
  },
};

const nb = {
  hero: {
    role: "Fullstack-utvikler",
    greeting: "Min portefølje",
    title: "Hei, jeg heter Elias Sørensen.",
    description:
      "Jeg er fullstack-utvikler og jobber mest med C# og .NET, i tillegg til React og TypeScript. For tiden bygger jeg en nettbutikk med Razor Pages og øver på å skrive SQL-spørringer selv.",
    viewWork: "Se prosjektene mine",
    githubProfile: "GitHub-profil",
  },
  skills: {
    eyebrow: "Verktøykassen min",
    title: "Teknologier jeg bruker",
    description:
      "Dette er teknologiene jeg har brukt i mine egne prosjekter.",
    items: {
      csharp: {
        title: "C# & .NET",
        description: "ASP.NET Core API-er og Razor Pages, Identity, LINQ og forretningslogikk i C#.",
      },
      react: {
        title: "TypeScript & React",
        description: "React-komponenter, TypeScript og responsive nettsider.",
      },
      data: {
        title: "Data og API-er",
        description: "SQL Server, PostgreSQL, EF Core, Dapper og integrasjon mot eksterne API-er.",
      },
      docker: {
        title: "Docker & Aspire",
        description: "Docker Compose for app og database, Aspire for lokal orkestrering og GitHub Actions for CI.",
      },
    },
  },
  projects: {
    eyebrow: "På GitHub",
    title: "Mine prosjekter",
    description:
      "Noen av applikasjonene og eksperimentene jeg har laget mens jeg lærer webutvikling. Hvert kort lenker til kildekoden.",
    allRepositories: "Alle repositorier",
    featured: "Fremhevet prosjekt · 01",
    items: {
      razorstore: {
        title: "RazorStore",
        description:
          "Jeg startet denne nettbutikken for å lære Razor Pages. Den har nå kategorifiltrering, handlekurv, kjøp med simulert kreditt og et administrasjonspanel. Jeg har også øvd på SQL med Dapper og satt opp Docker Compose med en enkel oppstartstest i GitHub Actions.",
        tags: ["C#", ".NET 11", "Razor Pages", "SQL Server", "EF Core", "Dapper", "Bootstrap", "Docker", "GitHub Actions"],
      },
      ecommerce: {
        title: "ECommerce",
        description:
          "Et nettbutikk-API i .NET 10 med produktadministrasjon, validering og paginering. Bruker PostgreSQL og EF Core, med Aspire til lokal utvikling.",
        tags: ["C#", ".NET 10", "PostgreSQL", "EF Core", "Aspire"],
      },
      gutendex: {
        title: "Gutendex v2",
        description:
          "Et React- og TypeScript-prosjekt for å utforske den offentlige bokkatalogen Gutendex.",
        tags: ["TypeScript", "React", "REST API"],
      },
      cms: {
        title: "CMS REST API",
        description:
          "Et REST-API i C# for administrasjon av innhold og premier.",
        tags: ["C#", ".NET", "REST API"],
      },
      dashboard: {
        title: "Personal Data Dashboard",
        description:
          "Et dashbord i JavaScript for visning av personlige brukerdata.",
        tags: ["JavaScript", "Dashbord", "Data"],
      },
      ai: {
        title: "AI + C# Integration",
        description:
          "Et eksperiment med å integrere kunstig intelligens i en C#-applikasjon.",
        tags: ["C#", ".NET", "KI"],
      },
    },
  },
  about: {
    eyebrow: "Om meg",
    title: "Slik lærer jeg",
    introduction:
      "Jeg liker å lære ved å bygge noe jeg faktisk kan bruke. Med RazorStore begynte jeg med Razor Pages og la gradvis til flere funksjoner etter hvert som jeg forstod hvordan applikasjonen fungerte.",
    description:
      "I det siste har jeg skrevet egne SQL-spørringer ved siden av EF Core. Jeg vil forstå hva som skjer mellom en sideforespørsel og databasen, og hvorfor jeg velger én løsning fremfor en annen. Jeg har også satt opp Docker og CI slik at andre kan kjøre prosjektet uten å konfigurere SQL Server separat.",
  },
  contact: {
    eyebrow: "På GitHub",
    title: "Finn meg på GitHub",
    description:
      "Kildekoden, prosjektdokumentasjonen og eksperimentene mine ligger på GitHub.",
    viewGithub: "Se GitHub-profilen min",
  },
  footer: {
    backToTop: "Til toppen",
  },
} satisfies typeof en;

export const homeTranslations = { en, nb };
