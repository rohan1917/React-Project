import React, { useEffect, useState } from 'react'
import axios from 'axios';

// HOC's
import DefaultLayout from '../layout/Default.Layout'

// Components
import EntertainmentCardSlider from '../components/Entertainment/EntertainmentCard.Component'
import HeroCarousel from '../components/HeroCarousel/HeroCarousel.Component'
import PosterSlider from '../components/PosterSlider/PosterSlider.Component'


const HomePage = () => {

  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [premierMovies, setPremierMovies] = useState([]);
  const [onlineStreamEvents, setOnlineStreamEvents] = useState([]);

  // https://api.themoviedb.org/3/movie/11?api_key=8bbc46bc6b137f46d15326b3cff25049
  useEffect(()=> {
    const requestTopRatedMovies = async () => {
      const getTopRatedMovies = await axios.get('/movie/top_rated');
      setRecommendedMovies(getTopRatedMovies.data.results)
    }
    requestTopRatedMovies();
  }, [])

    useEffect(()=> {
    const requestPopularMovies = async () => {
      const getPopularMovies = await axios.get('/movie/popular');
      setPremierMovies(getPopularMovies.data.results)
    }
    requestPopularMovies();
  }, [])


    useEffect(()=> {
    const requestUpcomingMovies = async () => {
      const getUpcomingMovies = await axios.get('movie/upcoming');
      setOnlineStreamEvents(getUpcomingMovies.data.results)
    }
    requestUpcomingMovies();
  }, [])


  return (
    <>
      <HeroCarousel />
      <div className="container mx-auto px-4 md:px-12 my-8">
        <h1 className='text-2xl font-bold text-gray-800 sm:ml-3 my-3'>The best of Entertainment</h1>
        <EntertainmentCardSlider />
      </div>

      <div className="container mx-auto px-4 md:px-12 my-8">
        <PosterSlider 
        title="Recommended Movies"
        subtitle="List of Recommended Movies"
        posters={recommendedMovies}
        isDark={false}
        />
      </div>

      <div className='bg-premier-800 py-12' style={{backgroundColor:'#2c3248'}}>
         <div className="container mx-auto px-4 md:px-12 my-8 flex flex-col gap-3">
          <div className='hidden md:flex w-42 h-12'>
            <img src="https://www.paypalobjects.com/webstatic/mktg/logo/bdg_payments_by_pp_2line.png" alt="PayPal" className="w-full h-full rounded"></img>
          </div>
        <PosterSlider 
        title="Premiers"
        subtitle="Brand New Releases Everyday"
        posters={premierMovies}
        isDark={true}
        />
      </div>
      </div>
      
      <div className="container mx-auto my-8 px-4 md:px-12 my-8">
        <PosterSlider 
        title="Online Streaming Events"
        subtitle="Online Stream Events"
        posters={onlineStreamEvents}
        isDark={false}
        />
      </div>
    </>
  )
}

export default DefaultLayout(HomePage)