import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 py-10">
      <section className="card w-full max-w-xl px-6 py-8">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight">
          Welcome to your family hub
        </h2>
        <p className="mb-6 text-sm text-slate-300">
          A shared calendar for practices, appointments, birthdays, and what{" "}
          {"'s"} for dinner—all in one place.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/login" className="btn-primary">
            Log in
          </Link>
          <Link href="/signup" className="btn-ghost">
            Create a family account
          </Link>
        </div>
      </section>
      <section className="grid w-full max-w-3xl gap-4 md:grid-cols-3">
        <div className="card px-4 py-3 text-sm">
          <p className="font-medium text-slate-100">Shared events</p>
          <p className="text-slate-400">
            Practices, appointments, and reminders visible to everyone.
          </p>
        </div>
        <div className="card px-4 py-3 text-sm">
          <p className="font-medium text-slate-100">Meal planning</p>
          <p className="text-slate-400">
            Plan dinners alongside events so nothing overlaps.
          </p>
        </div>
        <div className="card px-4 py-3 text-sm">
          <p className="font-medium text-slate-100">Simple & fast</p>
          <p className="text-slate-400">
            Built with Next.js, Tailwind, Supabase, and uv tooling.
          </p>
        </div>
      </section>
    </div>
  );
}
