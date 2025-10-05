// API key for OpenWeatherMap
const apiKey = "bd5e378503939ddaee76f12ad7a97608";

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const weatherInfo = document.getElementById('weatherInfo');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const suggestionsContainer = document.getElementById('suggestions');

// Popular cities for recommendations
const popularCities = [
    'New York', 'London', 'Tokyo', 'Paris', 'Sydney', 
    'Dubai', 'Singapore', 'Rome', 'Berlin', 'Mumbai',
    'Toronto', 'Barcelona', 'Hong Kong', 'Istanbul', 'Moscow'
];

// Event Listeners
searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
});

// Add input event listener for city recommendations
cityInput.addEventListener('input', showCitySuggestions);

// Function to fetch weather data
async function getWeather() {
    const city = cityInput.value.trim();
    
    if (city === '') {
        showError('Please enter a city name');
        return;
    }
    
    try {
        // Clear previous data
        hideError();
        
        // Fetch weather data from API
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                showError('City not found. Please check the spelling and try again.');
            } else {
                showError('An error occurred. Please try again later.');
            }
            weatherInfo.classList.add('d-none');
            return;
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError('Failed to fetch weather data. Please check your connection and try again.');
        weatherInfo.classList.add('d-none');
    }
}

// Function to display weather data
function displayWeather(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    weatherDescription.textContent = data.weather[0].description;
    
    // Set weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    // Set additional weather details
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    
    // Show weather information
    weatherInfo.classList.remove('d-none');
}

// Function to show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('d-none');
}

// Function to hide error message
function hideError() {
    errorMessage.classList.add('d-none');
}

// Optional: Add temperature unit conversion
function convertTemperature(temp, unit) {
    if (unit === 'F') {
        return (temp * 9/5) + 32;
    }
    return temp;
}

// Function to show city suggestions
function showCitySuggestions() {
    const input = cityInput.value.trim().toLowerCase();
    suggestionsContainer.innerHTML = '';
    
    if (input.length < 2) return;
    
    const matchedCities = popularCities.filter(city => 
        city.toLowerCase().includes(input)
    );
    
    if (matchedCities.length > 0) {
        matchedCities.slice(0, 5).forEach(city => {
            const suggestion = document.createElement('div');
            suggestion.className = 'suggestion-item';
            suggestion.textContent = city;
            suggestion.addEventListener('click', () => {
                cityInput.value = city;
                suggestionsContainer.innerHTML = '';
                getWeather();
            });
            suggestionsContainer.appendChild(suggestion);
        });
    }
}