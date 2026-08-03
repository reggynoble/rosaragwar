import SectionHeading from "@/components/ui/SectionHeading";

const posts = [
  {
    title: "Helping Families Through Education",
    excerpt:
      "Education opens doors and transforms lives. Here's how our programs are making an impact.",
  },
  {
    title: "Volunteer Spotlight",
    excerpt:
      "Meet one of our dedicated volunteers and learn about their inspiring journey.",
  },
  {
    title: "2026 Annual Impact Report",
    excerpt:
      "Discover how your support helped thousands of people this year.",
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        title="News & Stories"
        subtitle="Stay informed about our latest updates."
      />

      <div className="grid gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-xl border p-8 shadow-sm">
            <h2 className="text-xl font-bold">{post.title}</h2>
            <p className="mt-4 text-gray-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </main>
  );
}