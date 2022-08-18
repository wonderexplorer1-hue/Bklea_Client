import type { NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import { useRouter } from 'next/router'
import BookingItemContent from '../../src/components/booking-content/BookingItemContent'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const BookingItem: NextPage = () => {
    const router = useRouter()
    const { bookingItem } = router.query

    return (
        <div>
            <SmallHeader title={bookingItem} />
            <BookingItemContent />
        </div>
    )
}

export default BookingItem
