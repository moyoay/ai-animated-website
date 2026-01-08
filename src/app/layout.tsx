import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vision Arc | See Beyond",
  description: "Next-generation AR glasses with waveguide optics and neural interface. Experience reality, augmented.",
  keywords: ["AR glasses", "augmented reality", "smart glasses", "Vision Arc", "waveguide optics"],
  openGraph: {
    title: "Vision Arc | See Beyond",
    description: "Next-generation AR glasses with waveguide optics and neural interface.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased grain-animated">
        {children}
      </body>
    </html>
  );
}
