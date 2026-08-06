async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.error || `Request failed with status ${response.status}.`
    );

    error.status = response.status;
    error.errors = Array.isArray(data?.errors)
      ? data.errors
      : [error.message];

    throw error;
  }

  return data;
}

export function getQuotes() {
  return requestJson("/api/quotes");
}

export function getQuote(id) {
  return requestJson(`/api/quotes/${id}`);
}

export function createQuote(quote) {
  return requestJson("/api/quotes", {
    method: "POST",
    body: JSON.stringify(quote),
  });
}

export function updateQuote(id, quote) {
  return requestJson(`/api/quotes/${id}`, {
    method: "PUT",
    body: JSON.stringify(quote),
  });
}

export function deleteQuote(id) {
  return requestJson(`/api/quotes/${id}`, {
    method: "DELETE",
  });
}
