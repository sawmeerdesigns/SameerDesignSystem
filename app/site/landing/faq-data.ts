import { SITE } from "@/app/site/nav";

/** FAQ shown on the home page; also the source of its FAQPage structured data, so the two never differ. */
export const FAQ = [
  {
    q: "How do I install a component?",
    a: `Run npx shadcn@latest add ${SITE}/r/<name>.json in a React and Tailwind CSS v4 project. Install the theme once first. Or add the @sameer registry to components.json and run npx shadcn@latest add @sameer/<name>. The components it builds on and the npm packages it needs come along.`,
  },
  {
    q: "Is it free, or do I have to pay?",
    a: "It's free to install. There is no paid plan, no account and no licence key: every component installs from the public registry, and the source is on GitHub. A licence file has not been published yet, so check the repository before reusing it in a commercial product.",
  },
  {
    q: "Does it support dark mode?",
    a: "Yes, and the site opens in it. Every colour is a semantic token with a light and a dark value; add the dark class to the html element and every component switches. Right-to-left layouts work too.",
  },
  {
    q: "What is the design system built on?",
    a: "React 19 and Tailwind CSS v4, with React Aria for keyboard and screen-reader behaviour, TanStack Table for data tables, Recharts for charts and Remix Icon for glyphs. It was designed in Figma first.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. The install command copies each component's source into your project, the way shadcn/ui does. There is no runtime package to keep up with; change anything you like.",
  },
  {
    q: "Is it in Figma?",
    a: "Yes. The components and tokens were built from a Figma file: colour, type, radius, spacing and shadow variables map one-to-one to the Tailwind utilities.",
  },
  {
    q: "Are you open to feedback?",
    a: "Very. Open an issue on GitHub for a bug, a missing state or a component you need, or get in touch through the portfolio linked in the footer.",
  },
];
