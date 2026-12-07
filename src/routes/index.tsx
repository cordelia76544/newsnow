import { createFileRoute } from "@tanstack/react-router"
import { Column } from "~/components/column"

export const Route = createFileRoute("/")({
  component: () => <Column id="focus" />,
})
