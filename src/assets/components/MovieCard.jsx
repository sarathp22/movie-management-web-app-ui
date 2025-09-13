import React, { useState } from 'react'
import MovieSubmitingForm from './MovieSubmitingForm'

const MovieCard = (props) => {
  const [toggle, setIsoggle] = useState(true)



  let initialData = props;

  function fnToggle() {
    setIsoggle(!toggle)
    props = initialData;
  }

  async function fnDelete() {
    try {
      const response = await fetch("http://127.0.0.1:3000/deleteMovie", {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ _id: props._id })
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

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
      <div className="bg-white border border-gray-200 rounded-lg my-5">
        {!toggle && (<div>
          <div className='text-right mr-5'><i className="fa fa-times fa-2x " onClick={() => fnToggle()}></i></div>

          <MovieSubmitingForm type="E" title={props.title} director={props.director} genre={props.genre} releaseYear={props.releaseYear} rating={props.rating} _id={props._id} />

        </div>)}
        {toggle && (<div>

          <div className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
            <img className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg" src="../../../public/moviereview.jpeg" alt="" />

            <div className="flex flex-col justify-between p-4 leading-normal">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{props.title}</h5>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Diector name:{props.director}</p>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Genre:{props.genre}</p>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Release year:{props.releaseYear}</p>
              <div className="mt-2">
                <span className={`fa fa-star ${props.rating >= 1 ? 'checked' : 'unChecked'}`} ></span>
                <span className={`fa fa-star ${props.rating >= 2 ? 'checked' : 'unChecked'}`} ></span>
                <span className={`fa fa-star ${props.rating >= 3 ? 'checked' : 'unChecked'}`} ></span>
                <span className={`fa fa-star ${props.rating >= 4 ? 'checked' : 'unChecked'}`} ></span>
                <span className={`fa fa-star ${props.rating == 5 ? 'checked' : 'unChecked'}`} ></span>
                <span className={`fa fa-edit fa-2x text-green-700 ml-5`} onClick={() => setIsoggle(false)} ></span>
                <span className={`fa fa-trash fa-2x text-red-700 ml-3`} onClick={() => fnDelete()}></span>
              </div>

            </div>
          </div>
        </div>)}
      </div>
    </>
  )
}

export default MovieCard