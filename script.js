async function getWeather() {

    const city = document.getElementById("cityInput").value;
    const apiKey = "29e6e77c197fd191ed4b669a2981d9e6";   // <-- Put your API key here
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            document.getElementById("weatherResult").innerHTML = `
                <h3>${data.name}</h3>
                <p>🌡 Temperature: ${data.main.temp} °C</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>☁ Condition: ${data.weather[0].description}</p>
            `;
        } else {
            document.getElementById("weatherResult").innerHTML = 
                `<p style="color:red;">City not found!</p>`;
                 setTimeout(() => {
                document.getElementById("weatherResult").innerHTML = "";
            }, 2000);
        }

    } catch (error) {
        document.getElementById("weatherResult").innerHTML = 
            `<p style="color:red;">Error fetching data</p>`;
    }
}
