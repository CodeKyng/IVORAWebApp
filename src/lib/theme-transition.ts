/**
 * Diagonal wipe theme transition via the View Transitions API.
 * Falls back to an instant class swap when the API is unavailable
 * or the user prefers reduced motion.
 */

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function supportsViewTransition(): boolean {
  return typeof document !== "undefined" && "startViewTransition" in document
}

export type ThemeApplyFn = (nextDark: boolean) => void

/**
 * Toggle theme with a diagonal wipe.
 * `onApply` is called inside the view-transition update callback so React
 * state (and any data-theme attributes) stay in sync with the snapshot.
 * Returns the new dark-mode boolean.
 */
export function toggleThemeWithDiagonal(
  currentlyDark: boolean,
  onApply?: ThemeApplyFn
): Promise<boolean> {
  const nextDark = !currentlyDark

  const apply = () => {
    document.documentElement.classList.toggle("dark", nextDark)
    document.documentElement.dataset.theme = nextDark ? "dark" : "light"
    onApply?.(nextDark)
  }

  if (!supportsViewTransition() || prefersReducedMotion()) {
    apply()
    return Promise.resolve(nextDark)
  }

  // Direction used by CSS to pick the wipe keyframe
  document.documentElement.dataset.themeTransition = nextDark
    ? "to-dark"
    : "to-light"

  const transition = document.startViewTransition(() => {
    apply()
  })

  return transition.finished
    .catch(() => {
      /* aborted — class already applied */
    })
    .then(() => {
      delete document.documentElement.dataset.themeTransition
      return nextDark
    })
}
