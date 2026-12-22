import type { ReactNode } from "react";

export const metadata = { title: "FLECOS · Fundación", description: "Entorno técnico local" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es"><body>{children}</body></html>;
}
