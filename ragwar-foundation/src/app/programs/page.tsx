import {
  GraduationCap,
  Heart,
  Users,
  Home,
  Briefcase,
  BookOpen,
} from "lucide-react";

import ProgramCard from "@/components/cards/ProgramCard";
import SectionHeading from "@/components/ui/SectionHeading";

const programs = [
  {
    title: "Education",
    description: "Tutoring, scholarships, and school support.",
    icon: GraduationCap,
  },
  {
    title: "Food Assistance",
    description: "Helping families with healthy meals.",
    icon: Heart,
  },
  {
    title: "Community Outreach",
    description: "Supporting vulnerable families.",
    icon: Users,
  },
  {
    title: "Housing Support",
    description: "Temporary housing and emergency assistance.",
    icon: Home,
  },
  {
    title: "Job Training",
    description: "Career coaching and employment readiness.",
    icon: Briefcase,
  },
  {
    title: "Youth Mentoring",
    description: "Leadership development for young people.",
    icon: BookOpen,
  },
];

export default function ProgramsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        title="Our Programs"
        subtitle="Helping communities through targeted initiatives."
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <ProgramCard
            key={program.title}
            {...program}
          />
        ))}
      </div>
    </main>
  );
}