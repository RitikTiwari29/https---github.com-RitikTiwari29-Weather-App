
function getWeather() {
    const apiKey = "5e184ed39c9117f37d31559e619a7cd9";
    const city = document.getElementById("city").value;

    if (!city) {
        alert("Enter a city name");
        return;
    }

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    const forcastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;


    fetch(weatherUrl)
        .then(response => response.json())
        .then(data => {
            displayWeather(data)
        })
        .catch(error => {
            console.error('Error fetching the current weather data:', error)
            alert('Error fetching the current weather data.Please try again');

        })

    fetch(forcastUrl)
        .then(response => response.json())
        .then(data => {
            displayHourlyForcast(data.list)
        })
        .catch(error => {
            console.error('Error fetching the forcast weatherdata:', error)
            alert('Error fetching the hourly forcast data.Please try again');

        })

    function displayWeather(data) {
    const tempDivInfo = document.getElementById("temp-div");
    const weatherDivInfo = document.getElementById("weather-info");
    const weatherIcon = document.getElementById("weather-Icon");
    const hourlyForcast = document.getElementById("hourly-forcast");

    console.log(data);

    // clear previous content
    weatherDivInfo.innerHTML = '';
    hourlyForcast.innerHTML = '';
    tempDivInfo.innerHTML = '';

    if (data.cod === "404") {
        weatherDivInfo.innerHTML = `<p>${data.message}</p>`;
    } else {
        const description = data.weather[0].description;
        const cityName = data.name;
        const temperature = Math.round(data.main.temp); // already in °C
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        const temperatureHTML = `<p>${temperature}°C</p>`;
        const weatherHTML = `<p>${cityName}</p><p>${description}</p>`;

        tempDivInfo.innerHTML = temperatureHTML;
        weatherDivInfo.innerHTML = weatherHTML;
        weatherIcon.src = iconUrl;   
        weatherIcon.alt = description;
    }
}
             

        } 





function displayHourlyForcast(hourlydata) {
     const hourlyForcastDiv = document.getElementById('hourly-forcast');

     const next24Hours = hourlydata.slice(0,8);
     console.log(next24Hours);
     

      next24Hours.forEach(item =>{
        const dateTime = new Date(item.dt* 1000);
        const hours = dateTime.getHours();
        const temperature = Math.round(item.main.temp  );
        const iconCode = item.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const hourlyItemHtml = `
        <div class = 'hourly-item'> <span>${hours}:00</span>
        <img src = "${iconUrl}" alt = "Hourly Weather Icon">
 
        <span>${temperature}°C</span>
        </div>`

        hourlyForcastDiv.innerHTML += hourlyItemHtml

      })     
     

    
   }




