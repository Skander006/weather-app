let apiKey = "f5233e71f3c7673de9ee5bb31d11c037";

let cityInput = document.getElementById("cityInput");
let form = document.querySelector("form");
let errorDiv = document.getElementById("error-div");
let resultDiv = document.getElementById("result-div");

form.addEventListener("submit", async (e)=>{
    e.preventDefault();
    const city = cityInput.value.trim();

    if (city === "") return;

    errorDiv.innerHTML = "";
    resultDiv.innerHTML = "";

    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=eng`
        );

        if (!response.ok){
            throw new Error("City not found!");
        } 
        
        const data = await response.json();
        
        displayWeather(data);
    } catch(err){
        errorDiv.textContent = err.message;
    }
    cityInput.value = "";
});

function displayWeather(data) {
  const { name } = data;
  const { temp } = data.main;
  const { description, icon } = data.weather[0];
  loadWeatherParticles(description);

  resultDiv.innerHTML = `
    <h2>${name}</h2>
    <p><strong>${Math.round(temp)}°C</strong> – ${description}</p>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
  `;
}

function loadWeatherParticles(condition) {
      let config = {};

      switch (condition) {
        case "Snow":
          config = {
            particles: {
              number: { value: 200 },
              color: { value: "#ffffff" },
              shape: { type: "circle" },
              opacity: { value: 0.7 },
              size: { value: 4 },
              move: {
                enable: true,
                speed: 2,
                direction: "bottom",
                straight: false
              }
            }
          };
          break;

        case "Rain":
          config = {
            particles: {
              number: { value: 300 },
              color: { value: "#9ecfff" },
              shape: { type: "edge" },
              opacity: { value: 0.4 },
              size: { value: 2, random: true },
              move: {
                enable: true,
                speed: 20,
                direction: "bottom",
                straight: true
              }
            }
          };
          break;

        case "Clear":
          config = {
            particles: {
              number: { value: 50 },
              color: { value: "#fdd835" },
              shape: { type: "circle" },
              opacity: { value: 0.2 },
              size: { value: 3 },
              move: {
                enable: true,
                speed: 0.5,
                direction: "top",
                straight: false
              }
            }
          };
          break;

        default:
          config = {
            particles: {
              number: { value: 100 },
              color: { value: "#cccccc" },
              shape: { type: "circle" },
              opacity: { value: 0.3 },
              size: { value: 10 },
              move: {
                enable: true,
                speed: 1,
                direction: "top",
                straight: false
              }
            }
          };
      }

      particlesJS("particles-js", config);
}
