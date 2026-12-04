import { NextRequest, NextResponse } from "next/server";
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from "@/lib/site";

/**
 * Smart store redirect used by the download QR code.
 * iPhone/iPad → App Store, Android → Google Play, anything else → download page.
 * Hit by phone cameras, so it must be a plain 302 with no client JS.
 */
export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";
  let target = `${SITE_URL}/download`;
  if (/(iPhone|iPad|iPod)/i.test(ua)) target = APP_STORE_URL;
  else if (/Android/i.test(ua)) target = PLAY_STORE_URL;
  return NextResponse.redirect(target, 302);
}
