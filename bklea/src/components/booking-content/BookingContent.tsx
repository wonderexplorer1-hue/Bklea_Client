import { Row } from "../../shared"
import BookingCard from "./BookingCard"
import styles from './BookingContent.module.scss'


const BookingContent = () => {
    return (
        <div id={styles.bookingContent}>
            <h2>
                Items Available for Booking
            </h2>

            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {['Driver','Car Wash','Utensils'].map(data => (
                    <BookingCard data={data} path={'booking'} />
                ))}
            </Row>
        </div>
    )
}

export default BookingContent