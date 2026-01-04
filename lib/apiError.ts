import { ErrorResponse } from "@/src/interface/team/interface";
import { Dispatch, SetStateAction } from "react";

export const apiError = (
  error: unknown,
  setGeneralError: Dispatch<SetStateAction<string | null>>
) => {
  const err = error as ErrorResponse;

  if (err.data) {
    console.log(err);
    if (err.data.message) {
      setGeneralError(err.data.message);
    } else if (err.data.errors) {
      const validationMessages = Object.values(err.data.errors).join(", ");
      setGeneralError(validationMessages);
    } else {
      setGeneralError("An unexpected error occurred. Please try again.");
    }
  } else {
    setGeneralError(
      `Unable to connect to the server. Please check your internet connection and try again. ${err}`
    );
  }
};

export const apiMainError = (
  error: unknown,
  setMessage: (message: string, isSuccess: boolean) => void
) => {
  const err = error as ErrorResponse;

  if (err.data) {
    if (err.data.message) {
      setMessage(err.data.message, false);
    } else if (err.data.errors) {
      const validationMessages = Object.values(err.data.errors).join(", ");
      setMessage(validationMessages, false);
    } else {
      setMessage("An unexpected error occurred. Please try again.", false);
    }
  } else {
    setMessage(
      "Unable to connect to the server. Please check your internet connection and try again.",
      false
    );
  }
};
