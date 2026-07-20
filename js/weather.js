/*=========================================
      TECHNOVA WEATHER APP
=========================================*/

const API_KEY = "0eddc7b79f2c46f359057b2bd99cb47b";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const clouds = document.getElementById("clouds");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

/*==========================
        SEARCH
==========================*/

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city name.");

        return;

    }

    getWeather(city);

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});

/*==========================
      FETCH WEATHER
==========================*/

async function getWeather(city){

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try{

        searchBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i>';

        searchBtn.disabled = true;

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City not found.");

        }

        const data = await response.json();

        updateWeather(data);

    }

    catch(error){

        alert(error.message);

    }

    finally{

        searchBtn.innerHTML =
        '<i class="fa-solid fa-magnifying-glass"></i> Search';

        searchBtn.disabled = false;

    }

}

/*==========================
      UPDATE UI
==========================*/

function updateWeather(data){

    cityName.textContent = data.name;

    country.textContent = data.sys.country;

    temperature.textContent =
    Math.round(data.main.temp)+"°C";

    weatherCondition.textContent =
    capitalize(data.weather[0].description);

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    feelsLike.textContent =
    Math.round(data.main.feels_like)+"°C";

    humidity.textContent =
    data.main.humidity+"%";

    windSpeed.textContent =
    data.wind.speed+" m/s";

    visibility.textContent =
    (data.visibility/1000).toFixed(1)+" km";

    pressure.textContent =
    data.main.pressure+" hPa";

    clouds.textContent =
    data.clouds.all+"%";

    sunrise.textContent =
    convertTime(data.sys.sunrise);

    sunset.textContent =
    convertTime(data.sys.sunset);

}

/*==========================
      FORMAT TIME
==========================*/

function convertTime(time){

    const date = new Date(time*1000);

    return date.toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

/*==========================
      CAPITALIZE
==========================*/

function capitalize(text){

    return text.replace(/\b\w/g,function(char){

        return char.toUpperCase();

    });

}

/*==========================
      DEFAULT CITY
==========================*/

window.addEventListener("load",()=>{

    getWeather("Delhi");

});