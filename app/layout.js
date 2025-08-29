import Image from "next/image";
import "./globals.css";

export const metadata = {
  title: "My Landing Page",
  description: "A modern landing page built with Next.js + Tailwind",
  icons: {
    icon: "/favicon.ico", // point to your blank/transparent favicon
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-900">
        {/* Header */}
        

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
       <footer className="p-6 text-center  border-t border-[#4B5563] mt-10">
  <Image src="/img2.png" alt="My Footer image" width={700} height={100} className="mx-auto mb-4" />
</footer>

      </body>
    </html>
  );
}
