export default function ValidationMessage({
  errors = [],
  message = "",
  type = "error",
}) {
  if (!message && errors.length === 0) {
    return null;
  }

  return (
    <div
      className={`validation-message ${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      {message && <p>{message}</p>}

      {errors.length > 0 && (
        <ul>
          {errors.map((error, index) => (
            <li key={`${error}-${index}`}>{error}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
