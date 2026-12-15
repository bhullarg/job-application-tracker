import mongoose from "mongoose";
import connectDB from "@/lib/db";

// Called once a day by the Vercel cron in vercel.json. A real query keeps the
// MongoDB Atlas free cluster from counting as idle and being paused.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await connectDB();
    await mongoose.connection.db?.admin().ping();
    return Response.json({ ok: true, at: new Date().toISOString() });
  } catch (err) {
    console.error("Health check failed:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
