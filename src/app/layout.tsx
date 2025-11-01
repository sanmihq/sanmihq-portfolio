import "./globals.css";
import { fonts } from "@/fonts";
import { generateMeta } from "@/lib/seo";

export const metadata = generateMeta({
  title: "Sanmi Akinwunmi | Frontend Developer",
  description:
    "Welcome to my portfolio — showcasing modern, fast, and user-centric web experiences.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fonts.monasans.className} antialiased`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
