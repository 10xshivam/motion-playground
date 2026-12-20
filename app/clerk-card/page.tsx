import { Metadata } from "next";
import { ClerkCard } from "@/components/ClerkCard";

export const metadata: Metadata = {
  title: "Clerk Card",
  description: "Organization UI Components by Clerk",
};

export default function Page() {
  return (
    <div className="flex min-h-screen w-full px-4 py-20 items-center justify-center">
      <ClerkCard />
    </div>
  );
}
