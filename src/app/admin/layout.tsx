import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel Admin",
  description: "Panel admin Pramuka.net: moderasi artikel dan pengelolaan member.",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
