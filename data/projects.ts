export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  highlights?: string[]
  tags: string[]
  image: string
  link?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AngyCare Provider: QA Testing",
    description:
      "Manual and API testing of a care-services platform that connects families with caregivers, doctors, chefs and cleaners.",
    longDescription:
      "I test the AngyCare Provider web app at MyVamsnet: sign-up, login, profile completion and provider flows, with defects tracked in Jira.",
    highlights: [
      "40 test cases written across sign-up, login and provider flows",
      "5 defects logged in Jira with steps, expected vs actual and evidence",
      "Found email login failing while Google login worked, then fixed it",
    ],
    tags: ["QA Testing", "Manual Testing", "API Testing", "Jira", "Postman", "Chrome DevTools"],
    image: "/images/angy-care.jpeg",
    link: "https://www.angycarehome.com/",
  },
  {
    id: "2",
    title: "3triving By MyVamsnet",
    description:
      "A platform that connects startup founders with venture capital opportunities, helping founders build and scale their applications.",
    longDescription:
      "3triving By MyVamsnet bridges the gap between venture capitalists and startup founders, giving founders the tools and technical support to build and scale their applications.",
    tags: ["Frontend", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/t3rive.jpeg",
    link: "https://www.3trive.com/",
  },
  {
    id: "3",
    title: "Exclusive: E-commerce Web App",
    description:
      "An e-commerce web app with cart, favourites and advanced filtering by price, category and debounced search.",
    longDescription:
      "Exclusive is an e-commerce web app built with Next.js and TypeScript, featuring cart, favourites and advanced filtering. It integrates Supabase and a custom API.",
    tags: ["Frontend", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "REST API"],
    image: "/images/exclusive-project.jpeg",
    link: "https://exclusive-webapp.vercel.app/",
    github: "https://github.com/irorerejuliet/Exclusive-webapp.git",
  },
];

export const categories = ['All', 'QA Testing', 'Frontend']
