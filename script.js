
function searchCar() {
  const query = document.getElementById('carQuery').value;
  const results = document.getElementById('results');
  results.innerHTML = '<p>Searching for: <strong>' + query + '</strong>...</p>';
  
  // Simulated AI response
  setTimeout(() => {
    results.innerHTML += `<div>
      <h3>Results for "${query}"</h3>
      <ul>
        <li><a href="https://example.com/car1" target="_blank">2015 Pink Bentley - $89,000</a></li>
        <li><a href="https://example.com/car2" target="_blank">2015 Pink Bentley GT - $95,500</a></li>
        <li><a href="https://example.com/car3" target="_blank">2015 Pink Bentley Custom - $99,999</a></li>
      </ul>
    </div>`;
  }, 2000);
}
