import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
  title: "Farheen Tahir Portfolio",
  description:
    "JS React-Js Next-Js Tailwind Typescript React-Native Node-JS Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Navbar />
        <main className="max-w-[1440px] 2xl:max-w-[1920px] mx-auto">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
