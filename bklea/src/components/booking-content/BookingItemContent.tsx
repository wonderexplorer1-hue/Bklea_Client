import { Column, Row } from "../../shared"
import Image from 'next/image'
import worker from '../../../public/worker.jpeg'
import styles from './BookingContent.module.scss'


const BookingItemContent = ({ bookingItem }: any) => {
    return (
        <div id={styles.bookingItemContent}>
            <h2>
                Available To Book
            </h2>

            <Column className={styles.column} alignHorizontal='flex-start'>
                <h3>Description</h3>
                <article>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere quas totam voluptate quibusdam labore deleniti animi eos consequuntur minus saepe. Fugit reprehenderit deleniti repellat, nam veniam soluta accusantium est in!
                </article>
                <h3>Please Contact Us To Proceed With The Booking</h3>
                <p>Phone Number:</p>
                <p>Email:</p>

                <Row id={styles.imageswrapper} alignHorizontal='space-between'>
                    {['Driver','Car Wash','Utensils'].map(data => (
                        <div className={styles.imageWrapper}>
                            <Image 
                                objectPosition={'relative'}
                                layout="fill"
                                objectFit="cover"
                                src={worker}
                            />
                        </div>

                    ))}
                </Row>
            </Column>
        </div>
    )
}

export default BookingItemContent