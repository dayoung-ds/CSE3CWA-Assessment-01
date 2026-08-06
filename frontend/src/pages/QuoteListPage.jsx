import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteQuote,
  getQuotes,
} from "../api/quotesApi";
import ValidationMessage from "../components/ValidationMessage";

export default function QuoteListPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [errors, setErrors] = useState([]);

  const loadQuotes = useCallback(async () => {
    try {
      setLoading(true);
      setErrors([]);

      const data = await getQuotes();
      setQuotes(data);
    } catch (error) {
      setErrors(error.errors || [error.message]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuotes();
  }, [loadQuotes]);

  async function handleDelete(id, customerName) {
    const confirmed = window.confirm(
      `Delete the quote for ${customerName}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);
      setErrors([]);

      await deleteQuote(id);
      await loadQuotes();
    } catch (error) {
      setErrors(error.errors || [error.message]);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>Health Insurance Quotes</h1>
          <p>
            Create and manage private health insurance
            estimates.
          </p>
        </div>

        <Link className="button-link" to="/quotes/new">
          Create Quote
        </Link>
      </div>

      <ValidationMessage errors={errors} />

      {loading && <p>Loading quotes...</p>}

      {!loading && quotes.length === 0 && (
        <div className="empty-state">
          <h2>No quotes yet</h2>
          <p>Create your first health cover quote.</p>
        </div>
      )}

      {!loading && quotes.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Cover type</th>
                <th>Hospital</th>
                <th>Extras</th>
                <th>Payment</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id}>
                  <td>{quote.customer_name}</td>
                  <td>{quote.cover_type}</td>
                  <td>{quote.hospital_cover}</td>
                  <td>{quote.extras_cover}</td>
                  <td>{quote.payment_frequency}</td>
                  <td>
                    {new Date(
                      quote.created_at
                    ).toLocaleString("en-AU")}
                  </td>
                  <td className="table-actions">
                    <Link to={`/quotes/${quote.id}`}>
                      View
                    </Link>

                    <Link to={`/quotes/${quote.id}/edit`}>
                      Edit
                    </Link>

                    <button
                      type="button"
                      className="text-button danger"
                      disabled={deletingId === quote.id}
                      onClick={() =>
                        handleDelete(
                          quote.id,
                          quote.customer_name
                        )
                      }
                    >
                      {deletingId === quote.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
