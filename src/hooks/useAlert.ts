import { useState } from "react";

export const useAlert = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  return {
    showAlert,
    setShowAlert,
    alertMessage,
    setAlertMessage,
  };
}
