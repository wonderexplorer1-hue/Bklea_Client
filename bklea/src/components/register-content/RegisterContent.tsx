import styles from './RegisterContent.module.scss'
import ReCAPTCHA from 'react-google-recaptcha'
import { SelectMulti, TextArea, TextInput } from "../../shared"
import { useState } from 'react'
import { SelectInputOption } from '../../lib/types'
import { locationURL } from '../../lib/urls'

const RegisterContent = ({ tags }: any) => {
    const [tagVals, addTags] = useState<SelectInputOption[]>()
    const [isDisabled, setIsDisabled] = useState<boolean>(false)
    const onSelectTag = (val:SelectInputOption) => {
        if (!tagVals) {
            addTags([val])
        } else {
            const newVals:SelectInputOption[] = [ ...tagVals, val]
            addTags(newVals)
        }   
    }

    const removeTag = (valTorm: SelectInputOption) => {
        if (!tagVals) return

        const newVals:SelectInputOption[] = tagVals.filter(val => val.value !== valTorm.value)
        addTags(newVals)
    }

    const onRegisterSubmitted = (e:any) => {
        e.preventDefault()
        const phonenumberFormat = /^\d{8}$/
        setIsDisabled(true)
    
        let fullname = e.target[0].value,
            profession = e.target[1].value,
            phonenumber = e.target[2].value, 
            password = e.target[3].value, 
            description = e.target[4].value, 
            tags = tagVals?.map(val => (val.name))
            console.log(tags)
        if (fullname.length < 2) {
            console.log('name required')
            setIsDisabled(false)
            return
        }
        if (!phonenumberFormat.test(phonenumber)) {
            console.log('phone number error')
            setIsDisabled(false)
            return
        }
        if (password.length < 3) {
            console.log('password not long enough')
            setIsDisabled(false)
            return
        }
        if (!tags || tags?.length === 0) {
            console.log('need tags')
            setIsDisabled(false)
            return
        }
        if (description.length < 10) {
            console.log('description not long enough')
            setIsDisabled(false)
            return
        }

        phonenumber = parseInt(phonenumber)
        
        fetch(`${locationURL}/api/register`, {
            method: 'POST',
            body: JSON.stringify({
                fullname, profession, phonenumber, password, description, tags
            })
        }).then((res) => {
            console.log(res)
            location.href = '/success'
        })
        .catch(err => { setIsDisabled(false) })
    }

    return (
        <div id={styles.regitercontent}>
            <h2>
                Register For Work Opportunities
            </h2>
            <form  onSubmit={onRegisterSubmitted}>
                <TextInput 
                    className={styles.textInput}
                    label={'Full Name'}
                    labelId={'fullname'}
                />

                <TextInput 
                    className={styles.textInput}
                    label={'Profession'}
                    labelId={'profession'}
                />

                <TextInput 
                    className={styles.textInput}
                    label={'Phone Number'}
                    labelId={'phonenumber'}
                    type={'number'}
                    placeholder={"Ex: 00000000, pas d'espace ou (-)"}
                />

                <TextInput 
                    className={styles.textInput}
                    label={'Password'}
                    labelId={'password'}
                    type={'password'}
                />

                <SelectMulti 
                    className={styles.textInput}
                    label={'Tags'}
                    labelId={'tags'}
                    values={tagVals}
                    onSelect={onSelectTag}
                    remove={removeTag}
                    options={tags}
                />

                <TextArea 
                    className={styles.textInput}
                    label={'Description'}
                    labelId={'description'}
                    placeholder={'tell us about what you do, 10 mot ou plus'}
                />

                <ReCAPTCHA size="normal" sitekey="12346" />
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

export default RegisterContent