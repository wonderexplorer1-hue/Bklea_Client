import { ADMIN_CODE } from "../../lib/Strings"
import { TextInput } from "../../shared"
import styles from './AdminContent.module.scss'

const regEx: RegExp = /((<script>)+|(Javascript)+)/g

const AdminAuthContent = () => {
    const onSubmitted = (e:any) => {
        e.preventDefault()
        const inputVal: string = e.target[0].value
        if (regEx.test(inputVal)) {
            return 
        }

        sessionStorage.setItem(ADMIN_CODE, inputVal)
        location.reload()
    }

    return (
        <div id={styles.adminAuth}>
            
            <form 
                onSubmit={onSubmitted}
            >
                <b><h2>Enter Admin Secret Code</h2></b>
                <TextInput 
                    className={styles.textInput}
                    label={'Secret Code'}
                    labelId={'secretCode'}
                    type={'text'}
                />

                <TextInput
                    type={'submit'}
                    value={'Submit'}
                    labelId={'submit'}
                />

            </form>
        </div>
    )
}

export default AdminAuthContent