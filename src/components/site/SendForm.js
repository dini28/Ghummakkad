"use client";

import { useEffect, useRef, useState } from "react";
import { sendForm } from "@/lib/sendForm";
import Button from "./Button";
import Icon from "./Icon";

const problems = {
  off: "This is a design sample, and the form is not connected yet. What you wrote is still here if you want to copy it.",
  invalid: "Check that every box is filled in and your email address is right, then send it again.",
  failed: "Something went wrong on our side. What you wrote is still here, so you can try again.",
};

/**
 * A form that emails the support inbox and says whether it was sent.
 * form is a key in src/lib/sendForm.js. what is the word for it: "message" or "request".
 */
export default function SendForm({ form, what = "message", buttonClass, onSent, children }) {
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);
  const title = useRef(null);

  useEffect(() => {
    if (result) title.current?.focus();
  }, [result]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const element = event.currentTarget;
    setSending(true);
    const status = await sendForm(form, new FormData(element)).catch(() => "failed");
    setSending(false);
    setResult(status);
    if (status === "sent") {
      element.reset();
      onSent?.();
    }
  }

  const sent = result === "sent";

  return (
    <>
      {result && (
        <div className="flex flex-col items-start gap-3">
          <Icon name={sent ? "feature-success" : "info"} size={sent ? 28 : undefined} />
          <h3 ref={title} tabIndex={-1} className="type-h3 outline-none">
            Your {what} was {sent ? "sent" : "not sent"}
          </h3>
          <p className="text-text-muted">{sent ? "We will reply to the email address you gave." : problems[result]}</p>
          <Button kind="secondary" onClick={() => setResult(null)}>
            {sent ? `Send another ${what}` : `Back to my ${what}`}
          </Button>
        </div>
      )}
      {/* Hidden, not removed, so the text is kept */}
      <form onSubmit={handleSubmit} className={result ? "hidden" : "space-y-5"}>
        {children}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Button type="submit" className={buttonClass} disabled={sending}>
          {sending ? "Sending" : `Send ${what}`}
        </Button>
      </form>
    </>
  );
}
