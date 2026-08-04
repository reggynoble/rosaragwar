export default function VolunteerPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-4xl font-bold">
        Become a Volunteer
      </h1>

      <p className="mt-4 text-gray-600">
        Join our amazing volunteers and help improve lives in our community.
      </p>

      <form className="mt-10 space-y-6">
        <input
          className="w-full rounded-lg border p-3"
          placeholder="Full Name"
        />

        <input
          type="email"
          className="w-full rounded-lg border p-3"
          placeholder="Email"
        />

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Phone Number"
        />

        <textarea
          rows={5}
          className="w-full rounded-lg border p-3"
          placeholder="Tell us about yourself"
        />

        <button className="rounded-lg bg-blue-700 px-6 py-3 text-white">
          Submit Application
        </button>
      </form>
    </main>
  );
}