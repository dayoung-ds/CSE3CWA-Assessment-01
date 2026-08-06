export const EMPTY_QUOTE_FORM = {
  customer_name: "",
  cover_type: "Single",
  applicant1_age: "",
  applicant1_cover_history: "",
  applicant2_age: "",
  applicant2_cover_history: "",
  hospital_cover: "",
  extras_cover: "",
  payment_frequency: "Monthly",
  annual_discount: 0,
  notes: "",
};

export default function QuoteForm({
  form,
  onChange,
  onSubmit,
  submitLabel = "Save Quote",
  loading = false,
}) {
  const requiresApplicant2 =
    form.cover_type === "Couple" ||
    form.cover_type === "Family";

  const isYearly = form.payment_frequency === "Yearly";

  function updateField(field, value) {
    onChange({
      ...form,
      [field]: value,
    });
  }

  function handleCoverTypeChange(event) {
    const coverType = event.target.value;

    onChange({
      ...form,
      cover_type: coverType,
      applicant2_age:
        coverType === "Single" ? "" : form.applicant2_age,
      applicant2_cover_history:
        coverType === "Single"
          ? ""
          : form.applicant2_cover_history,
    });
  }

  function handlePaymentFrequencyChange(event) {
    const paymentFrequency = event.target.value;

    onChange({
      ...form,
      payment_frequency: paymentFrequency,
      annual_discount:
        paymentFrequency === "Monthly"
          ? 0
          : form.annual_discount,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>Customer and Cover Details</h2>

        <div className="form-grid">
          <label>
            Customer name
            <input
              type="text"
              value={form.customer_name}
              onChange={(event) =>
                updateField("customer_name", event.target.value)
              }
              required
            />
          </label>

          <label>
            Cover type
            <select
              value={form.cover_type}
              onChange={handleCoverTypeChange}
              required
            >
              <option value="Single">Single</option>
              <option value="Couple">Couple</option>
              <option value="Family">Family</option>
            </select>
          </label>
        </div>
      </div>

      <div className="form-section">
        <h2>Applicant 1</h2>

        <div className="form-grid">
          <label>
            Age
            <input
              type="number"
              min="18"
              max="100"
              step="1"
              value={form.applicant1_age}
              onChange={(event) =>
                updateField(
                  "applicant1_age",
                  event.target.value
                )
              }
              required
            />
          </label>

          <label>
            Hospital cover history
            <select
              value={form.applicant1_cover_history}
              onChange={(event) =>
                updateField(
                  "applicant1_cover_history",
                  event.target.value
                )
              }
              required
            >
              <option value="">Select history</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Not sure">Not sure</option>
            </select>
          </label>
        </div>
      </div>

      {requiresApplicant2 && (
        <div className="form-section">
          <h2>Applicant 2</h2>

          <div className="form-grid">
            <label>
              Age
              <input
                type="number"
                min="18"
                max="100"
                step="1"
                value={form.applicant2_age}
                onChange={(event) =>
                  updateField(
                    "applicant2_age",
                    event.target.value
                  )
                }
                required
              />
            </label>

            <label>
              Hospital cover history
              <select
                value={form.applicant2_cover_history}
                onChange={(event) =>
                  updateField(
                    "applicant2_cover_history",
                    event.target.value
                  )
                }
                required
              >
                <option value="">Select history</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Not sure">
                  Not sure
                </option>
              </select>
            </label>
          </div>
        </div>
      )}

      <div className="form-section">
        <h2>Cover Options</h2>

        <div className="form-grid">
          <label>
            Hospital cover
            <select
              value={form.hospital_cover}
              onChange={(event) =>
                updateField(
                  "hospital_cover",
                  event.target.value
                )
              }
              required
            >
              <option value="">Select hospital cover</option>
              <option value="None">None</option>
              <option value="Basic">Basic</option>
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
            </select>
          </label>

          <label>
            Extras cover
            <select
              value={form.extras_cover}
              onChange={(event) =>
                updateField(
                  "extras_cover",
                  event.target.value
                )
              }
              required
            >
              <option value="">Select extras cover</option>
              <option value="None">None</option>
              <option value="Basic">Basic</option>
              <option value="Standard">Standard</option>
              <option value="Premium">Premium</option>
            </select>
          </label>
        </div>
      </div>

      <div className="form-section">
        <h2>Payment</h2>

        <div className="form-grid">
          <label>
            Payment frequency
            <select
              value={form.payment_frequency}
              onChange={handlePaymentFrequencyChange}
              required
            >
              <option value="Monthly">Monthly</option>
              <option value="Yearly">Yearly</option>
            </select>
          </label>

          {isYearly && (
            <label>
              Annual-payment discount (%)
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={form.annual_discount}
                onChange={(event) =>
                  updateField(
                    "annual_discount",
                    event.target.value
                  )
                }
                required
              />
            </label>
          )}
        </div>
      </div>

      <div className="form-section">
        <label>
          Notes
          <textarea
            rows="4"
            value={form.notes}
            onChange={(event) =>
              updateField("notes", event.target.value)
            }
            placeholder="Optional notes about this quote"
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
