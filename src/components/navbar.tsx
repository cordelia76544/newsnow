import { metadata } from "@shared/metadata"
import { Link } from "@tanstack/react-router"

export function NavBar() {
  const { toggle } = useSearchBar()
  return (
    <span className={$([
      "flex p-3 rounded-2xl bg-primary/1 text-sm",
      "shadow shadow-primary/20 hover:shadow-primary/50 transition-shadow-500",
    ])}
    >
      <button
        type="button"
        onClick={() => toggle(true)}
        className={$(
          "px-2 hover:(bg-primary/10 rounded-md) op-70 dark:op-90",
          "cursor-pointer transition-all",
        )}
      >
        更多
      </button>
      <Link to="/c/$column" params={{ column: "focus" }} className="px-2 color-primary font-bold">
        {metadata.focus.name}
      </Link>
    </span>
  )
}
