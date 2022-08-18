import Link from 'next/link'
import { Card } from '../../shared'

const BookingCard = ({ data, path }:any) => {
    return (
        <Card>
            <Link href={`/${path}/${data}`}>{data}</Link>
        </Card>
    )
}

export default BookingCard