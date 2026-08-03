import { CalendarDays, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const events = [
  {
    title: "Back-to-School Supply Drive",
    date: "August 20, 2026",
    location: "Ragwar Foundation Community Center",
    description: "Help provide backpacks and school supplies for local students.",
  },
  {
    title: "Community Food Distribution",
    date: "September 3, 2026",
    location: "Downtown Outreach Center",
    description: "Volunteer to distribute food to families in need.",
  },
  {
    title: "Annual Charity Gala",
    date: "October 15, 2026",
    location: "Providence Convention Center",
    description: "Fundraising dinner supporting our education and outreach programs.",
  },
];

export default function EventsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        title="Upcoming Events"
        subtitle="Join us and make a difference in our community."
      />

      <div className="space-y-8">
        {events.map((event) => (
          <article key={event.title} className="rounded-xl border p-8 shadow-sm">
            <CalendarDays className="mb-4 h-8 w-8 text-blue-700" />

            <h2 className="text-2xl font-bold">{event.title}</h2>

            <p className="mt-2 text-gray-600">{event.date}</p>

            <div className="mt-2 flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              {event.location}
            </div>

            <p className="mt-4 text-gray-700">{event.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}