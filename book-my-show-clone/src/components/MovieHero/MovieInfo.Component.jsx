import React, { useState, useContext } from 'react'
import { MovieContext } from '../../context/Movie.Context'
import PaymentModel from '../PaymentModel/PaymentModel.Component';


const MovieInfo = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [price, setPrice] = useState(0);

     const {movie} = useContext(MovieContext);

     const genres = movie.genres?.map(({name})=> name).join(", ")

     const rentMovie = () => {
        console.log("Rent movie");
        setIsOpen(true);
        setPrice(149)
     }

     const buyMovie = () => {
        console.log("Buy movie");        
        setIsOpen(true)
        setPrice(599)
     }



  return <>
  <PaymentModel setIsOpen={setIsOpen} setPrice={setPrice} price={price} isOpen={isOpen} />
 
            <div className="flex flex-col gap-3 px-4 my-3">
                <h1 className='text-white text-4xl font-bold'>{movie.original_title}</h1>
                <div className="text-white flex flex-col gap-2 md:px-4">
                    <h4>4.5k ratings</h4>
                    <h4>Kannada, English, Hindi, Telegu</h4>
                    <h4>
                        {movie.runtime} min | {genres}
                    </h4>
                </div>
            </div>
            <div className="flex items-center gap-3  text-xl px-4">
                <button onClick={rentMovie} className='bg-red-500 w-full py-3 text-white font-semibold rounded-lg'>Rent ₹149</button>
                 <button onClick={buyMovie} className='bg-red-600 w-full py-3 text-white font-semibold rounded-lg'>Buy ₹599</button>
            </div>
  </>
}

export default MovieInfo