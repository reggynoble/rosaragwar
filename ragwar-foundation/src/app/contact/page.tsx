export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-8 text-4xl font-bold">Contact Us</h1>

      <form className="space-y-6">
        <input
          className="w-full rounded-lg border p-3"
          placeholder="Full Name"
        />

        <input
          type="email"
          className="w-full rounded-lg border p-3"
          placeholder="Email Address"
        />

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Subject"
        />

        <textarea
          rows={6}
          className="w-full rounded-lg border p-3"
          placeholder="Your Message"
        />

        <button
          className="rounded-lg bg-blue-700 px-6 py-3 text-white"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}