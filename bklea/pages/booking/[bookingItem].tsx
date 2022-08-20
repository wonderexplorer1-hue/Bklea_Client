import type { NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import { useRouter } from 'next/router'
import BookingItemContent from '../../src/components/booking-content/BookingItemContent'
import { useEffect, useState } from 'react'
import { Booking } from '../../src/lib/types'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const BookingItem: NextPage = () => {
    const router = useRouter()
    const { bookingName } = router.query
    const [bookingItem, setItem] = useState<Booking | null>(null)

    useEffect(() => {
        const item = sessionStorage.getItem('bookingItem')
        if (item) setItem(JSON.parse(item))
    }, [])

    return (
        <div>
            <SmallHeader title={bookingName} />
            <BookingItemContent bookingItem={bookingItem} />
        </div>
    )
}

export default BookingItem
