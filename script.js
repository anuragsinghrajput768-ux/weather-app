const apiKey = "160b56165865e35c41c45837556b7c6a";
async function getWeather() {

const city = document.getElementById("city").value;

if(city==="")
{
alert("Please enter city name");
return;
}

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

try{

const response = await fetch(url);

const data = await response.json();

if(data.cod!="200")
{
alert("City not found");
return;
}

document.getElementById("weather").style.display="block";

document.getElementById("temp").innerHTML=
Math.round(data.main.temp)+"°C";

document.getElementById("cityName").innerHTML=
data.name+", "+data.sys.country;

document.getElementById("description").innerHTML=
data.weather[0].description;

document.getElementById("humidity").innerHTML=
data.main.humidity+" %";

document.getElementById("wind").innerHTML=
data.wind.speed+" km/h";

document.getElementById("icon").src=
"https://openweathermap.org/img/wn/"+data.weather[0].icon+"@2x.png";

}

catch(error){

alert("Something went wrong");

}

}