
import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: Request) {
  const { email } = await request.json();
  if (!email || !/[^\s@]+@[^\s@]+\.[^\s@]+/.test(email)) {
    return NextResponse.json({ ok:false }, { status: 400 });
  }
  const file = path.join(process.cwd(), 'data', 'emails.json');
  try {
    await fs.mkdir(path.dirname(file), { recursive: true });
    let arr = [];
    try {
      const buf = await fs.readFile(file, 'utf-8');
      arr = JSON.parse(buf);
    } catch {}
    arr.push({ email, ts: Date.now() });
    await fs.writeFile(file, JSON.stringify(arr, null, 2));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok:false }, { status: 500 });
  }
}
