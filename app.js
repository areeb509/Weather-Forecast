const apiKey = "2c79c0fc27294fa6ab7153350251409";
const weatherUrl = "https://api.weatherapi.com/v1";

document.getElementById('search-btn').addEventListener('click', getWeather);
document.getElementById('city-input').addEventListener('keyup', function(e){
    if(e.key === 'Enter') getWeather();
});

function getWeather() {
    let city = document.getElementById('city-input').value.trim();
    if(!city) return;

    fetch(`${weatherUrl}/forecast.json?key=${apiKey}&q=${city}&days=5`)
        .then(res => res.json())
        .then(data => {
            document.getElementById('temp').textContent = (data.current?.temp_c ?? '--') + '°C';
            document.getElementById('desc').textContent = (data.current?.condition?.text ?? '--');
            document.getElementById('humidity').textContent = (data.current?.humidity ?? '--') + '%';
            document.getElementById('wind').textContent = (data.current?.wind_kph ?? '--') + ' KMPH';

            let forecastRow = document.getElementById('forecast-row');
            forecastRow.innerHTML = '';

            data.forecast?.forecastday?.slice(1, 5).forEach(day => {
                let card = document.createElement('div');
                card.className = 'forecast-card';
                card.innerHTML = `
                    <div class="forecast-day">${new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}</div>
                    <img src="https:${day.day.condition.icon}" class="forecast-icon" alt="icon" />
                    <div class="forecast-temp">${day.day.maxtemp_c}° / ${day.day.mintemp_c}°C</div>
                    <div class="forecast-desc">${day.day.condition.text}</div>
                `;
                forecastRow.appendChild(card);
            });
        })
        .catch(() => {
            document.getElementById('temp').textContent = '--°C';
            document.getElementById('desc').textContent = '--';
            document.getElementById('humidity').textContent = '--%';
            document.getElementById('wind').textContent = '-- KMPH';
            document.getElementById('forecast-row').innerHTML = '';
        });
}
