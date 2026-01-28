const https = require("https");

// Get city from CLI
const city = process.argv[2];

if (!city) {
  console.error("❌ Please provide a city name.");
  console.log('Usage: node index.js "City Name"');
  process.exit(1);
}

// Function to fetch weather data
function getWeather(city) {
  const url = `https://wttr.in/${city}?format=j1`;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const parsedData = JSON.parse(data);
          resolve(parsedData);
        } catch (error) {
          reject("Failed to parse weather data");
        }
      });
    }).on("error", () => {
      reject("Failed to fetch weather data");
    });
  });
}

// Main execution
(async () => {
  try {
    const weatherData = await getWeather(city);

    const current = weatherData.current_condition[0];
    const temp = current.temp_C;
    const description = current.weatherDesc[0].value;

    console.log(
      `🌤️ Weather in ${city}: ${temp}°C, ${description}`
    );
  } catch (error) {
    console.error("❌ Error:", error);
  }
})();
