import type { ReactNode } from "react";

export const metadata = {
  title: "Defect Tracker",
  description: "Defect tracking web app",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
