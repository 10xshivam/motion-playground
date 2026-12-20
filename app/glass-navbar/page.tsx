import { GlassNavbar } from "@/components/GlassNavbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glass Navbar",
  description: "A glass pill navbar with a shared hover highlight",
};

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-3 dark:bg-background">
      <GlassNavbar />
    </div>
  );
}
