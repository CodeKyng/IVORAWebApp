/**
 * Diagonal wipe theme transition via the View Transitions API.
 * Falls back to an instant class swap when the API is unavailable
 * or the user prefers reduced motion.
 */

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function supportsViewTransition(): boolean {
  return typeof document !== "undefined" && "startViewTransition" in document;
}

/**
 * Toggle the `.dark` class on <html> with a diagonal wipe animation.
 * Returns the new dark-mode boolean.
 */
export function toggleThemeWithDiagonal(
  currentlyDark: boolean
): Promise<boolean> {
  const nextDark = !currentlyDark;

  const apply = () => {
    document.documentElement.classList.toggle("dark", nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
  };

  if (!supportsViewTransition() || prefersReducedMotion()) {
    apply();
    return Promise.resolve(nextDark);
  }

  document.documentElement.dataset.themeTransition = nextDark
    ? "to-dark"
    : "to-light";

  const transition = document.startViewTransition(() => {
    apply();
  });

  return transition.finished
    .catch(() => {
      /* transition aborted — class already applied */
    })
    .then(() => {
      delete document.documentElement.dataset.themeTransition;
      return nextDark;
    });
}
