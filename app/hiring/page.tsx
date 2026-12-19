import type { Metadata } from "next";
import { HiringView } from "@/components/HiringView";

export const metadata: Metadata = {
  title: "Hiring checklist",
  description: "Before-you-apply checklists, portfolio projects and interview loops for AI, ML and FDE roles.",
};

export default function HiringPage() {
  return <HiringView />;
}
