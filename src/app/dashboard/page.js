import { Spinner } from "@/components/ui";

// /dashboard has no content of its own: the layout sends each user to /dashboard/<role>.
export default function DashboardHome() {
  return <Spinner />;
}
