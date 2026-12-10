import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vida+Fácil",
  description:
    "O Vida+Fácil é uma plataforma digital desenvolvida para tornar o acesso à saúde mais humanizado, simples e seguro para pessoas idosas e seus cuidadores.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
