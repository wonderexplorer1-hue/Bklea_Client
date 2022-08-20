import { useState } from "react"
import { Booking } from "../../lib/types"
import { locationURL } from "../../lib/urls"
import { Button, Column, Row, TextArea, TextInput } from "../../shared"
import BookingCard from "../booking-content/BookingCard"
import styles from "./AdminContent.module.scss"

type PropsData = {
    bookingItems: Booking[]
}

const AddBookingForm = () => {
    const [isDisabled, setIsDisabled] = useState<boolean>(false)

    const onRegisterSubmitted = (e:any) => {
        e.preventDefault()
        const phonenumberFormat = /^\d{8}$/
        setIsDisabled(true)
    
        let name = e.target[0].value,
            cphonenumber = e.target[1].value,
            cemail = e.target[2].value,
            description = e.target[3].value;
            
            // console.log(tags)
        if (name.length < 2) {
            console.log('name required')
            setIsDisabled(false)
            return
        }
        if (!phonenumberFormat.test(cphonenumber)) {
            console.log('phone number error')
            setIsDisabled(false)
            return
        }

        if (description.length < 10) {
            console.log('description not long enough')
            setIsDisabled(false)
            return
        }

        cphonenumber = parseInt(cphonenumber)
        
        fetch(`${locationURL}/api/booking`, {
            method: 'POST',
            body: JSON.stringify({
                name, cphonenumber, cemail, description, 
            })
        })
        .then((res) => {
            console.log(res)
            setIsDisabled(false)
            location.reload()
        })
        .catch(_ => { setIsDisabled(false) })
    }

    return (
        <form  onSubmit={onRegisterSubmitted} 
        id={styles.adminBookinContentForm}>
            <TextInput 
                className={styles.textInput}
                label={'Name'}
                labelId={'name'}
            />
            <TextInput 
                className={styles.textInput}
                label={'Contact Phone Number'}
                labelId={'cphonenumber'}
                type={'number'}
            />
            <TextInput 
                className={styles.textInput}
                label={'Contact Email Address'}
                labelId={'cemail'}
                type={'email'}
            />
            <TextArea 
                className={styles.textInput}
                label={'Description'}
                labelId={'description'}
                placeholder={'tell us about what you do, 10 mot ou plus'}
            />
            <TextInput 
                className={styles.textInput}
                type={'submit'}
                value={'REGISTER'}
                isDisabled={isDisabled}
            />
        </form>
    )
}

const AdminBookingContent = ({ bookingItems }: PropsData) => {
    const [addNewbooking, showAddNewBooking] = useState<boolean>(false)
    return (
        <div id={styles.adminBookingContent}>
            {!addNewbooking ? (
                <Button text={'Add Booking Item'} onClick={() => showAddNewBooking(true)} />
            ) : (
                <Button text={'Cancel'} onClick={() => showAddNewBooking(false)} />
            )}
            
            {addNewbooking ? (
                <AddBookingForm />
            ): (
                <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                    {bookingItems.map((data, ind) => (
                        <BookingCard key={ind} data={data} path={'admin/booking'} />
                    ))}
                </Row>
            )}
        </div>
    )
}

export default AdminBookingContent