export type ExperienceItem = {
  role: string;
  organization: string;
  type: string;
  period?: string;
  summary: string;
  highlights: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    role: "Digital Transformation Intern",
    organization: "PT DENSO Indonesia",
    type: "Internship",
    period: "August 2026 - Present",
    summary:
      "Supporting digital transformation initiatives in Production Engineering, with a focus on machine data acquisition and production monitoring.",
    highlights: [
      "Researching machine communication protocols and available data sources to support automated data collection.",
      "Developing a production monitoring dashboard prototype based on input from the engineering team.",
      "Testing data pipelines using Python, Node.js, and Microsoft SQL Server.",
    ],
  },
  {
    role: "Web Developer Intern",
    organization: "Nutrifood",
    type: "Internship",
    period: "3 months",
    summary:
      "Contributed to the development of an admin dashboard using Django and supported the presentation of data through clear visualizations.",
    highlights: [
      "Implemented and refined features in a Django-based dashboard.",
      "Prepared and presented data through dashboard visualizations.",
      "Tested, debugged, and improved features based on project requirements.",
    ],
  },
];