import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024.5.2/v1/currencies/${currency.toLowerCase()}.json`
        );
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const result = await res.json();
        setData(result[currency.toLowerCase()]);
      } catch (err) {
        console.error("Failed to fetch currency data:", err.message);
        setData({});
      }
    }

    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
