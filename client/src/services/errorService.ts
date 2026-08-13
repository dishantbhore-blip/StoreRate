import axios from "axios";

interface ErrorResponse {
  message?: string;
  errors?: string[];
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ErrorResponse>(error)) {
    if (!error.response) {
      return "Unable to reach StoreRate. Please check your connection and try again.";
    }

    if (error.response.status === 401) {
      return "Your session has expired. Please log in again.";
    }

    if (error.response.status === 403) {
      return "You don't have permission to perform this action.";
    }

    return error.response.data?.errors?.[0] ?? error.response.data?.message ?? fallback;
  }

  return fallback;
}
