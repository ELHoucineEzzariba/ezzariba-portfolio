import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });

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
      "Erst Buchhaltung und Vertrieb, jetzt Software. Projekte, Lebenslauf und Kontakt.",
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
    <html lang="de" className={`${archivo.variable} ${grotesk.variable}`}>
      <body className="min-h-screen antialiased">
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;filter:none!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main-content" className="skip-link">Zum Hauptinhalt</a>
        {children}
      </body>
    </html>
  );
}
