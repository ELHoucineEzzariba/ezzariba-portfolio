import type { Metadata } from "next";
import { Special_Gothic } from "next/font/google";
import "./globals.css";

const gothic = Special_Gothic({ variable: "--font-gothic", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://ezzariba.com"),
  title: "El Houcine Ezzariba, Wirtschaftsinformatik und Softwareentwicklung",
  description:
    "Student der Wirtschaftsinformatik an der TH Köln mit kaufmännischem Hintergrund. Projekte mit TypeScript, Python und PostgreSQL. Sucht eine Werkstudentenstelle im Raum Köln/Bonn.",
  keywords: [
    "Werkstudent Softwareentwicklung",
    "Wirtschaftsinformatik",
    "Webentwickler",
    "React",
    "Next.js",
    "TypeScript",
    "BPMN",
    "PostgreSQL",
    "Sankt Augustin",
    "Köln/Bonn",
  ],
  openGraph: {
    title: "El Houcine Ezzariba, Wirtschaftsinformatik und Softwareentwicklung",
    description:
      "Buchführung gelernt, Software gebaut. Projekte zum Ausprobieren, Werdegang und Kontakt.",
    type: "website",
    locale: "de_DE",
    url: "https://ezzariba.com",
    siteName: "Ezzariba Portfolio",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={gothic.variable}>
      <body>
        <a href="#main-content" className="skip-link">Zum Hauptinhalt</a>
        {children}
      </body>
    </html>
  );
}
