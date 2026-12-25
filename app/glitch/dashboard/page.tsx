import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminMenu from "@/components/admin-menu";
export const dynamic = "force-dynamic";
export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.app_metadata?.role !== "admin") redirect("/glitch");
  return <AdminMenu />;
}