import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import BookingContent from '../../src/components/booking-content/BookingContent'
import SmallHeader from '../../src/components/header/SmallHeader'
import { locationURL } from '../../src/lib/urls'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const Booking: NextPage = ({ bookingItems=[] }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div>
      <SmallHeader title={'Booking (Louer)'} />
      <BookingContent bookingItems={bookingItems}  />
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const bookingItems = await (await fetch(`${locationURL}/api/booking`)).json()

    return {
      props: {
          bookingItems
      }
    }
  } catch (error) {
      return {
          props: {
              bookingItems:[]
          }
      }
  }
}


export default Booking
