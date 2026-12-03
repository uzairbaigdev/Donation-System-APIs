import type { ReactNode } from "react";

export const metadata = {
  title: "Donation Manager API",
  description: "Shared API service for Donation Manager web and Rider applications.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
