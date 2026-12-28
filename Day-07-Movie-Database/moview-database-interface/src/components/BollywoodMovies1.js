import React,{useState} from 'react';
import './BollywoodMovies.css';

const bollywoodMovies = [
    {
        id:1,
        title:"Sholay",
        rating : 9.5,
        genre : "Action",
        year:1980,
        director:"Sippy",
        image:"https://www.amazon.in/dp/B0CK5TJCLC?ref=clp_hp_h_i",
        cast:["Amitabh","Dharmendra","Hema Malini"]
    },
    {
        id:2,
        title:"Kranti",
        rating : 9.5,
        genre : "Action",
        year:1984,
        director:"Sippy",
        image:"https://bollywoodmovieposters.com/wp-content/uploads/2023/05/bollywood-collage-poster-kranti-movie.jpg",
        cast:["Manoj Kumar","Dharmendra","Hema Malini"]
    },
    {
        id:3,
        title:"Chandani",
        rating : 9.2,
        genre : "Love Story",
        year:1980,
        director:"Yash Chopra",
        image:"https://www.imdb.com/title/tt0097045/?ref_=ttmi_ov_i",
        cast:["Rishi Kapoor","Sri Devi","Hem Malini"]
    },
    {
        id:4,
        title:"Ram Aur Shyam",
        rating : 9.5,
        genre : "Family Drama",
        year:1967,
        director:"Nagi Reddy",
        image:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81EbUgerxOL._SL1500_.jpg",
        cast:["Amitabh","Dharmendra","Hem Malini"]
    },
    {
        id:5,
        title:"Milan",
        rating : 7.5,
        genre : "Action",
        year:1967,
        director:"Adurthi Subba Rao",
        image:"https://www.imdb.com/title/tt0061974/mediaviewer/rm392679426/?ref_=tt_ov_i",
        cast:["Amitabh","Dharmendra","Hem Malini"]
    }
];

function BollywoodMovies() {
    // stat of loading indicator
    const [loading, setLoading] = useState(false);

    // state for genre filter
    const [selectedGenre, setSelectedGenre] = useState('All');

    // state for movies
    const[movies,setMovies] =useState(bollywoodMovies);
    const [searchTerm, setSearchTem]= useState('');
    const[sortBy, setSortBy] = useState('title');

    // Get Rating
    const getRatingCategrory= (rating) => {
        if (rating >= 9.0) return 'blockbuster';
        if (rating >= 8.5) return 'super hit';
        if (rating >= 7.5) return 'hit';
        return 'average';        
    }

    //filter logic
    const filteredMovies = movies.filter(movies => {
        const searchLower = searchTerm.toLocaleLowerCase();

        const matchesSearch = movies.title.toLocaleLowerCase().includes(searchLower) ||
            movies.genre.toLocaleLowerCase().includes(searchLower) ||
            movies.director.toLocaleLowerCase().includes(searchLower) ||
            movies.cast.some(actor => actor.toLocaleLowerCase().includes(searchLower)) ||
            movies.year.toString().includes(searchTerm)

        const matchesGenre = selectedGenre === 'All' || movies.genre === selectedGenre;

        return matchesSearch && matchesGenre;
    });

    const sortedAndFilteredMovies = filteredMovies.sort((a,b) => {
        switch(sortBy)
        {
            case 'rating':
                return b.rating - a.rating;
            case 'year':
                return b.year - a.year;
            case "genre":
                return a.genre.localeCompare(b.genre);
            case 'title':
            default:
                return a.title.localeCompare(b.title);
        }
    })

    const genres = ['All', ...new Set(movies.map(movie=> movie.genre)) ]
    // if condition true show compnent
    return (
        <div className="bollywood-movies">
            <h1>Bollywood Hits</h1>
            { loading ? (
                <div className="loading-spinner">
                    <p>Loading Movies.....</p>
                </div>
            ) : (
                <div className="main-content">
                    <div className="search-section">
                        <input type="text"
                            placeholder='Seach Movies...'
                            value={searchTerm}
                            onChange={(e)=> setSearchTem(e.target.value)}
                            className="search-input"
                        />

                        {searchTerm && (
                            <p className='search-results'>
                                Founded {filteredMovies.length} movie{filteredMovies.length!==1?'s':''} for "{searchTerm}"
                            </p>
                        )}
                    </div>

                    <div className='filter-section'>
                        <h4>Filter by Genre:</h4>
                        <div className='genre-buttons'>
                            {genres.map((genre) => (
                                <button
                                    key={genre}
                                    className={`genre-button ${selectedGenre === genre ? 'active' : ''}`}
                                    onClick={() => setSelectedGenre(genre)}
                                >
                                    {genre}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className='sort-selection'>
                        <label htmlFor='sort-select'>sort By:</label>
                        <select
                            id='sort-select'
                            value={sortBy}
                            onChange={(e)=> setSortBy(e.target.value)}>
                            <option value="title">Title (A-Z)</option>
                            <option value="rating">Rating (High-Low)</option>
                            <option value="year">Year (Newest First)</option>
                            <option value="genre">Genre (A-Z)</option>
                        </select>
                    </div>
                    {
                        (searchTerm || selectedGenre !== "All" && 
                            <button 
                                className='clear-filters'
                                onClick = {() => {
                                    setSearchTem('');
                                    setSelectedGenre('All');
                                }}>Clear All Filters</button>
                        )
                    }
                    <div className="movies-grid">
                        {sortedAndFilteredMovies.length > 0 ?
                        (sortedAndFilteredMovies.map((movies)=> (
                            <div className={`movie-card ${getRatingCategrory(movies.rating)}`} key={movies.id}>
                                <img src={movies.image}
                                    alt={`${movies.title} poster`}
                                    className="movie-image" />
                                <h3 className="movie-title">{movies.title}</h3>
                                <p className="movie-year">{movies.year}</p>
                                <p className="movie-genre">{movies.genre}</p>
                                <p className="movie-director">{movies.director}</p>
                                <p className="movie-cast">Cast : {movies.cast.join(', ')}</p>
                                <div className={`movie-rating rating-${getRatingCategrory(movies.rating)}`}>{movies.rating}/10</div>
                                
                            </div>  
                        ))) : (
                           <div className='empty-state'>
                                <h3>NO Movies Found</h3>
                                <p>
                                    {searchTerm || selectedGenre !== 'All' ?
                                        "Try adjusting search or filter criteria": 
                                        "Start Searching ....."}
                                </p>
                            </div> 
                        )}
                    </div>
                </div>
            )}

            <button onClick={() => setLoading(!loading)}>
                {loading ? 'Stop Loading' : 'Start Loading'}
            </button>
        </div>
    );
}

export default BollywoodMovies;