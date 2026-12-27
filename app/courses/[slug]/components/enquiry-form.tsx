"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const field =
  "w-full rounded-lg border border-watney/30 bg-white text-base text-black placeholder:text-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-watney-blue-primary";

const post = (url: string, body: string) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

/** Sends through the same endpoints as the contact page. */
export default function EnquiryForm({ programmeTitle }: { programmeTitle: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle"
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const body = JSON.stringify({
      ...Object.fromEntries(new FormData(form)),
      subject: `Course enquiry: ${programmeTitle}`,
    });

    setStatus("sending");
    try {
      const response = await post("/api/send-email", body);
      if (!response.ok) throw new Error(`Enquiry failed: ${response.status}`);
      setStatus("sent");
      form.reset();
      // The enquiry has arrived; a failed confirmation email is not an error
      // the visitor should have to act on.
      post("/api/send-email-user", body).catch(console.error);
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-watney/20 bg-white p-6 lg:p-8"
    >
      <div>
        <label htmlFor="enquiry-name" className="mb-2 block font-medium text-black">
          Full Name
        </label>
        <Input id="enquiry-name" name="name" autoComplete="name" required className={`${field} h-11`} />
      </div>
      <div>
        <label htmlFor="enquiry-email" className="mb-2 block font-medium text-black">
          Email Address
        </label>
        <Input id="enquiry-email" name="email" type="email" autoComplete="email" required className={`${field} h-11`} />
      </div>
      <div>
        <label htmlFor="enquiry-message" className="mb-2 block font-medium text-black">
          Your Message
        </label>
        <textarea id="enquiry-message" name="message" rows={4} required className={`${field} px-3 py-2`} />
      </div>
      <Button type="submit" disabled={status === "sending"} className="h-12 w-full text-base font-bold">
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </Button>
      <p role="status" className="text-black empty:hidden">
        {status === "sent" && "Thank you. Your enquiry has been sent."}
        {status === "failed" &&
          "Your enquiry could not be sent. Please try again or use our contact page."}
      </p>
    </form>
  );
}
