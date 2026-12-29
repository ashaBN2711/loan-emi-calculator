
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function calculateEMI(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill in all fields.");
      return;
    }

    if (principal <= 0 || annualRate < 0 || months <= 0) {
      setError("Enter a valid loan amount, interest rate and tenure.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      totalPayment,
      totalInterest,
    });
  }

  function formatCurrency(value) {
    return value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  }

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan payment easily.</p>

      <form onSubmit={calculateEMI}>
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          min="1"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Annual Interest Rate (%)</label>
        <input
          type="number"
          min="0"
          step="any"
          placeholder="Enter interest rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Loan Tenure (Months)</label>
        <input
          type="number"
          min="1"
          max="360"
          placeholder="Enter tenure in months"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
        />

        <button type="submit">Calculate EMI</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>Calculation Results</h2>
          <p>Monthly EMI: <strong>{formatCurrency(result.emi)}</strong></p>
          <p>Total Interest: <strong>{formatCurrency(result.totalInterest)}</strong></p>
          <p>Total Payment: <strong>{formatCurrency(result.totalPayment)}</strong></p>
        </div>
      )}
    </div>
  );
}

export default App;
