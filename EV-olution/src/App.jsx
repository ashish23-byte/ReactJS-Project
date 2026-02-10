import React, { useEffect, useState } from 'react'
import Background from './Components/Background/Background'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'

const App = () => {

   const heroData = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to", text2: "your passion" }
  ]

  const [heroCount, setHeroCount] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);

// useEffect(() => {
//   const interval = setInterval(() => {
//     setHeroCount((count) => (count === 2 ? 0 : count + 1))
//   }, 3000)

//   return () => clearInterval(interval)
// }, [])


  return (
    <div className="relative h-screen w-full overflow-hidden">

    
      <div className="absolute inset-0 z-0">
        <Background playStatus={playStatus} heroCount={heroCount} />
      </div>

     
      <div className="relative z-20">
        <Navbar />
      </div>
        <div className="relative z-20">
        <Hero
          heroData={heroData[heroCount]}
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          playStatus={playStatus}
          setPlayStatus={setPlayStatus}
        />
      </div>

    </div>
  )
}

export default App
