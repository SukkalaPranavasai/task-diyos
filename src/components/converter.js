import React, { useState } from "react";

const Converter = () => {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("");
  const [toCurrency, setToCurrency] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleConvert = async () => {
    setError("");
    setResult(null);

    if (!amount || amount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    if (!fromCurrency.trim()) {
      setError("Please enter the source currency.");
      return;
    }
    if (!toCurrency.trim()) {
      setError("Please enter the target currency.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://api.apyhub.com/data/convert/currency",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apy-token": "APY0XSF2CRFX405tRP8RxmshDhe0R4FCNGabEw8CL0hawWaMSmprjbAvZbhfTOce5b0mVxoTYi"  
          },
          body: JSON.stringify({
            source: fromCurrency.trim().toUpperCase(),
            target: toCurrency.trim().toUpperCase(),
            amount: "1"     
          })
        }
      );

      const data = await response.json();
      console.log("RAW RESPONSE:", data);

      if (!response.ok) {
        throw new Error(data?.error?.message || "API Error");
      }

      const rate = Number(data.data);          
      const finalValue = rate * Number(amount); 
      
      setResult(finalValue);

    } catch (err) {
      console.log("ERR:", err);
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>Currency Converter</h2>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={styles.input}
      />

      <input
        type="text"
        placeholder="From (e.g., USD)"
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
        style={styles.input}
      />

      <input
        type="text"
        placeholder="To (e.g., INR)"
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleConvert} style={styles.button}>
        Convert
      </button>

      {loading && <p>Converting...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {result !== null && (
        <div style={{ marginTop: "20px" }}>
          <h3>Converted Value:</h3>
          <p>
            {amount} {fromCurrency.toUpperCase()} ={" "}
            <b>{result}</b> {toCurrency.toUpperCase()}
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: "340px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
    fontFamily: "Arial"
  },
  input: {
    width: "95%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #aaa"
  },
  button: {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Converter;