import { redirect } from "next/navigation";

// The old free-week registration page now points to enrolment.
export default function RegisterPage() {
  redirect("/enrol");
}
