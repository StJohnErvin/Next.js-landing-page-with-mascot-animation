import { NextResponse } from "next/server";
import clientPromise from "./mongo";
export async function POST(request: Request) {
  const { email } = await request.json();
  if (!email || !/[^\s@]+@[^\s@]+\.[^\s@]+/.test(email))
    return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || "app");
    const col = db.collection("signups");
    await col.insertOne({ email, ts: Date.now() });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
