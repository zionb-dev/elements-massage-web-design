import { useState } from "react";
import { useToast } from "./use-toast";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function useSubmitContact() {
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();

  const submit = async (data: ContactFormData) => {
    setIsPending(true);
    
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsPending(false);
        toast({
          title: "Message Sent",
          description: "Thank you for contacting us. We'll be in touch shortly.",
        });
        resolve();
      }, 1500);
    });
  };

  return { submit, isPending };
}
