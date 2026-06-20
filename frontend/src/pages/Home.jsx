import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BastSeller from '../components/BastSeller'
import OurPolicy from '../components/OurPolicy'
import NewslatterBox from '../components/NewslatterBox'

function Home() {
  return (
    <div>
      <Hero/>
      <LatestCollection/>
      <BastSeller/>
      <OurPolicy/>
      <NewslatterBox/>
    </div>
  )
}

export default Home
