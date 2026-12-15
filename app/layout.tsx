import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const description =
  "Ethan Caffrey, full-stack engineer at Canto in Limerick, Ireland. Backend and performance work with TypeScript, Node.js, Java, Postgres, Kafka, and AWS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://caffrey.dev"),
  title: "Ethan Caffrey | Full-stack Engineer",
  description,
  openGraph: {
    title: "Ethan Caffrey | Full-stack Engineer",
    description,
    url: "https://caffrey.dev",
    type: "website",
    siteName: "Ethan Caffrey",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethan Caffrey | Full-stack Engineer",
    description,
  },
  alternates: {
    canonical: "https://caffrey.dev",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ethan Caffrey",
  url: "https://caffrey.dev",
  email: "ethancaff@gmail.com",
  sameAs: ["https://github.com/kahfree", "https://linkedin.com/in/ethan-caffrey-0b2976136"],
  jobTitle: "Full-stack Software Engineer",
  worksFor: { "@type": "Organization", name: "Canto" },
  address: { "@type": "PostalAddress", addressLocality: "Limerick", addressCountry: "IE" },
  knowsAbout: ["TypeScript", "React", "Node.js", "Java", "Spring Boot", "PostgreSQL", "Kafka", "AWS", "Terraform"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
