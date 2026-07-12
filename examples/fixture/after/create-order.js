function saveOrder(payload) {
  return { id: "order-1", address: payload.address.trim() };
}

export function createOrder(payload = {}) {
  if (typeof payload.address !== "string" || payload.address.trim() === "") {
    return { status: 400, error: "address is required" };
  }

  try {
    return { status: 201, body: saveOrder(payload) };
  } catch {
    return { status: 500, error: "internal server error" };
  }
}
