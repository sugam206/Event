export function submitToEsewa<T extends { payment_url: string }>(
  payment: T
): void {
  const form = document.createElement("form");

  form.method = "POST";
  form.action = payment.payment_url;

  Object.entries(payment).forEach(([key, value]) => {
    if (key === "payment_url") {
      return;
    }

    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = String(value);

    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}