import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const session = await getSession();

  // If already logged in, redirect to dashboard
  if (session && session.role === "admin") {
    redirect("/");
  }

  return <SignInView />;
}
