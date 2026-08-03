import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        title="About Ragwar Foundation"
        subtitle="Serving communities with compassion, dignity, and opportunity."
      />

      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold">
            Our Mission
          </h3>

          <p className="mt-4 text-gray-600">
            We empower individuals and families through
            education, food assistance, healthcare access,
            and community partnerships.
          </p>

          <Button href="/volunteer">
            Join Our Mission
          </Button>
        </div>

        <div>
          <h3 className="text-2xl font-bold">
            Our Vision
          </h3>

          <p className="mt-4 text-gray-600">
            A future where every person has access to
            opportunity, education, and the support
            needed to thrive.
          </p>
        </div>
      </div>
    </main>
  );
}