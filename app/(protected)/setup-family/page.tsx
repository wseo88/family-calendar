"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SetupFamilyPage() {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const [familyName, setFamilyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in to create a family.");
      setLoading(false);
      return;
    }

    const { data: family, error: familyError } = await supabase
      .from("families")
      .insert({ name: familyName.trim(), owner_id: user.id })
      .select("id")
      .single();

    if (familyError) {
      setError(familyError.message);
      setLoading(false);
      return;
    }

    const { error: memberError } = await supabase.from("family_members").insert({
      family_id: family.id,
      user_id: user.id,
      role: "owner"
    });

    if (memberError) {
      setError(memberError.message);
      setLoading(false);
      return;
    }

    router.push("/calendar");
    router.refresh();
  }

  return (
    <div className="flex h-full flex-col items-center justify-center py-10">
      <div className="card w-full max-w-md px-6 py-6">
        <h2 className="mb-2 text-xl font-semibold">Create your family</h2>
        <p className="mb-6 text-sm text-slate-400">
          Give your family a name to start sharing events and meals.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-slate-200">
              Family name
            </label>
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="The Seos"
              required
            />
          </div>
          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="btn-primary w-full"
            disabled={loading || !familyName.trim()}
          >
            {loading ? "Creating..." : "Create family"}
          </button>
        </form>
      </div>
    </div>
  );
}
