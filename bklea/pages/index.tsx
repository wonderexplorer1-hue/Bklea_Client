import type { NextPage } from 'next'
import Head from 'next/head'
import Header from '../src/components/header/Header'
import HomeContent from '../src/components/home-content/HomeContent'


const Home: NextPage = () => {
  return (
    <div>
      <Header />
      <HomeContent />
    </div>
  )
}

export default Home
