/**
 * @fileoverview Booking form section — validated with Zod for robust input validation.
 * Displays interactive fields and switches to a success screen only after the
 * server confirms the Telegram notification. Submissions are sent to the
 * server-side `/api/telegram-notify` endpoint so the bot token never reaches
 * the browser.
 */

import { useReducer, useState, type FormEvent } from "react";
import { z } from "zod";
import { useSite } from "../../context/SiteContext";

/**
 * Zod schema for trial booking request.
 */
const bookingSchema = z.object({
  student: z.string().trim().min(1, "Student name is required"),
  parent: z.string().trim().min(1, "Parent name is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone / WhatsApp is required")
    .regex(/^[\d+\-]+$/, "Phone must contain only digits, + and -"),
  grade: z.string().optional(),
  experience: z.string().optional(),
  time: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

/** Shared initial values — used for both the first render and the reset action. */
const INITIAL_FORM: BookingFormData = {
  student: "",
  parent: "",
  phone: "",
  grade: "2nd year — secondary",
  experience: "None — first time coding",
  time: "Afternoon (3 – 6 PM)",
  message: "",
};

type FormAction =
  | { type: "field"; name: keyof BookingFormData; value: string }
  | { type: "reset" };

/** Reducer keeps every field update as a functional, independent transition. */
function formReducer(
  state: BookingFormData,
  action: FormAction,
): BookingFormData {
  switch (action.type) {
    case "field":
      return { ...state, [action.name]: action.value };
    case "reset":
      return INITIAL_FORM;
  }
}



/**
 * Booking component.
 */
export default function Booking() {
  const { t, lang } = useSite();

  const [formData, dispatch] = useReducer(formReducer, INITIAL_FORM);

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate with Zod safeParse
    const result = bookingSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const phoneIssue = fieldErrors.phone?.[0];
      const isPhoneRegexError =
        typeof phoneIssue === "string" &&
        phoneIssue.includes("only digits");
      setError(t(isPhoneRegexError ? "form_phone_invalid" : "form_err"));
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/telegram-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student: formData.student,
          parent: formData.parent,
          phone: formData.phone,
          grade: formData.grade,
          experience: formData.experience,
          time: formData.time,
          message: formData.message,
          lang,
          submittedAt: new Date().toISOString(),
        }),
      });

      const body = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || body?.success !== true) {
        throw new Error(body?.message || "Failed to submit the booking request.");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Booking submission failed:", err);
      setError(t("form_submit_error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    dispatch({ type: "reset" });
    setError(null);
    setSubmitted(false);
    setIsSubmitting(false);
  };

  return (
    <section className="section booking" data-od-id="booking" id="booking">
      <div className="container">
        <div className="section-head centered reveal">
          <p className="eyebrow eyebrow-center">{t("book_eyebrow")}</p>
          <h2 className="h2">{t("book_h2")}</h2>
          <p className="lead">{t("book_p")}</p>
        </div>
        <div className="card book-card reveal" data-od-id="booking-form">
          {!submitted ? (
            <form id="trialForm" noValidate onSubmit={handleSubmit}>
              <div className="book-grid">
                <div className="field">
                  <label htmlFor="f-student">{t("f_student")}</label>
                  <input
                    className="input"
                    id="f-student"
                    name="student"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={t("ph_name")}
                    value={formData.student}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "student",
                        value: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-parent">{t("f_parent")}</label>
                  <input
                    className="input"
                    id="f-parent"
                    name="parent"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={t("ph_parent")}
                    value={formData.parent}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "parent",
                        value: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-phone">{t("f_phone")}</label>
                  <input
                    className="input"
                    id="f-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder={t("ph_phone")}
                    pattern="[\d+\-]+"
                    inputMode="tel"
                    title={t("form_phone_invalid")}
                    value={formData.phone}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "phone",
                        value: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-grade">{t("f_grade")}</label>
                  <select
                    className="select"
                    id="f-grade"
                    name="grade"
                    value={formData.grade}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "grade",
                        value: e.target.value,
                      })
                    }
                  >
                    <option value="1st year — secondary">
                      {t("grade_y1")}
                    </option>
                    <option value="2nd year — secondary">
                      {t("grade_y2")}
                    </option>
                    <option value="3rd year — secondary">
                      {t("grade_y3")}
                    </option>
                    <option value="Other">{t("grade_other")}</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-exp">{t("f_exp")}</label>
                  <select
                    className="select"
                    id="f-exp"
                    name="experience"
                    value={formData.experience}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "experience",
                        value: e.target.value,
                      })
                    }
                  >
                    <option value="None — first time coding">
                      {t("exp_opt0")}
                    </option>
                    <option value="A little experience">{t("exp_opt1")}</option>
                    <option value="Comfortable with basics">
                      {t("exp_opt2")}
                    </option>
                    <option value="Some projects">{t("exp_opt3")}</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-time">{t("f_time")}</label>
                  <select
                    className="select"
                    id="f-time"
                    name="time"
                    value={formData.time}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "time",
                        value: e.target.value,
                      })
                    }
                  >
                    <option value="Afternoon (3 – 6 PM)">
                      {t("time_opt1")}
                    </option>
                    <option value="Evening (6 – 9 PM)">{t("time_opt2")}</option>
                    <option value="Weekend">{t("time_opt3")}</option>
                    <option value="Flexible">{t("time_opt4")}</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="f-msg">{t("f_msg")}</label>
                  <textarea
                    className="textarea"
                    id="f-msg"
                    name="message"
                    placeholder={t("ph_msg")}
                    value={formData.message}
                    onChange={(e) =>
                      dispatch({
                        type: "field",
                        name: "message",
                        value: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <button
                className="btn btn-primary btn-lg book-submit"
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? t("book_submitting") : t("book_submit")}
              </button>
              {error ? (
                <p
                  className="form-note"
                  id="formErr"
                  style={{ color: "var(--accent)" }}
                >
                  {error}
                </p>
              ) : null}
              <p className="form-note">{t("form_note")}</p>
            </form>
          ) : (
            <div
              className="book-success show"
              id="bookSuccess"
              data-od-id="booking-success"
            >
              <div className="success-mark">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M4.5 12.5 10 18 19.5 6.5" />
                </svg>
              </div>
              <h2>{t("success_h")}</h2>
              <p>{t("success_p")}</p>
              <button
                className="btn btn-secondary"
                type="button"
                id="resetForm"
                onClick={handleReset}
              >
                {t("success_again")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
