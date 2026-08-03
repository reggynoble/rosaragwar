import { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function ProgramCard({
  title,
  description,
  icon: Icon,
}: Props) {
  return (
    <article className="rounded-xl bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-lg">
      <Icon className="h-10 w-10 text-blue-700" />

      <h3 className="mt-6 text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-4 text-gray-600">
        {description}
      </p>
    </article>
  );
}