export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Testing",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Exploratory Testing",
      "API Testing",
      "Responsive Testing",
      "Test Case Design",
      "Bug Reporting",
    ],
  },
  {
    name: "QA Tools",
    skills: ["Apidog", "Postman", "Jira", "Linear", "Chrome DevTools", "Git", "GitHub"],
  },
  {
    name: "Automation (in progress)",
    skills: ["Playwright", "TypeScript"],
  },
  {
    name: "Frontend (why I debug faster)",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Supabase"],
  },
];
