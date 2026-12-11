"use client";

import { useState, useRef } from "react";
import { Loader2, Send } from "lucide-react";

const topicOptions = [
  "Project Discussion",
  "Professional Collaboration",
  "Learning Collaboration",
  "Feedback & General Inquiry",
];

const initialFormState = {
  name: "",
  email: "",
  topic: topicOptions[0],
  subject: "",
  message: "",
  honeypot: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNativeAutofill(element) {
  if (!element) {
    return false;
  }

  try {
    return element.matches(":autofill") || element.matches(":-webkit-autofill");
  } catch {
    return false;
  }
}

export default function ContactForm() {
  const [form, setForm] = useState(initialFormState);
  const [status, setStatus] = useState(null);
  const [invalidField, setInvalidField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const topicRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);
  const honeypotRef = useRef(null);

  const fieldRefs = {
    name: nameRef,
    email: emailRef,
    topic: topicRef,
    subject: subjectRef,
    message: messageRef,
  };

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (invalidField === name) {
      setInvalidField(null);
    }
    if (status) {
      setStatus(null);
    }
  }

  function handleHoneypotChange(event) {
    if (isNativeAutofill(event.target)) {
      event.target.value = "";
      setForm((current) =>
        current.honeypot === "" ? current : { ...current, honeypot: "" }
      );
      return;
    }

    handleChange(event);
  }

  function reportFieldError(field, message, ref) {
    setInvalidField(field);
    setStatus({ type: "error", message });
    ref?.current?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const topic = form.topic.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name) {
      reportFieldError("name", "Please enter your name.", nameRef);
      return;
    }

    if (name.length < 2) {
      reportFieldError("name", "Name must be at least 2 characters.", nameRef);
      return;
    }

    if (!email || !emailPattern.test(email)) {
      reportFieldError("email", "Please enter a valid email address.", emailRef);
      return;
    }

    if (!topicOptions.includes(topic)) {
      reportFieldError("topic", "Please select a valid inquiry topic.", topicRef);
      return;
    }

    if (!subject) {
      reportFieldError("subject", "Please enter a message subject.", subjectRef);
      return;
    }

    if (subject.length < 3) {
      reportFieldError("subject", "Subject must be at least 3 characters.", subjectRef);
      return;
    }

    if (!message) {
      reportFieldError("message", "Please enter your message.", messageRef);
      return;
    }

    if (message.length < 10) {
      reportFieldError("message", "Message must be at least 10 characters.", messageRef);
      return;
    }

    const honeypotElement = honeypotRef.current;
    const honeypotValue =
      honeypotElement && !isNativeAutofill(honeypotElement)
        ? honeypotElement.value || form.honeypot
        : "";

    setInvalidField(null);
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          topic,
          subject,
          message,
          website: honeypotValue,
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok && payload?.ok) {
        setForm(initialFormState);
        setStatus({
          type: "success",
          message:
            payload.message ||
            "Your message has been sent successfully. Thank you for reaching out!",
        });
        return;
      }

      const apiFields = payload?.error?.fields;
      if (apiFields && typeof apiFields === "object") {
        const firstField = ["name", "email", "topic", "subject", "message"].find(
          (key) => typeof apiFields[key] === "string"
        );
        if (firstField) {
          reportFieldError(
            firstField,
            apiFields[firstField],
            fieldRefs[firstField]
          );
          return;
        }
      }

      setStatus({
        type: "error",
        message:
          payload?.error?.message ||
          "Unable to send your message right now. Please try again later.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      noValidate
    >
      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="contact-name">Your Name</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={invalidField === "name" ? "true" : undefined}
            maxLength={100}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Your Email</label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            value={form.email}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={invalidField === "email" ? "true" : undefined}
            maxLength={254}
            required
          />
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor="contact-topic">Inquiry Topic</label>
          <select
            ref={topicRef}
            id="contact-topic"
            name="topic"
            value={form.topic}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={invalidField === "topic" ? "true" : undefined}
          >
            {topicOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="contact-subject">Subject</label>
          <input
            ref={subjectRef}
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="What would you like to discuss?"
            value={form.subject}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={invalidField === "subject" ? "true" : undefined}
            maxLength={150}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Your Message</label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          placeholder="Write your message here..."
          rows={6}
          value={form.message}
          onChange={handleChange}
          disabled={isSubmitting}
          aria-invalid={invalidField === "message" ? "true" : undefined}
          maxLength={5000}
          required
        />
      </div>

      <div className="action-row">
        <button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2
                size={15}
                style={{ animation: "systemSpin 0.9s linear infinite" }}
                aria-hidden="true"
              />
              Sending Message...
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              Send Message
            </>
          )}
        </button>
      </div>

      {status && (
        <p
          className={`form-status ${status.type === "error" ? "form-status-error" : ""}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
      )}

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          opacity: 0,
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <input
          ref={honeypotRef}
          id="contact-honeypot"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="nope"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          data-bwignore="true"
          data-dashlane-ignore="true"
          data-form-type="other"
          value={form.honeypot}
          onChange={handleHoneypotChange}
        />
      </div>
    </form>
  );
}
