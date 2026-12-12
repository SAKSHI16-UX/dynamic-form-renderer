import { useState } from "react";
import type { FormEvent } from "react";
import type { FormField, FormSchema, FormValues } from "../types/form";

type Props = { schema: FormSchema; onSubmit: (values: FormValues) => void };

function validateField(field: FormField, value: string | boolean): string {
  if (field.required && (value === "" || value === false)) return "This field is required.";
  if (field.type === "text" && typeof value === "string") {
    if (field.minLength && value.length > 0 && value.length < field.minLength)
      return `Enter at least ${field.minLength} characters.`;
    if (field.maxLength && value.length > field.maxLength)
      return `Use no more than ${field.maxLength} characters.`;
    if (field.id.toLowerCase().includes("email") && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Enter a valid email address.";
  }
  return "";
}

export default function DynamicForm({ schema, onSubmit }: Props) {
  const initial = Object.fromEntries(schema.fields.map((f) => [f.id, f.type === "checkbox" ? false : ""])) as FormValues;
  const [values, setValues] = useState<FormValues>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function update(id: string, value: string | boolean) {
    setValues((current) => ({ ...current, [id]: value }));
    setErrors((current) => ({ ...current, [id]: "" }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    schema.fields.forEach((field) => {
      const error = validateField(field, values[field.id]);
      if (error) nextErrors[field.id] = error;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onSubmit(values);
      setSubmitted(true);
    }
  }

  if (schema.fields.length === 0) {
    return <div className="state empty" role="status">No fields are configured in this form yet.</div>;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {schema.fields.map((field) => {
        const error = errors[field.id];
        const errorId = `${field.id}-error`;
        return (
          <div className={`field ${field.type === "checkbox" ? "checkbox-field" : ""}`} key={field.id}>
            {field.type === "checkbox" ? (
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={Boolean(values[field.id])}
                  onChange={(e) => update(field.id, e.target.checked)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                />
                <span>{field.label}{field.required ? " *" : ""}</span>
              </label>
            ) : (
              <>
                <label htmlFor={field.id}>{field.label}{field.required ? " *" : ""}</label>
                {field.type === "text" ? (
                  <input
                    id={field.id}
                    type="text"
                    value={String(values[field.id] ?? "")}
                    placeholder={field.placeholder}
                    required={field.required}
                    minLength={field.minLength}
                    maxLength={field.maxLength}
                    onChange={(e) => update(field.id, e.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                  />
                ) : (
                  <select
                    id={field.id}
                    value={String(values[field.id] ?? "")}
                    required={field.required}
                    onChange={(e) => update(field.id, e.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                  >
                    <option value="">{field.placeholder ?? "Select an option"}</option>
                    {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                )}
              </>
            )}
            {error && <small className="error" id={errorId}>{error}</small>}
          </div>
        );
      })}
      <button className="submit-button" type="submit">Submit response</button>
      {submitted && <p className="success" role="status">Your sample response was submitted successfully.</p>}
    </form>
  );
}