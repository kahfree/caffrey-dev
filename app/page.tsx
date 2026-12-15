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
];

const jobs = [
  {
    company: "Canto",
    title: "Software Engineer II",
    start: { iso: "2025-02", label: "Feb 2025" },
    end: null,
    bullets: [
      "Built two backend services from scratch and core parts of a third in Node.js, TypeScript, gRPC and Postgres, and took them to production. The third computes content readiness for every asset and product on the platform.",
      "Refined the team's spec-driven AI workflow, and presented the approach to the engineering department. Splitting planning and execution across models used about 87% fewer credits and finished about 24% faster on one feature.",
      "Load tested the readiness service's Kafka consumers and bulk recompute, found their throughput limits, and set CI gates from 11 runs to catch performance regressions.",
      "Set up blue/green deployments across five production AWS regions with Terraform and Octopus Deploy, and fixed the shared service template so new services support blue/green from the start.",
      "Owned the new masonry gallery view from proof of concept to production, including managing the epic and running a bug bash. Led a migration to TanStack Router that unblocked scroll restoration, a long-requested customer feature.",
      "Co-developed the Collections feature, used daily by 75%+ of customers, across the React UI, the GraphQL layer, and Java and Spring Boot endpoints, with batch DynamoDB writes and OpenSearch index updates.",
      "Implemented service-to-service JWT authentication for an internal API while keeping existing user tokens working.",
    ],
  },
  {
    company: "Ericsson",
    title: "Software Engineer",
    start: { iso: "2023-07", label: "Jul 2023" },
    end: { iso: "2025-01", label: "Jan 2025" },
    bullets: [
      "Hardened container security across ~115 services (Docker/Kubernetes/Helm) for internal compliance",
      "Produced a container security roadmap and POC that shaped the platform's longer-term security direction",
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
        <p className="mb-8 text-[0.9375rem] text-[#78716c]">Full-stack engineer at Canto. Based in Limerick, Ireland.</p>
        <div className="space-y-4 leading-[1.7]">
          <p>
            I work on Canto&apos;s digital asset management platform. I used to lean frontend, and these days I lean
            more backend.
          </p>
          <p>I&apos;m most interested in performance and load testing, and in getting more out of Postgres.</p>
          <p>Stack: TypeScript, React, Node.js, Java, Spring Boot, Postgres, Kafka, AWS, Terraform.</p>
          <p>Feel free to reach out about backend or full-stack work.</p>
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
              {p.status ? <p className={when}>{p.status}</p> : <div aria-hidden="true" className="hidden sm:block" />}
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
