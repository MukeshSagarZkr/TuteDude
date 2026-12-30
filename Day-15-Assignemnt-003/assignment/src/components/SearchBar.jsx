import React, { useEffect, useState } from "react";

const DEBOUNCE_DELAY = 500;

const SearchBar = ({ onSearch, loading }) => {
    const [input, setInput] = useState("");

    // Debounced search: triggers onSearch 500ms after the user stops typing.
    // Cleanup clears the pending timeout on every keystroke/unmount.
    useEffect(() => {
        const value = input.trim();
        if (!value) return;

        const timeoutId = setTimeout(() => {
            onSearch(value);
        }, DEBOUNCE_DELAY);

        return () => clearTimeout(timeoutId);
    }, [input, onSearch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(input);
        setInput("");
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter city name"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()}>
                Get Weather
            </button>
        </form>
    );
};

export default SearchBar;
