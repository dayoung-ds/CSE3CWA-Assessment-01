function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
  });
}

export default function QuoteBreakdown({
  quote,
  calculation,
}) {
  if (!quote || !calculation) {
    return null;
  }

  const { breakdown, warnings, explanation } = calculation;
  const isYearly = quote.payment_frequency === "Yearly";
  const hasApplicant2 =
    quote.cover_type === "Couple" ||
    quote.cover_type === "Family";

  return (
    <section className="quote-breakdown">
      <h2>Premium Estimate</h2>

      <div className="summary-grid">
        <div className="summary-card">
          <span>Estimated monthly premium</span>
          <strong>
            {formatMoney(calculation.monthlyPremium)}
          </strong>
        </div>

        <div className="summary-card">
          <span>Yearly premium before discount</span>
          <strong>
            {formatMoney(
              calculation.yearlyBeforeDiscount
            )}
          </strong>
        </div>

        {isYearly && (
          <div className="summary-card">
            <span>Yearly premium after discount</span>
            <strong>
              {formatMoney(
                calculation.yearlyAfterDiscount
              )}
            </strong>
          </div>
        )}
      </div>

      <h3>Cost breakdown</h3>

      <dl className="breakdown-list">
        <div>
          <dt>Hospital premium</dt>
          <dd>{formatMoney(breakdown.hospitalTotal)}</dd>
        </div>

        <div>
          <dt>Extras premium</dt>
          <dd>{formatMoney(breakdown.extrasTotal)}</dd>
        </div>

        <div>
          <dt>Applicant 1 LHC loading</dt>
          <dd>{breakdown.applicant1LhcPercent}%</dd>
        </div>

        {hasApplicant2 && (
          <div>
            <dt>Applicant 2 LHC loading</dt>
            <dd>{breakdown.applicant2LhcPercent}%</dd>
          </div>
        )}

        {quote.cover_type === "Family" && (
          <div>
            <dt>Family upgrade fee</dt>
            <dd>{formatMoney(breakdown.familyFee)}</dd>
          </div>
        )}

        {isYearly && (
          <>
            <div>
              <dt>Annual-payment discount</dt>
              <dd>
                {breakdown.annualDiscountPercent}%
              </dd>
            </div>

            <div>
              <dt>Discount amount</dt>
              <dd>
                {formatMoney(
                  breakdown.annualDiscountAmount
                )}
              </dd>
            </div>
          </>
        )}
      </dl>

      {warnings.length > 0 && (
        <div className="warning-box" role="alert">
          <h3>Warnings</h3>
          <ul>
            {warnings.map((warning, index) => (
              <li key={`${warning}-${index}`}>
                {warning}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="lhc-statement">
        <strong>Important:</strong>{" "}
        {calculation.requiredLhcStatement}
      </div>

      <div className="explanation-sheet">
        <h3>How this quote was calculated</h3>
        <ul>
          {explanation.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
