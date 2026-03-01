import { createSupabaseServerClient } from "@/lib/supabase/server";
import { format, isSameDay, parseISO } from "date-fns";

type CalendarItem = {
  id: string;
  title: string;
  date: string;
  time: string | null;
  type: "event" | "meal";
  notes: string | null;
};

async function getItems(): Promise<CalendarItem[]> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("calendar_items")
    .select("*")
    .order("date", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return (
    data?.map((row: any) => ({
      id: row.id,
      title: row.title,
      date: row.date,
      time: row.time,
      type: row.type,
      notes: row.notes
    })) ?? []
  );
}

export default async function CalendarPage() {
  const items = await getItems();
  const today = new Date();

  return (
    <div className="grid gap-4 md:grid-cols-[2fr,1.2fr]">
      <section className="card px-5 py-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Today
            </h3>
            <p className="text-lg font-medium">
              {format(today, "EEEE, MMM d")}
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {items.filter((i) => isSameDay(parseISO(i.date), today)).length ===
          0 ? (
            <p className="text-sm text-slate-400">
              No events or meals today yet.
            </p>
          ) : (
            items
              .filter((i) => isSameDay(parseISO(i.date), today))
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm"
                >
                  <div>
                    <p className="font-medium">
                      {item.title}
                      {item.type === "meal" && (
                        <span className="ml-2 rounded-full bg-emerald-500/10 px-2 text-xs font-semibold text-emerald-300">
                          Meal
                        </span>
                      )}
                    </p>
                    {item.notes && (
                      <p className="text-xs text-slate-400">{item.notes}</p>
                    )}
                  </div>
                  <p className="ml-3 shrink-0 text-xs text-slate-400">
                    {item.time || "All day"}
                  </p>
                </div>
              ))
          )}
        </div>
      </section>

      <section className="card px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Upcoming
          </h3>
        </div>
        <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1 text-sm">
          {items.length === 0 ? (
            <p className="text-sm text-slate-400">
              Add your first event or meal in Supabase to see it here.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2"
              >
                <div>
                  <p className="font-medium">
                    {item.title}
                    {item.type === "meal" && (
                      <span className="ml-2 rounded-full bg-emerald-500/10 px-2 text-xs font-semibold text-emerald-300">
                        Meal
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400">
                    {format(parseISO(item.date), "EEE, MMM d")}
                    {item.time ? ` · ${item.time}` : " · All day"}
                  </p>
                  {item.notes && (
                    <p className="mt-1 text-xs text-slate-400">{item.notes}</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
