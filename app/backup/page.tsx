import type { Metadata } from "next";
import { BackupView } from "@/components/BackupView";

export const metadata: Metadata = {
  title: "Backup and profile",
  description: "Download, restore or reset your study progress.",
};

export default function BackupPage() {
  return <BackupView />;
}
