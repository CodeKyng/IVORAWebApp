import { FirebaseError } from "firebase/app"

export function authErrorMessage(error: unknown) {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Invalid email or password."
      case "auth/email-already-in-use":
        return "An account with this email already exists."
      case "auth/weak-password":
        return "Password should be at least 6 characters."
      case "auth/invalid-email":
        return "Enter a valid email address."
      case "auth/too-many-requests":
        return "Too many attempts. Try again later."
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return "Google sign-in was cancelled."
      case "auth/popup-blocked":
        return "Your browser blocked the Google sign-in popup. Allow popups and try again."
      case "auth/unauthorized-domain":
        return "This domain is not authorized for sign-in in Firebase Authentication."
      case "auth/operation-not-allowed":
        return "Google sign-in is not enabled for this Firebase project."
      case "auth/network-request-failed":
        return "Check your internet connection and try again."
      case "auth/account-exists-with-different-credential":
        return "An account already exists with this email. Sign in using its original method."
      default:
        return error.message
    }
  }
  if (error instanceof Error) return error.message
  return "Something went wrong. Please try again."
}
