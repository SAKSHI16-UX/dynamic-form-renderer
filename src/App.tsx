import { useEffect, useState } from "react";
import DynamicForm from "./components/DynamicForm";
import sampleForm from "./data/sampleForm.json";
import type { FormSchema, FormValues } from "./types/form";
import "./styles.css";

type LoadState = "loading" | "ready" | "error";

export default function App() {
  const [state, setState] = useState<LoadState>("loading");
  const [schema, setSchema] = useState<FormSchema | null>(null);
  const [result, setResult] = useState<FormValues | null>(null);

  useEffect(() => {
    // Simulated asynchronous JSON loading for the assessment prototype.
    const timer = window.setTimeout(() => {
      try {
        const data = sampleForm as FormSchema;
        if (!data.title || !Array.isArray(data.fields)) throw new Error("Invalid form schema");
        setSchema(data);
        setState("ready");
      } catch {
        setState("error");
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">DF</div>
        <div><strong>Form Studio</strong><span>JSON-powered form renderer</span></div>
        <span className="demo-badge">DEMO</span>
      </header>

      <section className="intro">
        <p className="eyebrow">FRONTEND DEVELOPMENT · FE-009</p>
        <h1>Dynamic Form Renderer</h1>
        <p>Turn a simple JSON schema into an accessible, reusable form.</p>
      </section>

      <section className="content-grid">
        <article className="form-card">
          {state === "loading" && <div className="state" role="status"><span className="spinner" /> Loading form configuration…</div>}
          {state === "error" && <div className="state error-state" role="alert">Unable to load the form. Please check the JSON configuration and refresh.</div>}
          {state === "ready" && schema && (
            <>
              <div className="card-heading">
                <div><p className="eyebrow">SAMPLE FORM</p><h2>{schema.title}</h2><p>{schema.description}</p></div>
                <span className="field-count">{schema.fields.length} fields</span>
              </div>
              <DynamicForm schema={schema} onSubmit={setResult} />
            </>
          )}
        </article>
        <aside className="info-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h3>One schema. Multiple field types.</h3>
          <p>The renderer reads each field definition and selects the matching input component.</p>
          <div className="type-list"><span>01 <b>Text input</b></span><span>02 <b>Select menu</b></span><span>03 <b>Checkbox</b></span></div>
          <div className="privacy-note">Fictional sample data only. No real company integration or backend is used.</div>
        </aside>
      </section>

      {result && (
        <section className="result-card">
          <div><p className="eyebrow">LOCAL DEMO RESULT</p><h3>Submitted values</h3></div>
          <pre>{JSON.stringify(result, null, 2)}</pre>
          <button className="secondary-button" onClick={() => setResult(null)}>Dismiss result</button>
        </section>
      )}
      <footer>FE-009 · Dynamic Form Renderer <span>Built with React + TypeScript</span></footer>
    </main>
  );
}