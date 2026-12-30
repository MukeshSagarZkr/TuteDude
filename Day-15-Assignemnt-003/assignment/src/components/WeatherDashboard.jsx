import React, { useCallback, useEffect, useState } from "react";
import { getWeather } from "../services/weatherService";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";

const WeatherDashboard = () => {
    const [city, setCity] = useState("Jaipur");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);
    const [autoRefresh, setAutoRefresh] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [scrollY, setScrollY] = useState(0);

    // Effect 1: fetch weather whenever the selected city or manual refresh changes.
    // Cleanup aborts the in-flight request to prevent state updates after unmount.
    useEffect(() => {
        // Conditional side effect: skip fetching for empty city names.
        if (!city.trim()) return;

        const controller = new AbortController();

        const fetchWeather = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await getWeather(city, controller.signal);

                setWeather(result);
                setLastUpdated(new Date());
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchWeather();

        return () => controller.abort();
    }, [city, refreshKey]);

    // Effect 2: conditional auto-refresh every 60 seconds.
    // Runs only when autoRefresh is enabled; cleanup clears the interval.
    useEffect(() => {
        if (!autoRefresh) return;

        const intervalId = setInterval(() => {
            setRefreshKey((key) => key + 1);
        }, 60 * 1000);

        return () => clearInterval(intervalId);
    }, [autoRefresh]);

    // Effect 3: subscribe to window resize to track viewport width.
    // Demonstrates event-listener cleanup. (Could drive responsive UI later.)
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Effect 4: subscribe to window scroll to track scroll position.
    // Same cleanup pattern: removeEventListener on unmount/re-run.
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearch = useCallback((searchCity) => {
        const value = searchCity.trim();
        if (value && value !== city) {
            setCity(value);
        }
    }, [city]);

    return (
        <div className="dashboard">
            <h1>Weather Dashboard</h1>

            <SearchBar onSearch={handleSearch} loading={loading} />

            <div className="controls">
                <button
                    onClick={() => setRefreshKey((key) => key + 1)}
                    disabled={loading}
                >
                    Refresh Weather
                </button>

                <label className="auto-refresh">
                    <input
                        type="checkbox"
                        checked={autoRefresh}
                        onChange={(e) => setAutoRefresh(e.target.checked)}
                    />
                    Auto-refresh every 60s
                </label>
            </div>

            {lastUpdated && !loading && (
                <p className="last-updated">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                    {windowWidth < 768 ? " (mobile)" : ""}
                    {" "}| Scroll: {scrollY}px
                </p>
            )}

            {loading && <p>Loading weather data...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && weather && (
                <WeatherCard weather={weather} />
            )}
        </div>
    );
};

export default WeatherDashboard;
