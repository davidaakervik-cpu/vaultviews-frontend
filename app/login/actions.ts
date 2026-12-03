"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { dict, parseLang } from "@/lib/i18n";

export type LoginState = {
  status: "idle" | "sent" | "error";
  message: string;
};

async function getOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const proto = h.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");
  return `${proto}://${host}`;
}

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const t = dict[parseLang(String(formData.get("lang") ?? ""))].login;
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return { status: "error", message: t.invalidEmail };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${await getOrigin()}/auth/callback`,
      // Access is by invitation: do not create accounts from the login form.
      shouldCreateUser: false,
    },
  });

  if (error?.status === 429) {
    return { status: "error", message: t.tooMany };
  }

  // Same answer whether or not the address has access, so the form
  // does not reveal who is a user.
  return { status: "sent", message: t.sent };
}
