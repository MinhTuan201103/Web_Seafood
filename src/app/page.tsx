import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function RedirectForSavedLanguage() {
  const language = (await cookies()).get("bhv-language")?.value === "vi" ? "vi" : "en";
  return redirect(`/${language}`);
}

export default function RootPage() {
  return <Suspense fallback={null}><RedirectForSavedLanguage /></Suspense>;
}
