import React, { useState } from 'react'

// React Slicks
import HeroSlider from "react-slick"

// Arrows
import { NextArrow, PrevArrow } from './Arrows.Component'

const HeroCarousel = () => {

  const [images, setImages] = useState([
    
  {
    "adult": false,
    "backdrop_path": "/iZLqwEwUViJdSkGVjePGhxYzbDb.jpg",
    "genre_ids": [
      878,
      53
    ],
    "id": 755898,
    "original_language": "en",
    "original_title": "War of the Worlds",
    "overview": "Will Radford is a top analyst for Homeland Security who tracks potential threats through a mass surveillance program, until one day an attack by an unknown entity leads him to question whether the government is hiding something from him... and from the rest of the world.",
    "popularity": 949.0707,
    "poster_path": "/yvirUYrva23IudARHn3mMGVxWqM.jpg",
    "release_date": "2025-07-29",
    "title": "War of the Worlds",
    "video": false,
    "vote_average": 4.325,
    "vote_count": 466
  },
  {
    "adult": false,
    "backdrop_path": "/ZtcGMc204JsNqfjS9lU6udRgpo.jpg",
    "genre_ids": [
      28,
      18
    ],
    "id": 911430,
    "original_language": "en",
    "original_title": "F1",
    "overview": "Racing legend Sonny Hayes is coaxed out of retirement to lead a struggling Formula 1 team—and mentor a young hotshot driver—while chasing one more chance at glory.",
    "popularity": 600.232,
    "poster_path": "/9PXZIUsSDh4alB80jheWX4fhZmy.jpg",
    "release_date": "2025-06-25",
    "title": "F1",
    "video": false,
    "vote_average": 7.812,
    "vote_count": 1766
  },
  {
    "adult": false,
    "backdrop_path": "/8jeDyvFQKgss36FbGAmGQVzPXlH.jpg",
    "genre_ids": [
      53,
      28,
      35
    ],
    "id": 1151334,
    "original_language": "en",
    "original_title": "Eenie Meanie",
    "overview": "A former teenage getaway driver gets dragged back into her unsavory past when a former employer offers her a chance to save the life of her chronically unreliable ex-boyfriend.",
    "popularity": 426.1255,
    "poster_path": "/12Va3oO3oYUdOd75zM57Nx1976a.jpg",
    "release_date": "2025-08-21",
    "title": "Eenie Meanie",
    "video": false,
    "vote_average": 6.524,
    "vote_count": 127
  },
  {
    "adult": false,
    "backdrop_path": "/fBlzTwgtbDYkDKlhnPu69jHfVGy.jpg",
    "genre_ids": [
      27,
      10749
    ],
    "id": 1242011,
    "original_language": "en",
    "original_title": "Together",
    "overview": "With a move to the countryside already testing the limits of a couple's relationship, a supernatural encounter begins an extreme transformation of their love, their lives, and their flesh.",
    "popularity": 430.9035,
    "poster_path": "/m52XidzKx94bKlToZfEXUnL3pdy.jpg",
    "release_date": "2025-07-23",
    "title": "Together",
    "video": false,
    "vote_average": 7.188,
    "vote_count": 325
  },
  {
    "adult": false,
    "backdrop_path": "/zNriRTr0kWwyaXPzdg1EIxf0BWk.jpg",
    "genre_ids": [
      878,
      12,
      28
    ],
    "id": 1234821,
    "original_language": "en",
    "original_title": "Jurassic World Rebirth",
    "overview": "Five years after the events of Jurassic World Dominion, covert operations expert Zora Bennett is contracted to lead a skilled team on a top-secret mission to secure genetic material from the world's three most massive dinosaurs. When Zora's operation intersects with a civilian family whose boating expedition was capsized, they all find themselves stranded on an island where they come face-to-face with a sinister, shocking discovery that's been hidden from the world for decades.",
    "popularity": 414.9611,
    "poster_path": "/1RICxzeoNCAO5NpcRMIgg1XT6fm.jpg",
    "release_date": "2025-07-01",
    "title": "Jurassic World Rebirth",
    "video": false,
    "vote_average": 6.378,
    "vote_count": 1919
  },
  {
    "adult": false,
    "backdrop_path": "/995PW4NfeUy7b5WBYC1ad899uqO.jpg",
    "genre_ids": [
      27,
      9648,
      53,
      28,
      12
    ],
    "id": 1083433,
    "original_language": "en",
    "original_title": "I Know What You Did Last Summer",
    "overview": "When five friends inadvertently cause a deadly car accident, they cover up their involvement and make a pact to keep it a secret rather than face the consequences. A year later, their past comes back to haunt them and they're forced to confront a horrifying truth: someone knows what they did last summer…and is hell-bent on revenge.",
    "popularity": 390.121,
    "poster_path": "/A06yXys3hrCWu8xiNoHCFLTG5SH.jpg",
    "release_date": "2025-07-16",
    "title": "I Know What You Did Last Summer",
    "video": false,
    "vote_average": 5.854,
    "vote_count": 267
  },
  {
    "adult": false,
    "backdrop_path": "/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    "genre_ids": [
      16,
      28,
      14,
      53
    ],
    "id": 1311031,
    "original_language": "ja",
    "original_title": "劇場版「鬼滅の刃」無限城編 第一章 猗窩座再来",
    "overview": "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    "popularity": 392.3121,
    "poster_path": "/aFRDH3P7TX61FVGpaLhKr6QiOC1.jpg",
    "release_date": "2025-07-18",
    "title": "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    "video": false,
    "vote_average": 7.2,
    "vote_count": 96
  },
  {
    "adult": false,
    "backdrop_path": "/xSD0q1FiuZkvHuy7uscOLbmd1hR.jpg",
    "genre_ids": [
      12,
      28,
      14
    ],
    "id": 13494,
    "original_language": "en",
    "original_title": "Red Sonja",
    "overview": "A young girl rises from the ashes of tragedy to become the most feared warrior woman of all time: the She-Devil with a Sword.",
    "popularity": 352.2637,
    "poster_path": "/l10eghFN1nQmWwMSt91MlLvZZFA.jpg",
    "release_date": "2025-07-31",
    "title": "Red Sonja",
    "video": false,
    "vote_average": 5.853,
    "vote_count": 51
  },
  {
    "adult": false,
    "backdrop_path": "/jvpkBenB6hv19WWYVlaiow8zklq.jpg",
    "genre_ids": [
      16,
      10751,
      35,
      80,
      12
    ],
    "id": 1175942,
    "original_language": "en",
    "original_title": "The Bad Guys 2",
    "overview": "The now-reformed Bad Guys are trying (very, very hard) to be good, but instead find themselves hijacked into a high-stakes, globe-trotting heist, masterminded by a new team of criminals they never saw coming: The Bad Girls.",
    "popularity": 330.713,
    "poster_path": "/5DJbIWxIotQYUnRrRGhSxjxmvye.jpg",
    "release_date": "2025-07-24",
    "title": "The Bad Guys 2",
    "video": false,
    "vote_average": 7.807,
    "vote_count": 283
  },
  {
    "adult": false,
    "backdrop_path": "/w3Bi0wygeFQctn6AqFTwhGNXRwL.jpg",
    "genre_ids": [
      16,
      10402,
      14,
      35
    ],
    "id": 803796,
    "original_language": "en",
    "original_title": "KPop Demon Hunters",
    "overview": "When K-pop superstars Rumi, Mira and Zoey aren't selling out stadiums, they're using their secret powers to protect their fans from supernatural threats.",
    "popularity": 295.4049,
    "poster_path": "/22AouvwlhlXbe3nrFcjzL24bvWH.jpg",
    "release_date": "2025-06-20",
    "title": "KPop Demon Hunters",
    "video": false,
    "vote_average": 8.4,
    "vote_count": 1203
  },
  {
    "adult": false,
    "backdrop_path": "/Q2OajDi2kcO6yErb1IAyVDTKMs.jpg",
    "genre_ids": [
      27,
      9648
    ],
    "id": 1078605,
    "original_language": "en",
    "original_title": "Weapons",
    "overview": "When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance.",
    "popularity": 271.8792,
    "poster_path": "/cpf7vsRZ0MYRQcnLWteD5jK9ymT.jpg",
    "release_date": "2025-08-04",
    "title": "Weapons",
    "video": false,
    "vote_average": 7.459,
    "vote_count": 717
  },
  {
    "adult": false,
    "backdrop_path": "/kYsU56QEcwEr8jAQ6Vm3M8bXTWz.jpg",
    "genre_ids": [
      28,
      35,
      18,
      37
    ],
    "id": 1429739,
    "original_language": "th",
    "original_title": "เขาชุมทอง คะนองชุมโจร",
    "overview": "At the tail end of World War II, a bandit leader and his crew go up against his sworn enemy and the Japanese army to rob a train full of gold.",
    "popularity": 244.8332,
    "poster_path": "/7j6jZNhCTnsZy5QItpruDwyBWoo.jpg",
    "release_date": "2025-08-19",
    "title": "Gold Rush Gang",
    "video": false,
    "vote_average": 6.382,
    "vote_count": 17
  },
  {
    "adult": false,
    "backdrop_path": "/ySHUoK4utUOiSfCinw81H1TsV0E.jpg",
    "genre_ids": [
      878,
      28,
      27
    ],
    "id": 1241470,
    "original_language": "en",
    "original_title": "Osiris",
    "overview": "Special Forces commandos on a mission are abducted mid-operation by a mysterious spacecraft. Upon waking aboard, they find themselves prey to a relentless alien race in a fight for survival.",
    "popularity": 225.7843,
    "poster_path": "/3YtZHtXPNG5AleisgEatEfZOT2w.jpg",
    "release_date": "2025-07-25",
    "title": "Osiris",
    "video": false,
    "vote_average": 6.6,
    "vote_count": 107
  },
  {
    "adult": false,
    "backdrop_path": "/mOcMPfCJEvSREq8OZzg42gFgrGt.jpg",
    "genre_ids": [
      10749,
      53
    ],
    "id": 1300116,
    "original_language": "de",
    "original_title": "Fall for Me",
    "overview": "Lilli is suspicious of her sister's new fiance, but when an attractive stranger enters her life, she's suddenly distracted by the thralls of desire.",
    "popularity": 192.8449,
    "poster_path": "/nLTs9SNBuk3DuB8D0p3mSsPYN7J.jpg",
    "release_date": "2025-08-20",
    "title": "Fall for Me",
    "video": false,
    "vote_average": 5.993,
    "vote_count": 73
  },
  {
    "adult": false,
    "backdrop_path": "/nZsKWhwhUL3Eg88SkIaJjuIZzpN.jpg",
    "genre_ids": [
      28,
      35,
      53
    ],
    "id": 1319895,
    "original_language": "en",
    "original_title": "Hostile Takeover",
    "overview": "Follows Pete, a professional hitman, as he faces a group of assassins after the boss of a crime syndicate suspects disloyalty due to his attendance at Workaholics Anonymous meetings.",
    "popularity": 184.515,
    "poster_path": "/vntwlS3CAKfoLTs90GaoK6lymBC.jpg",
    "release_date": "2025-08-08",
    "title": "Hostile Takeover",
    "video": false,
    "vote_average": 7.6,
    "vote_count": 24
  },
  {
    "adult": false,
    "backdrop_path": "/4KN06gns94rQFoYQWDGunK7Cob4.jpg",
    "genre_ids": [
      35,
      9648,
      80,
      53,
      18
    ],
    "id": 744653,
    "original_language": "en",
    "original_title": "The Thursday Murder Club",
    "overview": "A group of senior sleuths passionate about solving cold cases get plunged into a real-life murder mystery in this comic crime caper.",
    "popularity": 193.627,
    "poster_path": "/tzrJulItjttxzoX0t3B2My46TS7.jpg",
    "release_date": "2025-08-22",
    "title": "The Thursday Murder Club",
    "video": false,
    "vote_average": 6.783,
    "vote_count": 224
  },
  {
    "adult": false,
    "backdrop_path": "/s94NjfKkcSczZ1FembwmQZwsuwY.jpg",
    "genre_ids": [
      878,
      12
    ],
    "id": 617126,
    "original_language": "en",
    "original_title": "The Fantastic 4: First Steps",
    "overview": "Against the vibrant backdrop of a 1960s-inspired, retro-futuristic world, Marvel's First Family is forced to balance their roles as heroes with the strength of their family bond, while defending Earth from a ravenous space god called Galactus and his enigmatic Herald, Silver Surfer.",
    "popularity": 157.5022,
    "poster_path": "/x26MtUlwtWD26d0G0FXcppxCJio.jpg",
    "release_date": "2025-07-23",
    "title": "The Fantastic 4: First Steps",
    "video": false,
    "vote_average": 7.209,
    "vote_count": 1153
  },
  {
    "adult": false,
    "backdrop_path": "/IOEXDwaVH2IcSXIZhCg7g572ic.jpg",
    "genre_ids": [
      27,
      9648,
      53
    ],
    "id": 926606,
    "original_language": "en",
    "original_title": "The Home",
    "overview": "A troubled man starts working at a retirement home and realizes its residents and caretakers harbor sinister secrets. As he investigates the building and its forbidden fourth floor, he starts to uncover connections to his own past and upbringing as a foster child.",
    "popularity": 161.1525,
    "poster_path": "/qyGY1k5GqAORsVhfZA3gFKirZWD.jpg",
    "release_date": "2025-07-24",
    "title": "The Home",
    "video": false,
    "vote_average": 6.672,
    "vote_count": 30
  },
  {
    "adult": false,
    "backdrop_path": "/zxi6WQPVc0uQAG5TtLsKvxYHApC.jpg",
    "genre_ids": [
      16,
      14,
      12,
      28
    ],
    "id": 980477,
    "original_language": "zh",
    "original_title": "哪吒之魔童闹海",
    "overview": "After a catastrophic event leaves their bodies destroyed, Ne Zha and Ao Bing are granted a fragile second chance at life. As tensions rise between the dragon clans and celestial forces, the two must undergo a series of perilous trials that will test their bond, challenge their identities, and decide the fate of both mortals and immortals.",
    "popularity": 125.5692,
    "poster_path": "/cb5NyNrqiCNNoDkA8FfxHAtypdG.jpg",
    "release_date": "2025-01-29",
    "title": "Ne Zha 2",
    "video": false,
    "vote_average": 8.036,
    "vote_count": 335
  },
  {
    "adult": false,
    "backdrop_path": "/iZztGzckOMByRRQgsFh2yk3udkU.jpg",
    "genre_ids": [
      28,
      27,
      10749
    ],
    "id": 986206,
    "original_language": "en",
    "original_title": "Night Carnage",
    "overview": "A blogger who is also a werewolf meets a dashing playboy with a dark secret of his own. Starring Logan Andrews and Christian Howard.",
    "popularity": 107.2655,
    "poster_path": "/w0wjPQKhlqisSbylf1sWZiNyc2h.jpg",
    "release_date": "2025-07-29",
    "title": "Night Carnage",
    "video": false,
    "vote_average": 5.907,
    "vote_count": 43
  }
  
  ])

  const settings = {
    dots: true,
    arrows: true,
    slidesToShow: 2,
    infinite: true,
    speed: 500,
    slidsToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    autoplay: true,
    autoplaySpeed: 700,
    cssEase: "ease-in-out",
  }

  const settingsLG = {
    dots: true,
    arrows: true,
    slidesToShow: 2,
    infinite: true,
    speed: 500,
    slidsToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    autoplay: true,
    autoplaySpeed: 1400,
    cssEase: "linear",
  }

  return <>
  <div className="lg:hidden">
    <HeroSlider {...settings}>
      {
        images.map((images, index)=>(
          <div className="w-full h-56 md:h-80 py-3" key={index}>
            <img src={`https://image.tmdb.org/t/p/original${images.backdrop_path}`} alt="Hero Banner"  className='w-full h-full rounded-md object-cover'/>
          </div>
        ))
      }
    </HeroSlider>
  </div>
  <div className="hidden lg:block">
     <HeroSlider {...settingsLG}>
      {
        images.map((images, index)=>(
          <div className="w-full h-96 px-2 py-3" key={index}>
            <img src={`https://image.tmdb.org/t/p/original${images.backdrop_path}`} alt="Hero Banner"  className='w-full h-full rounded-md object-cover'/>
          </div>
        ))
      }
    </HeroSlider>
  </div>
  </>
}

export default HeroCarousel