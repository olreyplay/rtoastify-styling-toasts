import React from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const showSuccess = () => {
    toast.success("Profile updated successfully!", {
      theme: "colored",
    });
  };

  const showError = () => {
    toast.error("Failed to save changes. Try again.", {
      theme: "colored",
    });
  };

  const showInfo = () => {
    toast("New version available.", {
      theme: "dark",
      style: {
        background: "#1f2933",
        color: "#ffffff",
      },
    });
  };

  return (
    <div>
      <button onClick={showSuccess}>Show Success</button>
      <button onClick={showError}>Show Error</button>
      <button onClick={showInfo}>Show Info</button>

      <ToastContainer />
    </div>
  );
}

export default App;
