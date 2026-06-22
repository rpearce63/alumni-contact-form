"use client";

import { useState, type FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const initialForm = {
  nameInHighSchool: "",
  presentName: "",
  spousePartnerName: "",
  email: "",
  address: "",
  phone: "",
  additionalInfo: "",
};

export function AlumniContactForm() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        setState("error");
        return;
      }

      setState("success");
      setForm(initialForm);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="success-banner" role="status">
        <h2>Thank you!</h2>
        <p>Your contact information has been saved.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {state === "error" && errorMessage && (
        <div className="error-banner" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="field">
        <label htmlFor="nameInHighSchool">
          Name in High School <span className="hint">(Last Name, First Name)</span>{" "}
          <span className="required" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="nameInHighSchool"
          name="nameInHighSchool"
          type="text"
          placeholder="Smith, John"
          required
          value={form.nameInHighSchool}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="presentName">
          Present Name{" "}
          <span className="required" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="presentName"
          name="presentName"
          type="text"
          autoComplete="name"
          required
          value={form.presentName}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="spousePartnerName">Spouse or Partner&apos;s Name</label>
        <input
          id="spousePartnerName"
          name="spousePartnerName"
          type="text"
          value={form.spousePartnerName}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="email">
          Email{" "}
          <span className="required" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="address">
          Address{" "}
          <span className="required" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="address"
          name="address"
          autoComplete="street-address"
          required
          value={form.address}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="additionalInfo">
          Additional Information You May Want To Share
        </label>
        <textarea
          id="additionalInfo"
          name="additionalInfo"
          value={form.additionalInfo}
          onChange={handleChange}
        />
      </div>

      <button
        className="submit-btn"
        type="submit"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? "Saving…" : "Submit"}
      </button>
    </form>
  );
}
