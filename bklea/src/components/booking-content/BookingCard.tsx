import Link from 'next/link'
import { Card } from '../../shared'

const BookingCard = ({ data }:any) => {
    return (
        <Card>
            <Link href={`/booking/${data}`}>{data}</Link>
        </Card>
    )
}

export default BookingCard