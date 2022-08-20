import { useRouter } from 'next/router'
import { Booking } from '../../lib/types'
import { Card } from '../../shared'

type PropsData = {
    data: Booking,
    path: string
}

const BookingCard = ({ data, path }:PropsData) => {
    const router = useRouter()
    const toBookingPage = () => {
        sessionStorage.setItem('bookingItem', JSON.stringify(data))
        router.push(`/${path}/${data.name}`)
    }  

    return (
        <Card onClick={toBookingPage}>
            <p>{data.name}</p>
        </Card>
    )
}

export default BookingCard