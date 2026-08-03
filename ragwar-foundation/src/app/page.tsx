import Link from "next/link";
import {
  Heart,
  Users,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

const programs = [
  {
    title: "Education",
    description: "Providing tutoring, school supplies, and scholarships.",
    icon: GraduationCap,
  },
  {
    title: "Community Outreach",
    description: "Supporting families through food, clothing, and emergency aid.",
    icon: Users,
  },
  {
    title: "Health & Wellness",
    description: "Connecting people with healthcare resources and wellness programs.",
    icon: Heart,
  },
];

const events = [
  {
    title: "Back-to-School Drive",
    date: "August 20",
    location: "Community Center",
  },
  {
    title: "Community Food Distribution",
    date: "September 3",
    location: "Ragwar Foundation Campus",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-sky-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold leading-tight md:text-6xl">
              Building Stronger Communities Together
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Every donation, volunteer, and act of kindness creates lasting
              change for children, families, and communities.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/donate"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-gray-100"
              >
                Donate Now
              </Link>

              <Link
                href="/volunteer"
                className="rounded-lg border border-white px-6 py-3 hover:bg-white hover:text-blue-700"
              >
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-4xl font-bold">
            Our Impact
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            <Stat value="12,000+" label="Meals Served" />
            <Stat value="850+" label="Children Helped" />
            <Stat value="400+" label="Volunteers" />
            <Stat value="25" label="Communities Served" />
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-4xl font-bold">
            Featured Programs
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;

              return (
                <div
                  key={program.title}
                  className="rounded-xl bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Icon className="h-10 w-10 text-blue-700" />

                  <h3 className="mt-5 text-2xl font-semibold">
                    {program.title}
                  </h3>

                  <p className="mt-3 text-gray-600">
                    {program.description}
                  </p>

                  <Link
                    href="/programs"
                    className="mt-6 inline-block font-semibold text-blue-700"
                  >
                    Learn More →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-4xl font-bold">
            Upcoming Events
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-xl border bg-white p-8 shadow-sm"
              >
                <CalendarDays className="mb-4 h-8 w-8 text-blue-700" />

                <h3 className="text-2xl font-semibold">
                  {event.title}
                </h3>

                <p className="mt-2 text-gray-600">
                  {event.date}
                </p>

                <p className="text-gray-600">
                  {event.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Together We Can Make a Difference
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
            Join our mission to improve lives through education, outreach,
            healthcare, and community support.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/donate"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700"
            >
              Donate Today
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-white px-6 py-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-xl bg-gray-50 p-8 text-center shadow-sm">
      <div className="text-5xl font-bold text-blue-700">
        {value}
      </div>

      <p className="mt-3 text-gray-600">{label}</p>
    </div>
  );
}