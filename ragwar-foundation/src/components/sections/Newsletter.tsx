export default function Newsletter() {
  return (
    <section className="bg-blue-700 py-20 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-bold">
          Stay Connected
        </h2>

        <p className="mt-4">
          Subscribe for updates, volunteer opportunities, and upcoming events.
        </p>

        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-4 md:flex-row">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 rounded-lg p-3 text-black"
          />

          <button className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}