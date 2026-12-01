import "@logos-indonesia/fe-logos/styles.css";
import type { ReactNode } from "react";
export const metadata = { icons: { icon: "data:," } };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
