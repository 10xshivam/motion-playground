import { ChevronRight } from "lucide-react";
import Link from "next/link";

const links = [
  { href: "/x-wrapped", label: "X's Wrapped" },
  { href: "/clerk-card", label: "Clerk Card" },
  { href: "/action-menu", label: "Action Menu" },
  { href: "/nature-gallery", label: "Nature Gallery" },
  { href: "/delete-confirmation", label: "Delete Confirmation" },
  { href: "/navbar", label: "Navbar" },
  { href: "/glass-navbar", label: "Glass Navbar" },
  { href: "/animated-text", label: "Animated Text" },
  { href: "/otp-verification", label: "OTP Verification" },
  { href: "/status-picker", label: "Status Picker" },
  { href: "/profile-dropdown", label: "Profile Dropdown" },
  { href: "/thinking", label: "Thinking" },
];

export const metadata = {
  title: "Motion Playground",
  description: "Motion Playground - Interactive animations and transitions",
};

export default function Home() {
  return (
    <main className="font-heading flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-20">
      <h1 className="text-center text-3xl font-medium tracking-tight sm:text-5xl">Motion Playground</h1>
      <nav aria-label="Component demos" className="w-full max-w-sm rounded-2xl border bg-card p-2 text-card-foreground shadow-sm">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-h-11 items-center justify-between rounded-lg px-4 transition-colors hover:bg-muted focus-visible:bg-muted"
          >
            {item.label}
            <ChevronRight aria-hidden="true" size={16} className="text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        ))}
      </nav>
    </main>
  );
}
