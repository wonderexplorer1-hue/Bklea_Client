import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
// import { useRouter } from 'next/router'
import BookingItemContent from '../../src/components/booking-content/BookingItemContent'
// import { useEffect, useState } from 'react'
import { Booking } from '../../src/lib/types'
import { locationURL } from '../../src/lib/urls'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const BookingItem: NextPage = ({bookingItem}: InferGetStaticPropsType<typeof getStaticProps> ) => {
    // const router = useRouter()
    // const { bookingName } = router.query
    // const [bookingItems, setItem] = useState<Booking | null>(null)

    // useEffect(() => {
    //     const item = sessionStorage.getItem('bookingItem')
    //     if (item) setItem(JSON.parse(item))
    // }, [])

    return (
        <div>
            <SmallHeader title={bookingItem.name} />
            <BookingItemContent bookingItem={bookingItem} />
        </div>
    )
}

export const getStaticPaths: GetStaticPaths = async () => {
    // Call an external API endpoint to get posts
    try {
        const bookingItems = await (await fetch(`${locationURL}/api/booking`)).json()
  
        // Get the paths we want to pre-render based on posts

        const paths = bookingItems.map((item: Booking) => ({
            params: { bookingItem: item.name },
        }))
      
        // We'll pre-render only these paths at build time.
        // { fallback: false } means other routes should 404.
        return { paths, fallback: false }
    } catch (error) {
        return { paths:[], fallback: false }
    }
  
}

export const getStaticProps: GetStaticProps = async ({ params }) => {

    try {
        const bookingItem = await (await fetch(`${locationURL}/api/booking/${params?.bookingItem}`)).json()
        console.log('items', bookingItem)
        return {
            props: {
                bookingItem: bookingItem[0]
            }
        }
    } catch (error) {
        return {
            props: {
                bookingItem:  {
                    _id: 'Error',
                    description: 'error',
                    email: 'error',
                    images: [],
                    name: 'error',
                    phonenumber: 33333333
                }   
            }
        }
        
    }
}


export default BookingItem
