async function fetchBitcoinPrices() {
  const response = await fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7');
  const data = await response.json();
  const prices = data.prices.map(p => ({ x: new Date(p[0]), y: p[1] }));

  const ctx = document.getElementById('priceChart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      datasets: [{
        label: 'Bitcoin Fiyatı (USD)',
        data: prices,
        borderColor: 'rgb(75, 192, 192)',
        fill: false,
      }]
    },
    options: {
      parsing: {
        xAxisKey: 'x',
        yAxisKey: 'y'
      },
      scales: {
        x: { type: 'time', time: { unit: 'day' } },
        y: { beginAtZero: false }
      }
    }
  });
}

fetchBitcoinPrices();
