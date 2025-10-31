const apiKey = "13b84e5e2991d31705362fd7"; // Replace with your key
const apiURL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;

const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");

// Fetch currency data
fetch(apiURL)
  .then((res) => res.json())
  .then((data) => {
    const currencies = Object.keys(data.conversion_rates);
    currencies.forEach((curr) => {
      const option1 = document.createElement("option");
      const option2 = document.createElement("option");
      option1.value = option2.value = curr;
      option1.textContent = option2.textContent = curr;
      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  })
  .catch((err) => {
    result.textContent =
      "⚠️ Failed to fetch currency data. Check API key or internet.";
  });

// Convert button
convertBtn.addEventListener("click", () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = amount.value;

  if (!amt || amt <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${from}`)
    .then((res) => res.json())
    .then((data) => {
      const rate = data.conversion_rates[to];
      const converted = (amt * rate).toFixed(2);
      result.textContent = `${amt} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.textContent = "Error fetching conversion data.";
    });
});
