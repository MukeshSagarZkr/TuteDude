
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const getWeather = async (city, signal) => {
    if (!API_KEY) {
        throw new Error(
            "OpenWeatherMap API key is missing. Check your .env file."
        );
    }

    const params = new URLSearchParams({
        q: city,
        appid: API_KEY,
        units: "metric"
    });

    const response = await fetch(
        `${BASE_URL}?${params.toString()}`,
        { signal }
    );

    const data = await response.json();

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Invalid API key or API key not activated.");
        }

        if (response.status === 404) {
            throw new Error("City not found. Please enter a valid city.");
        }

        throw new Error(
            data.message || "Unable to retrieve weather information."
        );
    }

    return {
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        pressure: data.main.pressure,
        weather: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset
    };
};
