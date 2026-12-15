import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const description =
  "Ethan Caffrey, full-stack software engineer at Canto focused on backend and platform work: Node.js/TypeScript, gRPC, AWS, Kubernetes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://caffrey.dev"),
  title: "Ethan Caffrey | Software Engineer",
  description,
  openGraph: {
    title: "Ethan Caffrey | Software Engineer",
    description,
    url: "https://caffrey.dev",
    type: "website",
    siteName: "Ethan Caffrey",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethan Caffrey | Software Engineer",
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
  jobTitle: "Software Engineer II",
  worksFor: { "@type": "Organization", name: "Canto" },
  address: { "@type": "PostalAddress", addressCountry: "IE" },
  knowsAbout: ["Node.js", "TypeScript", "gRPC", "AWS", "PostgreSQL", "Kafka", "Kubernetes", "Helm", "Terraform", "React"],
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
