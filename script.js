const apiKey = "739e83f695a1227cfcf2cb4e24f370c9";

// DOM elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

// Events
searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// MAIN FUNCTION
async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        alert("Please enter city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            throw new Error(data.message || "City not found");
        }

        // Update UI
        document.getElementById("city").textContent = data.name;
        document.getElementById("temp").textContent = Math.round(data.main.temp) + "°C";
        document.getElementById("humidity").textContent = data.main.humidity + "%";
        document.getElementById("wind").textContent = data.wind.speed + " km/h";
        document.getElementById("condition").textContent = data.weather[0].main;

        // SHOW CARD (IMPORTANT)
        document.getElementById("weatherCard").style.display = "block";

    }

    catch (error) {
        alert("Error: " + error.message);
        console.log(error);
    }
}