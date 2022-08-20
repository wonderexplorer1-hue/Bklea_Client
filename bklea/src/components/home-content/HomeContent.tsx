import Link from 'next/link'
import styles from './HomeContent.module.scss'

const HomeContent = () => {
    return (
        <div id={styles.homecontent}>
            <h1>Services</h1>
            <div id={styles.services}>
                <Link href={'/register'}><button>Register</button></Link>
                <Link href={'/find-workers'}><button>Find Workers</button></Link>
                <Link href={'/booking'}><button>Booking</button></Link>
            </div>
            {/* <h1>Contacts</h1>
            <div>
                Address and phone number here
            </div> */}
        </div>
    )
}

export default HomeContent