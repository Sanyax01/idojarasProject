import './style.css';
import 'bootstrap/dist/css/bootstrap.css';

const API_URL = '/forecast.json';

async function init(){
const response = await fetch(API_URL);
const Idojaras = await response.json();

for (const card of Idojaras) {
  const cardElement = document.createElement('div');
  cardElement.classList.add('col-sm-2', 'col-md-6', 'col-lg-4');
  const weather = document.createElement('div');
  weather.textContent = card.weather;
  cardElement.appendChild(weather);
  const temperature = document.createElement('div');
  temperature.textContent = card.temperature;
  cardElement.appendChild(temperature);
  const wind = document.createElement('div');
  wind.textContent = card.wind;
  cardElement.appendChild(wind);

  document.getElementById('roww').appendChild(cardElement);
}

}
init();