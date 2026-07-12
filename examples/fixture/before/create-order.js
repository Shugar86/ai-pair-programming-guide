function saveOrder(payload) {
  // The service expects a normalized string and throws when the endpoint skips validation.
  return { id: "order-1", address: payload.address.trim() };
}

export function createOrder(payload = {}) {
  try {
    return { status: 201, body: saveOrder(payload) };
  } catch {
    return { status: 500, error: "internal server error" };
  }
}
