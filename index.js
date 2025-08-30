async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city!");

  const apiKey = "94a6fbcaf92683f638a640df58e40d6c"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("weather").innerText = "❌ City not found!";
      return;
    }

    const condition = data.weather[0].main.toLowerCase();
    const temp = data.main.temp;
    document.getElementById("weather").innerText =
      `${city}: ${condition} 🌡️ ${temp}°C`;

    // Mood Board backgrounds
    if (condition.includes("cloud")) {
      document.body.style.background = "linear-gradient(to bottom, #616161, #9bc5c3)";
    } else if (condition.includes("rain")) {
      document.body.style.background = "linear-gradient(to bottom, #283E51, #485563)";
    } else if (condition.includes("clear")) {
      document.body.style.background = "linear-gradient(to bottom, #56ccf2, #2f80ed)";
    } else if (condition.includes("snow")) {
      document.body.style.background = "linear-gradient(to bottom, #83a4d4, #b6fbff)";
    } else {
      document.body.style.background = "linear-gradient(to bottom, #232526, #414345)";
    }
  } catch (error) {
    document.getElementById("weather").innerText = "⚠️ Error fetching weather!";
  }
}
