import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wereallydomaths.com"),
  title: {
    default: "#WeReallyDoMaths | Short Online Maths Courses",
    template: "%s | #WeReallyDoMaths",
  },
  description:
    "Short online maths courses from KS3 to International A Level: videos, practice and exam questions, live group lessons, drop-ins and marked papers.",
  openGraph: {
    siteName: "#WeReallyDoMaths",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
