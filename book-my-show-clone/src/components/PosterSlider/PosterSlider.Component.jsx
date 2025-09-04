import React from 'react'
import Slider from 'react-slick'
import Poster from "../Poster/Poster.Component"

const PosterSlider = (props) => {
  const {posters, title, subtitle, isDark, config} = props;

  const settings = {
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 3,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1000,
     responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  }

  return (
    <>
      <div className="flex flex-col items-start sm:ml-3 my-2">
        <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'} `}>{title}</h3>
        <p className={`text-sm ${isDark ? 'text-white' : 'text-black'} `}>{subtitle}</p>
      </div>
      {
        config && (
          <Slider {...config}>
        {
          posters.map((each,index)=> (
            <Poster {...each} isDark={isDark} key={index} />
          ))
        }
      </Slider>
        )
      }

       {
        !config && (
          <Slider {...settings}>
        {
          posters.map((each,index)=> (
            <Poster {...each} isDark={isDark} key={index} />
          ))
        }
      </Slider>
        )
      }
    </>
    // <div>PosterSlider</div>
  )
}

export default PosterSlider