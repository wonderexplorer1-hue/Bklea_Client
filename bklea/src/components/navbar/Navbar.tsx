import styles from './Navbar.module.scss'
import Image from 'next/image'
import worker from '../../../public/worker.jpeg'
import Link from 'next/link'

const Navbar = () => {
    return (
        <div id={styles.navbar}>
            <section>
                <Link href={'/'}><h1>BKLEA</h1></Link>
            </section>
            <section>

            </section>
        </div>
    )
}

export default Navbar