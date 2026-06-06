import type { Metadata } from "next";
import { Poppins, Lato } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"],
  variable: "--font-poppins" 
});

const lato = Lato({ 
  subsets: ["latin"], 
  weight: ["300", "400", "700"],
  variable: "--font-lato" 
});

export const metadata: Metadata = {
  title: "Cazuba Centro de Treinamento | Capacitando Talentos, Construindo Futuros",
  description: "Formação profissional certificada e moderna no Município do Hoje-ya-Henda, Angola. Cursos de Informática, Marketing Digital, RH, Contabilidade e mais.",
  keywords: ["Cazuba", "Centro de Treinamento", "Cursos profissionais", "Hoje-ya-Henda", "Angola", "Formação técnica"],
  openGraph: {
    title: "Cazuba Centro de Treinamento",
    description: "Capacitando talentos, construindo futuros. Venha se qualificar para o mercado de trabalho.",
    url: "https://cazubatreinamento.com",
    siteName: "Cazuba CT",
    locale: "pt_AO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-AO" className={`${poppins.variable} ${lato.variable}`}>
      <body className="antialiased font-lato">
        {children}
      </body>
    </html>
  );
}
