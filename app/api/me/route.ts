import { withSupabase } from "@supabase/server";

export const GET = withSupabase(
  { auth: "user", cors: "disabled" },
  async (_request, ctx) => {
    const { data: { user }, error } = await ctx.supabase.auth.getUser();

    if (error || !user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    return Response.json({
      id: user.id,
      email: user.email ?? null,
    });
  },
);
