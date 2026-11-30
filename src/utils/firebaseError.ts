
import { FirebaseError } from "firebase/app";

export const getFirebaseErrorMessage = (error: unknown): string => {
  if (!(error instanceof FirebaseError)) {
    return "Something went wrong. Please try again.";
  }

  switch (error.code) {
    // Authentication errors
    case "auth/email-already-in-use":
      return "This email is already registered.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/weak-password":
      return "Password is too weak.";

    case "auth/user-not-found":
    case "auth/invalid-credential":
      return "Invalid email or password.";

    case "auth/wrong-password":
      return "Incorrect password.";

    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";

    // Firestore errors
    case "permission-denied":
      return "You don't have permission to perform this action.";

    case "unavailable":
      return "Service temporarily unavailable. Please try again.";

    default:
      return "Something went wrong. Please try again.";
  }
};
