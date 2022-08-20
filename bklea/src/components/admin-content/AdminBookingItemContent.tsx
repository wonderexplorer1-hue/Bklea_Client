import { useState } from "react"
import urlFor, { publicSanityClient } from "../../../config/imageURL"
// import sanityClient from "../../../config/sanityClient"
import { Booking } from "../../lib/types"
import { locationURL } from "../../lib/urls"
import { Button, TextArea, TextInput } from "../../shared"
import BookingItemContent from "../booking-content/BookingItemContent"
import styles from "./AdminContent.module.scss"


type PropData = {
    bookingItem: Booking | null
}

type AdminPropData = {
    bookingItem: Booking | null
}

const EditBookingForm = ({ bookingItem }: PropData) => {
    const [isDisabled, setIsDisabled] = useState<boolean>(false)

    const onRegisterSubmitted = (e:any) => {
        e.preventDefault()
        const phonenumberFormat = /^\d{8}$/
        setIsDisabled(true)
    
        let name = e.target[0].value,
            cphonenumber = e.target[1].value,
            cemail = e.target[2].value,
            description = e.target[4].value;
            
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
            method: 'UPDATE',
            body: JSON.stringify({
                ...bookingItem,
                name, 
                phonenumber: cphonenumber, 
                email: cemail, 
                description, 
            })
        })
        .then((res) => {
            console.log(res)
            setIsDisabled(false)
            // location.href = '/success'
        })
        .catch(_ => { setIsDisabled(false) })
    }

    return (
        <div className={styles.formContent}>
            <h2>Edit Booking Item</h2>
            <form 
                onSubmit={onRegisterSubmitted} 
                id={styles.adminBookinContentForm}>
                <TextInput 
                    defaultValue={bookingItem?.phonenumber}
                    className={styles.textInput}
                    label={'Contact Phone Number'}
                    labelId={'cphonenumber'}
                    type={'number'}
                />
                <TextInput 
                    defaultValue={bookingItem?.email}
                    className={styles.textInput}
                    label={'Contact Email Address'}
                    labelId={'cemail'}
                    type={'email'}
                />
                <TextArea 
                    defaultValue={bookingItem?.description}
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
        </div>
    )
}

const AddImageForm = ({ bookingItem }: PropData) => {

    const onSubmitted  = (e: any) => {
        // const reader = new FileReader()
        e.preventDefault()
        const file = e.target[0].files[0]
        console.log('FILE', file)
        if (
            bookingItem && (
            file.type === 'image/png' ||
            file.type === 'image/svg' ||
            file.type === 'image/jpeg' ||
            file.type === 'image/gif' ||
            file.type === 'image/tiff')
        ) {
            publicSanityClient.assets.upload('image', file, { 
                contentType: file.type, 
                filename: file.name 
            }).then(doc => {
                const newBookingImg: Booking = { 
                    ...bookingItem,
                    images: [ ...bookingItem.images, doc.url ]
                }

                fetch(`${locationURL}/api/booking`, {
                    method: 'PATCH',
                    body: JSON.stringify(newBookingImg)
                })
                // .then((res2) => (res2.json()))
                .then(res3 => {
                    location.href = '/admin'
                    console.log(res3)
                })
            })
            .catch(e => console.log(e))

        }
    }

    return (
        <div className={styles.formContent}>
            <h2>Add An Image</h2>
            <form onSubmit={onSubmitted} id={styles.adminBookinContentForm}>
                <label className={styles.textInput}>Add Image</label>
                <input
                    type={'file'}
                    accept="image/png,image/svg,image/jpeg,image/gif,image/tiff"
                    // multiple
                    // onChange={upLoaded}
                    // disabled={state.submitted}
                />
                <TextInput 
                    className={styles.textInput}
                    type={'submit'}
                    value={'REGISTER'}
                    // isDisabled={isDisabled}
                />
            </form>
        </div>
    )
}


const AdminBookingItemContent = ({ bookingItem }: PropData) => {
    const [whitchContent, showWhichContent] = useState<string>('Content')

    return (
        <div id={styles.adminBookingItemContent}>
            {whitchContent === 'Content' && 
                <Button 
                    text={'Edit Booking Item Info'} 
                    styles={{ marginLeft: '10%' }}
                    onClick={() => showWhichContent('EditForm')} />}

            {whitchContent === 'EditForm' && <EditBookingForm bookingItem={bookingItem} />}
            {whitchContent === 'Content' && <BookingItemContent bookingItem={bookingItem} />}
            {whitchContent === 'AddImage' && <AddImageForm bookingItem={bookingItem} />}

            {whitchContent === 'Content' && 
                <Button 
                    text={'Add Image'}
                    styles={{ marginLeft: '10%'}}
                    onClick={() => showWhichContent('AddImage')} />}
            {whitchContent !== 'Content' && 
                <Button 
                    text={'Cancel'}
                    styles={{ marginLeft: '10%', backgroundColor: 'red', color: 'white' }}
                    onClick={() => showWhichContent('Content')} />}
        </div>
    )
}

export default AdminBookingItemContent