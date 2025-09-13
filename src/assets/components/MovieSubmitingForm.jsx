import React, { useState, useEffect } from "react";

export const MovieSubmitingForm = (props) => {


  const genreList = [
    "Action",
    "Adventure",
    "Animation",
    "Biography",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Film-Noir",
    "History",
    "Horror",
    "Music",
    "Musical",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Sport",
    "Thriller",
    "War",
    "Western"
  ];
  const currentYear = () => { return (new Date().getFullYear) * 1; }



  const [movieData, setMovieData] = useState({
    title: props.title,
    director: props.director,
    releaseYear: props.releaseYear,
    genre: props.genre,
    rating: props.rating
  })

  const [editMovieData, setEditMovieData] = useState({ _id: props._id })



  const [movieDataError, setMovieDataError] = useState({
    titleError: "",
    directorError: "",
    releaseYearError: "",
    genreError: "",
    ratingError: ""
  })


  const fnStarHandler = (rate) => {
    let name = "rating"
    setMovieData((preData) => ({
      ...preData,
      [name]: rate,
    }))
    setEditMovieData((preData) => ({
      ...preData,
      [name]: rate,
    }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovieData((preData) => ({
      ...preData,
      [name]: value,
    }))

    setEditMovieData((preData) => ({
      ...preData,
      [name]: value,
    }))




  }

  async function fnFormSubmit() {


    if (movieData.title.trim() == "") {
      setMovieDataError((data) => ({
        ...data,
        ["titleError"]: "Please fill out movie title",
      }))
      return
    } else {
      setMovieDataError((data) => ({
        ...data,
        ["titleError"]: "",
      }))
    }

    if (movieData.director.trim() == "") {
      setMovieDataError((data) => ({
        ...data,
        ["directorError"]: "Please fill out director name",
      }))
      return

    } else {
      setMovieDataError((data) => ({
        ...data,
        ["directorError"]: "",
      }))
    }

    if (Number(movieData.releaseYear) > 2025) {
      setMovieDataError((data) => ({
        ...data,
        ["releaseYearError"]: "Please enter release year less than current year",
      }))
      return

    } else {
      setMovieDataError((data) => ({
        ...data,
        ["releaseYearError"]: "",
      }))
    }

    if (movieData.genre.trim() == "") {
      setMovieDataError((data) => ({
        ...data,
        ["genreError"]: "Please select genre",
      }))
      return

    } else {
      setMovieDataError((data) => ({
        ...data,
        ["genreError"]: "",
      }))
    }



    if (movieData.rating == 0) {
      setMovieDataError((data) => ({
        ...data,
        ["ratingError"]: "Please select star rating",
      }))
      return

    } else {
      setMovieDataError((data) => ({
        ...data,
        ["ratingError"]: "",
      }))
    }

    if (props.type == "C") {
      try {
        const response = await fetch("http://127.0.0.1:3000/createMovie", {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(movieData)
        }
        )
        if (!response.ok) {
          throw new Error(`Http error! status: ${response.status} `);
        } else {
          window.location.reload()

        }
      } catch (error) {
        alert("Error creating post. Please try again.");
      }
    } else if (props.type == "E") {
      try {
        const response = await fetch("http://127.0.0.1:3000/editMovie", {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(editMovieData)
        }
        )
        if (!response.ok) {
          throw new Error(`Http error! status: ${response.status} `);
        } else {
          window.location.reload()

        }
      } catch (error) {
        alert("Error creating post. Please try again.");
      }
    }



  }

  return (
    <>

      <h2 className="text-green-500 mt-3">{props.type == "C" ? "CREATE FORM" : ""}</h2>

      <div className=" p-5">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
        <div>
          <div className="flex flex-wrap -mx-3 mb-6">
            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
              <label
                className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                htmlFor="grid-first-name"
              >
                Movie title
              </label>
              <input
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-black-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                id="grid-first-name"
                type="text"
                placeholder="Movie title"
                name="title"
                value={movieData.title}
                onChange={handleChange}
              />
              <p className="text-red-500 text-xs italic">
                {movieDataError.titleError}
              </p>
            </div>
            <div className="w-full md:w-1/2 px-3">
              <label
                className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                htmlFor="grid-last-name"
              >
                Director
              </label>
              <input
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                id="grid-last-name"
                type="text"
                name="director"
                placeholder="Director"
                value={movieData.director}
                onChange={handleChange}

              />
              <p className="text-red-500 text-xs italic">
                {movieDataError.directorError}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-2">
            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
              <label
                className="block upp    console.log(props)
ercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                htmlFor="grid-state"
              >
                Year
              </label>
              <div className="relative">
                <input
                  className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="grid-last-name"
                  type="number"
                  min={1913}
                  name="releaseYear"
                  placeholder="Year"
                  value={movieData.releaseYear}
                  onChange={handleChange}

                />
                <p className="text-red-500 text-xs italic">
                  {movieDataError.releaseYearError}
                </p>

              </div>
            </div>
            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
              <label
                className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                htmlFor="grid-state"
              >
                Genre
              </label>
              <div className="relative">
                <select
                  className="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="grid-state"
                  name="genre"
                  value={movieData.genre}
                  onChange={handleChange}

                >
                  <option value="" disabled defaultValue="">Select genre</option>
                  {genreList.map((genre) => <option key={genre}>{genre}</option>)}

                </select>
                <p className="text-red-500 text-xs italic">
                  {movieDataError.genreError}
                </p>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5">
            <span className={`fa fa-star fa-2x ${movieData.rating >= 1 ? 'checked' : 'unChecked'}`} onClick={() => { fnStarHandler(1) }}></span>
            <span className={`fa fa-star fa-2x ${movieData.rating >= 2 ? 'checked' : 'unChecked'}`} onClick={() => { fnStarHandler(2) }}></span>
            <span className={`fa fa-star fa-2x ${movieData.rating >= 3 ? 'checked' : 'unChecked'}`} onClick={() => { fnStarHandler(3) }}></span>
            <span className={`fa fa-star fa-2x ${movieData.rating >= 4 ? 'checked' : 'unChecked'}`} onClick={() => { fnStarHandler(4) }}></span>
            <span className={`fa fa-star fa-2x ${movieData.rating == 5 ? 'checked' : 'unChecked'}`} onClick={() => { fnStarHandler(5) }}></span>
            <p className="text-red-500 text-xs italic">
              {movieDataError.ratingError}
            </p>
          </div>
        </div>
        <button className="bg-cyan-500 text-white" onClick={() => { fnFormSubmit() }}>Submit</button>

      </div>

      {/* 
    )
  } */}
    </>
  );
};

export default MovieSubmitingForm;
