import { redirect } from "next/navigation";

// Free videos and worksheets now live under Free Resources.
export default function OldResourcesPage() {
  redirect("/free-resources");
}
