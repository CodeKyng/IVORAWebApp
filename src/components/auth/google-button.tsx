import { Button } from "@/components/ui/button"

export function GoogleButton({
  label,
  pending,
  onClick,
}: {
  label: string
  pending: boolean
  onClick: () => void
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="w-full gap-2 border-border bg-background"
      disabled={pending}
      onClick={onClick}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="size-4">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-2 4.7-4.3 6.1v5h7c4.1-3.8 6.5-9.1 6.5-14.8Z" />
        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.4-4.8l-7-5c-1.8 1.2-4 1.9-6.4 1.9-4.9 0-9.1-3.3-10.6-7.8H6.2v5.2C9.5 39.7 16.2 44 24 44Z" />
        <path fill="#FBBC05" d="M13.4 28.3a12 12 0 0 1 0-7.6v-5.2H6.2a21 21 0 0 0 0 18l7.2-5.2Z" />
        <path fill="#EA4335" d="M24 12.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.8 29.5 5 24 5 16.2 5 9.5 9.3 6.2 15.5l7.2 5.2c1.5-4.5 5.7-7.8 10.6-7.8Z" />
      </svg>
      {pending ? "Connecting to Google…" : label}
    </Button>
  )
}
