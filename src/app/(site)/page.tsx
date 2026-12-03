import HomePage from "@/components/home-page";
import { getProjects } from "@/lib/db";

// Projects come from data/db.json (managed in /admin), so the home page
// is rendered per request and reflects admin edits without a rebuild.
export const dynamic = "force-dynamic";

export default async function Page() {
  const projects = getProjects(true);
  return <HomePage projects={projects} />;
}
