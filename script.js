const API_KEY = "9cf57c4f31c9dc137690759513354a1d";

const cityInput =
document.getElementById("city-input");

const searchBtn =
document.getElementById("search-btn");

const temp =
document.getElementById("temp");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const pressure =
document.getElementById("pressure");

const cityName =
document.getElementById("city-name");

const weatherIcon =
document.getElementById("weather-icon");

const condition =
document.getElementById("weather-condition");

const feelsLike =
document.getElementById("feels-like");

const visibility =
document.getElementById("visibility");

const sunrise =
document.getElementById("sunrise");

const sunset =
document.getElementById("sunset");

const loader =
document.getElementById("loader");

const errorMessage =
document.getElementById("error-message");

const historyDiv =
document.getElementById("history");

const themeToggle =
document.getElementById("theme-toggle");

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("light");

});

searchBtn.addEventListener(
"click",
()=>{

const city =
cityInput.value.trim();

if(city){

getWeather(city);

}

}
);

async function getWeather(city){

loader.classList.remove("hidden");

errorMessage.textContent="";

try{

const response =
await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);

if(!response.ok){

throw new Error("City Not Found");

}

const data =
await response.json();

renderWeather(data);

saveHistory(city);

}
catch(error){

errorMessage.textContent =
error.message;

}
finally{

loader.classList.add("hidden");

}

}

function renderWeather(data){

cityName.textContent =
`${data.name}, ${data.sys.country}`;

temp.textContent =
`${data.main.temp} °C`;

humidity.textContent =
`${data.main.humidity}%`;

wind.textContent =
`${data.wind.speed} m/s`;

pressure.textContent =
`${data.main.pressure} hPa`;

condition.textContent =
data.weather[0].description;

weatherIcon.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

feelsLike.textContent =
`Feels Like: ${data.main.feels_like} °C`;

visibility.textContent =
`Visibility: ${data.visibility/1000} km`;

sunrise.textContent =
`Sunrise: ${
new Date(
data.sys.sunrise*1000
).toLocaleTimeString()
}`;

sunset.textContent =
`Sunset: ${
new Date(
data.sys.sunset*1000
).toLocaleTimeString()
}`;

}

function saveHistory(city){

let history =

JSON.parse(
localStorage.getItem("history")
) || [];

if(!history.includes(city)){

history.unshift(city);

}

history = history.slice(0,5);

localStorage.setItem(
"history",
JSON.stringify(history)
);

renderHistory();

}

function renderHistory(){

const history =

JSON.parse(
localStorage.getItem("history")
) || [];

historyDiv.innerHTML="";

history.forEach(city=>{

const div =
document.createElement("div");

div.className =
"history-item";

div.textContent =
city;

div.addEventListener(
"click",
()=>{

getWeather(city);

}
);

historyDiv.appendChild(div);

});

}

renderHistory();