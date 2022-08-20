import { Column, Row } from "../../shared"
import Image from 'next/image'
import styles from './BookingContent.module.scss'
import { Booking } from "../../lib/types"

type AppProps = {
    bookingItem: Booking | null
}

const BookingItemContent = ({ bookingItem }: AppProps) => {
    return (
        <div id={styles.bookingItemContent}>
            <h2>
                Available To Book
            </h2>

            <Column className={styles.column} alignHorizontal='flex-start'>
                <h3>Description</h3>
                <article>
                    {bookingItem && bookingItem.description}
                </article>
                <h3>Please Contact Us To Proceed With The Booking</h3>
                <p>Phone Number: {bookingItem && bookingItem.phonenumber}</p>
                <p>Email: {bookingItem && bookingItem.email}</p>

                <Row id={styles.imageswrapper} alignHorizontal='flex-start'>
                    {bookingItem?.images.map((imageURL, ind:number) => (
                        <div key={ind} className={styles.imageWrapper}>
                            <Image
                                objectPosition={'relative'}
                                layout="fill"
                                objectFit="contain"
                                src={imageURL}
                                alt={'images for booking'}
                            />
                        </div>
                    ))}
                </Row>
            </Column>
        </div>
    )
}

export default BookingItemContent