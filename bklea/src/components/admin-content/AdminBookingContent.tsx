import { useState } from "react"
import { locationURL } from "../../lib/urls"
import { Button, Column, Row, TextArea, TextInput } from "../../shared"
import BookingCard from "../booking-content/BookingCard"
import styles from "./AdminContent.module.scss"

const AddBookingForm = () => {
    const [files, setFiles] = useState<any[]>([])
    const [isDisabled, setIsDisabled] = useState<boolean>(false)
    
    const upLoaded  = (data: any) => {
        const reader = new FileReader()
        const cfiles = data.target.files

        // if (file) setFileInfo(file)

        reader.onload = async () => { 
            const buffer = new Uint8Array(reader.result)
            console.log('data', buffer)
            setFiles((prev:any) => ([...prev, buffer]))
        };

        for (let file of cfiles) reader.readAsArrayBuffer(file)
    }


    const onRegisterSubmitted = (e:any) => {
        e.preventDefault()
        const phonenumberFormat = /^\d{8}$/
        setIsDisabled(true)

        console.log(files)
    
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
        if (!files || files?.length === 0) {
            console.log('need tags')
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
            // location.href = '/success'
        })
        .catch(_ => { setIsDisabled(false) })
    }

    return (
        <form  onSubmit={onRegisterSubmitted} id={styles.adminbookincontent}>
            <TextInput 
                className={styles.textInput}
                label={'Name'}
                labelId={'name'}
            />
            <TextInput 
                className={styles.textInput}
                label={'Contact Phone Number'}
                labelId={'cphonenumber'}
            />
            <TextInput 
                className={styles.textInput}
                label={'Contact Email Address'}
                labelId={'cemail'}
            />

            {/* <label className={styles.textInput}>Add Images</label>
            <input
                type={'file'}
                accept=".jpg,.jpeg,.png,.svg"
                multiple
                onChange={upLoaded}
                // disabled={state.submitted}
            /> */}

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

const AdminBookingContent = () => {
    const [addNewbooking, showAddNewBooking] = useState<boolean>(false)
    return (
        <div id={styles.adminregistercontent}>
            <Button text={'Add Booking Item'} onClick={() => showAddNewBooking(true)} />

            {addNewbooking ? (
                <AddBookingForm />
            ): (
                <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                    {['Driver','Car Wash','Utensils'].map(data => (
                        <BookingCard data={data} path={'admin/booking'} />
                    ))}
                </Row>
            )}
        </div>
    )
}

export default AdminBookingContent