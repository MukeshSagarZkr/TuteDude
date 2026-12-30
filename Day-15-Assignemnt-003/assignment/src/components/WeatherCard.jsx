
const WeatherCard = ({ weather }) => {
    if (!weather) return null;

    const iconUrl =
        `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

    return (
        <div className="weather-card">
            <h2>
                {weather.city}, {weather.country}
            </h2>

            <img src={iconUrl} alt={weather.description} />

            <h1>{weather.temperature}°C</h1>

            <h3>{weather.weather}</h3>
            <p>{weather.description}</p>

            <div className="weather-details">
                <p>Feels Like: {weather.feelsLike}°C</p>
                <p>Humidity: {weather.humidity}%</p>
                <p>Wind Speed: {weather.windSpeed} m/s</p>
                <p>Pressure: {weather.pressure} hPa</p>
            </div>
        </div>
    );
};

export default WeatherCard;
