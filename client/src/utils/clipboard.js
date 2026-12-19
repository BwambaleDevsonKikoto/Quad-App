import { toast } from "react-toastify";
export const handleCopy = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Text copied to clipboard", {
      autoClose: 1000,
      progress: false,
    });
  } catch (error) {
    toast.error("Tect copying failed", {
      autoClose: 1000,
      progress: false,
    });
  }
};
