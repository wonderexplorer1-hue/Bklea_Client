import { Booking } from "../../lib/types"
import { Row } from "../../shared"
import BookingCard from "./BookingCard"
import styles from './BookingContent.module.scss'

type PropsData = {
    bookingItems: Booking[]
}

const BookingContent = ({ bookingItems }: PropsData) => {
    return (
        <div id={styles.bookingContent}>
            <h2>
                Items Available for Booking
            </h2>

            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {bookingItems.map((data, ind:number) => (
                    <BookingCard key={ind} data={data} path={'booking'} />
                ))}
            </Row>
        </div>
    )
}

export default BookingContent