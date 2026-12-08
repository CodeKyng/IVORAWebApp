import type { User } from "firebase/auth"

export function getUserDisplayName(user: User | null) {
  if (user?.displayName?.trim()) return user.displayName.trim()
  const emailName = user?.email?.split("@")[0]?.replace(/[._-]+/g, " ").trim()
  if (!emailName) return "User"
  return emailName.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function getUserInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "U"
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")
}
