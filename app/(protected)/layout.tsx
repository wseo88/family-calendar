// import { ReactNode } from "react";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
// import { createSupabaseServerClient } from "@/lib/supabase/server";

// export default async function ProtectedLayout({
//   children
// }: {
//   children: ReactNode;
// }) {
//   const supabase = createSupabaseServerClient();
//   const {
//     data: { session }
//   } = await supabase.auth.getSession();

//   if (!session) {
//     redirect("/login");
//   }

//   const pathname = (await headers()).get("x-pathname") ?? "";
//   const isSetupFamily = pathname === "/setup-family" || pathname.startsWith("/setup-family/");

//   if (!isSetupFamily) {
//     const { data: memberships } = await supabase
//       .from("family_members")
//       .select("family_id")
//       .eq("user_id", session.user.id)
//       .limit(1);

//     const hasFamily = memberships && memberships.length > 0;
//     if (!hasFamily) {
//       redirect("/setup-family");
//     }
//   }

//   return (
//     <div className="flex flex-col gap-4">
//       <div className="flex items-center justify-between gap-2">
//         <h2 className="text-lg font-semibold tracking-tight">
//           Family calendar
//         </h2>
//         <form
//           action={async () => {
//             "use server";
//             const supabase = createSupabaseServerClient();
//             await supabase.auth.signOut();
//             redirect("/login");
//           }}
//         >
//           <button type="submit" className="btn-ghost text-xs">
//             Sign out
//           </button>
//         </form>
//       </div>
//       {children}
//     </div>
//   );
// }
