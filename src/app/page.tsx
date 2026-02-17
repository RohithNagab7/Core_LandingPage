import { redirect } from "next/navigation";

export default function Home() {
  redirect("/people"); //since no home page redirecting to the people page
}
