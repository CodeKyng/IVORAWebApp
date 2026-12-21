/**
 * Dashboard no longer ships fabricated metrics or sample workflows.
 * Pages derive counts from Firestore (useUserAutomations) or show empty states.
 */

export type ActivityItem = {
  id: string
  title: string
  meta: string
  time: string
  color: string
}

/** Reserved for future real activity streams (execution logs). */
export const activityFeed: ActivityItem[] = []
