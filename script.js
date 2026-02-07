function checkNumber() {
  const number = document.getElementById("number").value;
  const resultDiv = document.getElementById("result");

  const apiKey = "YOUR_API_KEY"; // real key বসাও
  const url = `https://apilayer.net/api/validate?access_key=${apiKey}&number=${number}&country_code=IN&format=1`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        resultDiv.innerHTML = "API error: " + data.error.info;
        return;
      }

      resultDiv.innerHTML = `
        <p>Valid: ${data.valid}</p>
        <p>Country: ${data.country_name}</p>
        <p>Operator: ${data.carrier}</p>
        <p>Line Type: ${data.line_type}</p>
      `;
    })
    .catch(err => {
      resultDiv.innerHTML = "Fetch failed";
      console.error(err);
    });
}
