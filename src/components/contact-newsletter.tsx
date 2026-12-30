"use client";

import { useState, type FormEvent } from "react";

export function ContactNewsletter() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(
      `Please add ${email} to the STEMATIC Real Estate newsletter mailing list.`,
    );

    window.location.href = `mailto:hello@stematicrealestate.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-newsletter-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="contact-newsletter-email">
        Email address
      </label>
      <input
        id="contact-newsletter-email"
        type="email"
        placeholder="Enter your email here*"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button type="submit">
        SUBMIT <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}