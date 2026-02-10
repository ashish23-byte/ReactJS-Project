import React from 'react'
import arrow_btn from '../../assets/arrow_btn.png'
import play_icon from '../../assets/play_icon.png'
import pause_icon from '../../assets/pause_icon.png'

const Hero = ({
  heroData,
  setHeroCount,
  heroCount,
  setPlayStatus,
  playStatus
}) => {
  return (
    <div className="mt-20 ml-10 text-white">

    
      <div>
        <p className="text-5xl font-semibold">{heroData.text1}</p>
        <p className="text-5xl font-semibold">{heroData.text2}</p>
      </div>

     
      <div className="flex items-center gap-3 mt-6 cursor-pointer">
        <p>Explore the features</p>
        <img src={arrow_btn} alt="arrow" />
      </div>

    
      <div className="flex  items-center gap-8 mt-56">

       
      <ul className="flex gap-3">
  <li
    onClick={() => setHeroCount(0)}
    className={`w-4 h-4 rounded-full cursor-pointer ${
      heroCount === 0 ? 'bg-orange-500' : 'bg-white'
    }`}
  ></li>

  <li
    onClick={() => setHeroCount(1)}
    className={`w-4 h-4 rounded-full cursor-pointer ${
      heroCount === 1 ? 'bg-orange-500' : 'bg-white'
    }`}
  ></li>

  <li
    onClick={() => setHeroCount(2)}
    className={`w-4 h-4 rounded-full cursor-pointer ${
      heroCount === 2 ? 'bg-orange-500' : 'bg-white'
    }`}
  ></li>
</ul>

        
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            onClick={() => setPlayStatus(!playStatus)}
            src={playStatus ? pause_icon : play_icon}
            alt="play pause"
          />
          <p>See the video</p>
        </div>

      </div>
    </div>
  )
}

export default Hero
