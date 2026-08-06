import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { createQuote } from "../api/quotesApi";
import QuoteForm, {
  EMPTY_QUOTE_FORM,
} from "../components/QuoteForm";
import ValidationMessage from "../components/ValidationMessage";
import {
  prepareQuotePayload,
  validateQuoteForm,
} from "../validation/quoteFormValidation";

export default function CreateQuotePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    ...EMPTY_QUOTE_FORM,
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState([]);

  function handleFormChange(updatedForm) {
    setForm(updatedForm);

    if (errors.length > 0) {
      setErrors([]);
    }
  }

  async function handleSubmit() {
    const validationErrors = validateQuoteForm(form);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    try {
      setSaving(true);
      setErrors([]);

      const payload = prepareQuotePayload(form);
      const data = await createQuote(payload);

      navigate(`/quotes/${data.quote.id}`);
    } catch (error) {
      setErrors(error.errors || [error.message]);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page narrow-page">
      <div className="page-header">
        <div>
          <h1>Create Quote</h1>
          <p>Enter the customer and cover details.</p>
        </div>

        <Link to="/">Back to quotes</Link>
      </div>

      <ValidationMessage errors={errors} />

      <QuoteForm
        form={form}
        onChange={handleFormChange}
        onSubmit={handleSubmit}
        submitLabel="Create Quote"
        loading={saving}
      />
    </main>
  );
}
