import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  getQuote,
  updateQuote,
} from "../api/quotesApi";
import QuoteForm, {
  EMPTY_QUOTE_FORM,
} from "../components/QuoteForm";
import ValidationMessage from "../components/ValidationMessage";
import {
  prepareQuotePayload,
  validateQuoteForm,
} from "../validation/quoteFormValidation";

export default function EditQuotePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    ...EMPTY_QUOTE_FORM,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    async function loadQuote() {
      try {
        setLoading(true);
        setErrors([]);

        const data = await getQuote(id);
        const quote = data.quote;

        setForm({
          customer_name: quote.customer_name,
          cover_type: quote.cover_type,
          applicant1_age: quote.applicant1_age,
          applicant1_cover_history:
            quote.applicant1_cover_history,
          applicant2_age:
            quote.applicant2_age ?? "",
          applicant2_cover_history:
            quote.applicant2_cover_history ?? "",
          hospital_cover: quote.hospital_cover,
          extras_cover: quote.extras_cover,
          payment_frequency: quote.payment_frequency,
          annual_discount: quote.annual_discount,
          notes: quote.notes ?? "",
        });
      } catch (error) {
        setErrors(error.errors || [error.message]);
      } finally {
        setLoading(false);
      }
    }

    loadQuote();
  }, [id]);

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

      await updateQuote(id, payload);
      navigate(`/quotes/${id}`);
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

  if (loading) {
    return (
      <main className="page">
        <p>Loading quote...</p>
      </main>
    );
  }

  return (
    <main className="page narrow-page">
      <div className="page-header">
        <div>
          <h1>Edit Quote</h1>
          <p>Update the quote information.</p>
        </div>

        <Link to={`/quotes/${id}`}>Cancel</Link>
      </div>

      <ValidationMessage errors={errors} />

      <QuoteForm
        form={form}
        onChange={handleFormChange}
        onSubmit={handleSubmit}
        submitLabel="Update Quote"
        loading={saving}
      />
    </main>
  );
}
