import { redirect } from "next/navigation";
import { site } from "@/lib/site";

export default function InstagramRedirect() {
  redirect(site.instagram);
}
