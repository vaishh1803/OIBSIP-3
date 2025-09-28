const tempInput = document.getElementById('tempInput');
const convertBtn = document.getElementById('convertBtn');
const result = document.getElementById('result');
const mercury = document.getElementById('mercury');

convertBtn.addEventListener('click', () => {
  const temp = parseFloat(tempInput.value);
  if (isNaN(temp)) {
    result.textContent = "❌ Please enter a valid number!";
    mercury.style.height = '0';
    return;
  }

  const unit = document.querySelector('input[name="unit"]:checked').value;
  let converted = '';

  if (unit === 'Celsius') {
    const f = (temp * 9/5) + 32;
    const k = temp + 273.15;
    converted = `${f.toFixed(2)} °F | ${k.toFixed(2)} K`;
    updateThermometer(temp, -50, 50); // Celsius range for animation
  } else if (unit === 'Fahrenheit') {
    const c = (temp - 32) * 5/9;
    const k = c + 273.15;
    converted = `${c.toFixed(2)} °C | ${k.toFixed(2)} K`;
    updateThermometer(c, -50, 50);
  } else if (unit === 'Kelvin') {
    const c = temp - 273.15;
    const f = (c * 9/5) + 32;
    converted = `${c.toFixed(2)} °C | ${f.toFixed(2)} °F`;
    updateThermometer(c, -50, 50);
  }

  result.textContent = `Converted Temperature: ${converted}`;
});

// Function to animate thermometer and change background
function updateThermometer(celsius, min, max) {
  let percent = ((celsius - min) / (max - min)) * 100;
  if (percent > 100) percent = 100;
  if (percent < 0) percent = 0;
  mercury.style.height = `${percent}%`;

  // Change background color based on temperature
  if (celsius <= 0) {
    document.body.style.background = 'linear-gradient(135deg, #00f, #0ff)';
  } else if (celsius <= 25) {
    document.body.style.background = 'linear-gradient(135deg, #6a11cb, #2575fc)';
  } else {
    document.body.style.background = 'linear-gradient(135deg, #ff416c, #ffb347)';
  }
}
