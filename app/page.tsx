import { Inter, Newsreader } from "next/font/google";
import projects from "./projects.json";

const inter = Inter({ subsets: ["latin"] });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["500"] });

const link =
  "text-[#1c1917] underline decoration-[#d6d3d1] underline-offset-4 transition-colors hover:decoration-[#1c1917]";
const serifHeading = `${newsreader.className} font-medium text-[#1c1917]`;
const row =
  "grid grid-cols-1 gap-1 sm:grid-cols-[8.75rem_1fr] sm:gap-4 py-5 border-t border-[#e7e5e4] last-of-type:border-b";
const when = "text-[0.8125rem] text-[#736c67] sm:pt-0.5";
const rowHeading = "text-[0.9375rem] font-semibold text-[#1c1917]";
const bodySmall = "text-sm leading-[1.65] text-[#57534e]";

const external = { target: "_blank", rel: "noopener noreferrer" };

const contactLinks = [
  { label: "GitHub", href: "https://github.com/kahfree", ...external },
  { label: "LinkedIn", href: "https://linkedin.com/in/ethan-caffrey-0b2976136", ...external },
  { label: "ethancaff@gmail.com", href: "mailto:ethancaff@gmail.com" },
  { label: "Resume (PDF)", href: "/ethan-caffrey-resume.pdf" },
  { label: "Resume (DOCX)", href: "/ethan-caffrey-resume.docx" },
];

const jobs = [
  {
    company: "Canto",
    title: "Software Engineer II",
    start: { iso: "2025-02", label: "Feb 2025" },
    end: null,
    bullets: [
      "Built core parts of a service that scores assets and products for the new Canto Asset Library (Node.js/TypeScript, gRPC, PostgreSQL, Kafka), then added filtering by score across 7 repos",
      "Launched a new gRPC tenant service in 5 regions, with Terraform infrastructure and blue/green ECS deploys",
      "Co-developed asset collection, which 75%+ of customers use daily, and led the move to TanStack Router",
      "Cut CI/CD time ~25% by auditing the e2e suite and removing flaky Cypress tests",
    ],
  },
  {
    company: "Ericsson",
    title: "Software Engineer",
    start: { iso: "2023-07", label: "Jul 2023" },
    end: { iso: "2025-01", label: "Jan 2025" },
    bullets: [
      "Hardened container security across ~115 services (Docker/Kubernetes/Helm) for internal compliance",
      "Built a full-stack internal tool that shows Git repository metrics, so teams could track codebase health",
      "Automated Helm chart generation, cutting test turnaround from ~2 days to ~3 hours",
    ],
  },
];

export default function Home() {
  return (
    <div className={`${inter.className} mx-auto max-w-[40rem] px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20`}>
      <header>
        <h1 className={`${serifHeading} mb-2 text-4xl leading-[1.1] tracking-[-0.01em] sm:text-[2.75rem]`}>
          Ethan Caffrey
        </h1>
        <p className="mb-8 text-[0.9375rem] text-[#78716c]">Software Engineer II at Canto. Based in Ireland.</p>
        <div className="space-y-4 leading-[1.7]">
          <p>
            Full-stack engineer with 3+ years of experience, focused on backend and platform work. At Canto I build
            Node.js/TypeScript gRPC services on AWS and work on the React frontend. At Ericsson I hardened
            Kubernetes/Helm deployments across ~115 services.
          </p>
          <p>I care most about API and data design, reliability, and spec-driven development with AI coding tools.</p>
          <p>Currently building a SaaS with spec-driven AI workflows.</p>
        </div>
        <nav aria-label="Contact">
          <ul className="mt-7 mb-[4.5rem] flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {contactLinks.map(({ label, ...props }) => (
              <li key={label}>
                <a className={link} {...props}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section aria-labelledby="experience" className="mb-16">
          <h2 id="experience" className={`${serifHeading} mb-2 text-2xl`}>
            Experience
          </h2>
          {jobs.map((job) => (
            <article key={job.company} className={row}>
              <p className={when}>
                <time dateTime={job.start.iso}>{job.start.label}</time> –{" "}
                {job.end ? <time dateTime={job.end.iso}>{job.end.label}</time> : "Present"}
              </p>
              <div>
                <h3 className={rowHeading}>
                  {job.company} <span className="font-normal text-[#78716c]">{job.title}</span>
                </h3>
                <ul className="mt-2 list-disc pl-[1.125rem] marker:text-[#a8a29e]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className={`${bodySmall} mb-1`}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="projects" className="mb-16">
          <h2 id="projects" className={`${serifHeading} mb-2 text-2xl`}>
            Projects
          </h2>
          {projects.projects.map((p) => (
            <article key={p.title} className={row}>
              <div aria-hidden="true" className="hidden sm:block" />
              <div>
                <h3 className={rowHeading}>
                  <a className={link} href={p.link} {...external}>
                    {p.title}
                  </a>
                </h3>
                <p className={`${bodySmall} mt-1.5`}>{p.description}</p>
                <p className="mt-2 text-xs text-[#736c67]">{p.tags.join(", ")}</p>
              </div>
            </article>
          ))}
          <a className={`${link} mt-5 inline-block text-sm`} href="https://github.com/kahfree" {...external}>
            More on GitHub
          </a>
        </section>
      </main>

      <footer className="pt-2 text-[0.8125rem] text-[#736c67]">caffrey.dev</footer>
    </div>
  );
}
