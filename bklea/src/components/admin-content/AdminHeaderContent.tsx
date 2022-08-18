import { Line } from "../../shared"
import HeadInfo from "../header/HeadInfo"
import styles from './AdminContent.module.scss'

const AdminHeaderContent = () => {
    // const onSubmitted = (e:any) => {
    //     e.preventDefault()
    //     fetch('/api/adminAuth', {
    //         method: 'POST',
    //         body: JSON.stringify({
    //             secretCode: '134'
    //         })
    //     })
    //     .then(res => res.json())
    //     .then(res => console.log(res))
    //     .catch(err => console.log(err))
    // }

    return (
        <div id={styles.adminHeader}>
            <HeadInfo />
            <h1>Bklea Admin</h1>
            <Line />
        </div>
    )
}

export default AdminHeaderContent