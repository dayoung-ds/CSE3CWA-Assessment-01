import { useEffect, useState } from "react";
import {
  Link,
  useParams,
} from "react-router-dom";
import { getQuote } from "../api/quotesApi";
import QuoteBreakdown from "../components/QuoteBreakdown";
import ValidationMessage from "../components/ValidationMessage";

export default function QuoteDetailPage() {
  const { id } = useParams();

  const [quote, setQuote] = useState(null);
  const [calculation, setCalculation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    async function loadQuote() {
      try {
        setLoading(true);
        setErrors([]);

        const data = await getQuote(id);

        setQuote(data.quote);
        setCalculation(data.calculation);
      } catch (error) {
        setErrors(error.errors || [error.message]);
      } finally {
        setLoading(false);
      }
    }

    loadQuote();
  }, [id]);

  if (loading) {
    return (
      <main className="page">
        <p>Loading quote...</p>
      </main>
    );
  }

  if (errors.length > 0) {
    return (
      <main className="page">
        <ValidationMessage errors={errors} />
        <Link to="/">Back to quotes</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>{quote.customer_name}</h1>
          <p>
            {quote.cover_type} cover quote #{quote.id}
          </p>
        </div>

        <div className="page-actions">
          <Link to={`/quotes/${quote.id}/edit`}>
            Edit Quote
          </Link>
          <Link to="/">Back to quotes</Link>
        </div>
      </div>

      <section className="quote-details">
        <h2>Quote details</h2>

        <dl className="breakdown-list">
          <div>
            <dt>Cover type</dt>
            <dd>{quote.cover_type}</dd>
          </div>

          <div>
            <dt>Applicant 1</dt>
            <dd>
              Age {quote.applicant1_age},{" "}
              {quote.applicant1_cover_history}
            </dd>
          </div>

          {quote.cover_type !== "Single" && (
            <div>
              <dt>Applicant 2</dt>
              <dd>
                Age {quote.applicant2_age},{" "}
                {quote.applicant2_cover_history}
              </dd>
            </div>
          )}

          <div>
            <dt>Hospital cover</dt>
            <dd>{quote.hospital_cover}</dd>
          </div>

          <div>
            <dt>Extras cover</dt>
            <dd>{quote.extras_cover}</dd>
          </div>

          <div>
            <dt>Payment frequency</dt>
            <dd>{quote.payment_frequency}</dd>
          </div>

          {quote.payment_frequency === "Yearly" && (
            <div>
              <dt>Annual-payment discount</dt>
              <dd>{quote.annual_discount}%</dd>
            </div>
          )}

          <div>
            <dt>Notes</dt>
            <dd>{quote.notes || "No notes provided."}</dd>
          </div>
        </dl>
      </section>

      <QuoteBreakdown
        quote={quote}
        calculation={calculation}
      />
    </main>
  );
}
