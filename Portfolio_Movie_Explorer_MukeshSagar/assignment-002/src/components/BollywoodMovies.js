import React,{useState, useMemo} from 'react';
import './BollywoodMovies.css';

const bollywoodMovies = [
    {
        id:1,
        title:"Sholay",
        rating : 9.5,
        genre : "Action",
        year:1980,
        director:"Ramesh Sippy",
        image:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/91dELR5Ju3L._AC_UL450_SY450_QL70_.jpg",
        cast:["Amitabh","Dharmendra","Jaya Bachan", "Amjad Khan", "Asrani"]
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
        image:"https://www.yashrajfilms.com/images/default-source/Movies/Chandni/chandni_mobile.jpg?sfvrsn=bfd9f6cc_6",
        cast:["Rishi Kapoor","Sri Devi","Vinod Khanna","Anupam Kher"]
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
        genre : "Family Drama",
        year:1967,
        director:"Adurthi Subba Rao",
        image:"https://allartsindia.com/wp-content/uploads/2026/09/Item-9949-1-rotated.jpg",
        cast:["Amitabh","Dharmendra","Hem Malini"]
    },
    {
        id:6,
        title:"Padmavati",
        rating : 9.5,
        genre : "Historic Drama",
        year:2002,
        director:"sanjay Leela Bhansali",
        image:"https://akm-img-a-in.tosshub.com/indiatoday/images/story/201801/padmavati-release-647x363.jpg?size=690:388",
        cast:["Deepika Padukon","Ranveer Singh","Shahid Kapoor","Jim Sarabh","Raza Murad"]
    },
    {
        id:7,
        title:"Terminator",
        rating : 9.5,
        genre : "Action",
        year:1984,
        director:"James Cameroon",
        image:"https://m.media-amazon.com/images/I/81Nw7EKPBjL._AC_AIweblab1392912,T4_FMavif_SF679,719_PQ70_.jpg?aicid=detailPage-mediaBlock",
        cast:["Arnold Schwarzenegger","Linda Hamilton","Michael Biehn"]
    },
    {
        id:8,
        title:"Baby's Day Out",
        rating : 9.5,
        genre : "Drama",
        year:2002,
        director:"Patrick Read Johnson",
        image:"https://m.media-amazon.com/images/M/MV5BMGQ2NTg3MjEtYWZlMS00NDJiLTkzZjAtMTJhYmM4ZTc0NzkwXkEyXkFqcGc@._V1_.jpg",
        cast:["Lara Flynn","BoyleJoe Mantegna","Joe Pantoliano"]
    },
    {
        id:9,
        title:"Evil Death",
        rating : 6.5,
        genre : "Horror",
        year:2002,
        director:"Sam Raimi",
        image:"https://m.media-amazon.com/images/M/MV5BMTk3NjQ3OTAxMF5BMl5BanBnXkFtZTcwMjY3MDA1OQ@@._V1_QL75_UX271_.jpg",
        cast:["Bruce Campbell","Ellen Sandweiss","Richard DeManincor"]
    },
    {
        id:10,
        title:"Funny Games",
        rating : 9.5,
        genre : "Horror",
        year:2002,
        director:"Michael Haneke",
        image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQQqTOBAzuo6jaCJ8XIWFLkNzhfmAje_IlyvyEZDzpRnND4DLCHQoD93DP1nOaQrAadiebh9K3vzpgGqzfiXhBeUSw1iT8fGjGwfc-9H3Du316vq7yjzuadnw",
        cast:["Naomi Watts","Tim Roth","Michael Pitt"]
    }
];

function BollywoodMovies() {
    // stat of loading indicator
    const [loading, setLoading] = useState(false);

    // state for genre filter
    const [selectedGenre, setSelectedGenre] = useState('All');

    // state for movies
    const movies = bollywoodMovies;
    const [searchTerm, setSearchTem]= useState('');
    const[sortBy, setSortBy] = useState('title');
    const [favourites, setFavourites] = useState(new Set());

    // Get Rating
    const getRatingCategrory= (rating) => {
        if (rating >= 9.0) return 'blockbuster';
        if (rating >= 8.5) return 'super hit';
        if (rating >= 7.5) return 'hit';
        return 'average';
    }

    // Toggle favourite
    const toggleFavourite = (movieId) => {
        setFavourites(prev => {
            const newFavourites = new Set(prev);
            if (newFavourites.has(movieId)) {
                newFavourites.delete(movieId);
            } else {
                newFavourites.add(movieId);
            }
            return newFavourites;
        });
    };

    // Get favourite movies
    const favouriteMovies = movies.filter(movie => favourites.has(movie.id));

    const sortedAndFilteredMovies = useMemo(()=> {
        //filter logic
        const filtered = movies.filter(movies => {
            const searchLower = searchTerm.toLocaleLowerCase();

            const matchesSearch = movies.title.toLocaleLowerCase().includes(searchLower) ||
                movies.genre.toLocaleLowerCase().includes(searchLower) ||
                movies.director.toLocaleLowerCase().includes(searchLower) ||
                movies.cast.some(actor => actor.toLocaleLowerCase().includes(searchLower)) ||
                movies.year.toString().includes(searchTerm)

            const matchesGenre = selectedGenre === 'All' || movies.genre === selectedGenre;

            return matchesSearch && matchesGenre;
        });

        // the sort the filtered results
        return filtered.sort((a,b) => {
        switch(sortBy)
        {
            case 'rating':
                return b.rating - a.rating;
            case 'year':
                return b.year - a.year;
            case 'genre':
                return a.genre.localeCompare(b.genre);
            case 'title':
            default:
                return a.title.localeCompare(b.title);
        }
    });
    }, [movies, searchTerm, selectedGenre, sortBy]);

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
                        (searchTerm || selectedGenre !== "All") && (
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
                                <button
                                    className={`favourite-button ${favourites.has(movies.id) ? 'favourite' : ''}`}
                                    onClick={() => toggleFavourite(movies.id)}
                                >
                                    {favourites.has(movies.id) ? '❤️' : '🤍'}
                                </button>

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

                    {favouriteMovies.length > 0 && (
                        <div className="favourite-section">
                            <h2 className="favourite-title">Favourite Movies</h2>
                            <div className="movies-grid">
                                {favouriteMovies.map((movie) => (
                                    <div className={`movie-card ${getRatingCategrory(movie.rating)}`} key={movie.id}>
                                        <img src={movie.image}
                                            alt={`${movie.title} poster`}
                                            className="movie-image" />
                                        <h3 className="movie-title">{movie.title}</h3>
                                        <p className="movie-year">{movie.year}</p>
                                        <p className="movie-genre">{movie.genre}</p>
                                        <p className="movie-director">{movie.director}</p>
                                        <p className="movie-cast">Cast : {movie.cast.join(', ')}</p>
                                        <div className={`movie-rating rating-${getRatingCategrory(movie.rating)}`}>{movie.rating}/10</div>
                                        <button
                                            className={`favourite-button ${favourites.has(movie.id) ? 'favourite' : ''}`}
                                            onClick={() => toggleFavourite(movie.id)}
                                        >
                                            {favourites.has(movie.id) ? '❤️' : '🤍'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <button onClick={() => setLoading(!loading)}>
                {loading ? 'Stop Loading' : 'Start Loading'}
            </button>
        </div>
    );
}

export default BollywoodMovies;