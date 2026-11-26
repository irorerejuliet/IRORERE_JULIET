"use client";

interface Role {
  title: string;
  company: string;
  dates: string;
  location: string;
  points: string[];
}

// Keep these dates in sync with LinkedIn and the CV.
const roles: Role[] = [
  {
    title: "QA Engineer",
    company: "MyVamsnet Limited",
    dates: "Jan 2025 – Present",
    location: "Remote",
    points: [
      "Test AngyCare Provider, a care-services platform connecting families with caregivers, doctors and home-service providers.",
      "Wrote 40 test cases covering sign-up, login, profile completion and provider flows.",
      "Logged 5 defects in Jira with reproduction steps, expected vs actual results and screenshots.",
      "Found that email login failed while Google login worked, then fixed it myself using my frontend background.",
      "Check responsiveness across screen sizes with Chrome DevTools and test APIs with Postman.",
    ],
  },
  {
    title: "Frontend Developer (Contract)",
    company: "Akrapex Sustainable Living",
    dates: "Apr 2025 – Dec 2025",
    location: "Remote",
    points: [
      "Built authentication screens and dashboard UI in a Next.js monorepo.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "MyVamsnet Limited",
    dates: "Oct 2023 – Jan 2025",
    location: "Remote",
    points: [
      "Built and shipped new features for MyVamsnet client web apps, with unit tests written for each custom feature.",
      "Integrated Supabase for authentication and database services.",
      "Investigated and fixed bugs reported by users and the customer support team.",
      "Worked with backend developers and product designers to improve usability in Agile/Scrum sprints.",
      "Paired with other developers on features and code reviews.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "MyVamsnet Limited",
    dates: "Jan 2023 – Aug 2023",
    location: "Remote",
    points: [
      "Built responsive UI components.",
      "Tested APIs with Postman.",
      "Used TanStack Query for data fetching and caching.",
      "Deployed apps to Vercel.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="border-b border-white/10 pb-6 mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
          Experience
        </h2>
      </div>

      <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-16">
        {roles.map((role, index) => (
          <div key={`${role.title}-${role.dates}`} className="relative pl-8 sm:pl-12">
            <span
              className={`absolute -left-[5px] top-2 flex h-2.5 w-2.5 rounded-full ring-4 ring-black ${
                index === 0 ? "bg-cyan-400" : "bg-white/30"
              }`}
            />

            <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-white tracking-wide">
                  {role.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400/90 mt-1">
                  {role.company}
                </p>
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-white/40 md:text-right">
                {role.dates} &middot; {role.location}
              </p>
            </div>

            <ul className="space-y-3 text-sm md:text-base text-white/70 leading-relaxed list-disc list-outside pl-4 marker:text-cyan-400/60">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
