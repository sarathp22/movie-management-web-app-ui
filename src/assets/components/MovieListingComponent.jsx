import React, { useEffect, useState } from "react";
import MovieSubmitingForm from "./MovieSubmitingForm";
import MovieCard from "./MovieCard";

const MovieListingComponent = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [isCardVisible, setCardVisibility] = useState(false);
    // let movieList = [];
    const [movieList, setMovieList] = useState([]);

    function fnToggle() {
        setIsVisible(!isVisible);
    }

    useEffect(() => {
        async function fnGetmovies() {
            var response = await fetch("http://127.0.0.1:3000/movies");

            let data = await response.json();

            // movieList = data;

            // console.log(movieList)
            setMovieList(data);

            // if(movieList.length>0){
            //     setIsVisible(false);
            //     setCardVisibility(true)
            // }
        }

        fnGetmovies();
    }, []);

    return (
        <>
            <div className="bg-white border border-gray-200 rounded-lg my-5">
                {!movieList.length > 0 && (
                    <MovieSubmitingForm
                        type="C"
                        title=""
                        director=""
                        genre=""
                        releaseYear={2025}
                        isVisible={isVisible}
                    />
                )}
            </div>

            {movieList.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                    {isVisible && (
                        <div className="my-3">
                            <button
                                className="bg-blue-500 text-white"
                                onClick={() => {
                                    fnToggle();
                                }}
                            >
                                Create
                            </button>
                        </div>
                    )}

                    {!isVisible && (
                        <div className="bg-white border border-gray-200 rounded-lg my-5">
                            <div className="text-right mr-5">
                                <i
                                    className="fa fa-times fa-2x "
                                    onClick={() => fnToggle()}
                                ></i>
                            </div>
                            <div >
                                <MovieSubmitingForm
                                    type="C"
                                    title=""
                                    director=""
                                    genre=""
                                    releaseYear={2025}
                                    rating={0}
                                />
                            </div>

                        </div>
                    )}

                    <div className="mx-3 mb-3">
                        {movieList.map((movie) => (
                            <MovieCard
                                key={movie._id}
                                title={movie.title}
                                director={movie.director}
                                genre={movie.genre}
                                releaseYear={movie.releaseYear}
                                rating={movie.rating}
                                _id={movie._id}
                            />
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};

export default MovieListingComponent;
