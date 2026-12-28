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
    const [selectedGenre, setselectedGenre] = useState('All');

    // state for movies
    const[movies,setMovies] =useState(bollywoodMovies);
    const [searchedTern, setSearchTem]= useState('');
    const[sortBy, setSortBy] = useState('title');

    // Get Rating
    const getRatingCategrory= (rating) => {
        if (rating >= 9.0) return 'blockbuster';
        if (rating >= 8.5) return 'super hit';
        if (rating >= 7.5) return 'hit';
        return 'average';        
    }

    // if condition true show compnent
    return (
        <div className="bollywood-movies">
            <h1>Bollywood Hits</h1>
            { loading ? (
                <div className="loading-spinner">
                    <p>Loading Movies.....</p>
                </div>
            ) : (
                <div className="main-cntent">
                    <div className="movies-grid">
                        {movies.map((movies)=> (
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
                        ))}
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