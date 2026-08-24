import { createFileRoute } from "@tanstack/react-router";
import { Observatory } from "@/nebulosa/Observatory";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <Observatory />;
}
