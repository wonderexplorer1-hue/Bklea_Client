import type { NextPage } from 'next'
import BookingContent from '../../src/components/booking-content/BookingContent'
import SmallHeader from '../../src/components/header/SmallHeader'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const Booking: NextPage = () => {
  return (
    <div>
      <SmallHeader title={'Booking (Louer)'} />
      <BookingContent />
    </div>
  )
}

export default Booking
