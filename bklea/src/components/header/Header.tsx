import styles from './Header.module.scss'
import homeStyles from '../home-content/HomeContent.module.scss'
import Image from 'next/image'
import worker from '../../../public/worker.jpeg'
import Navbar from '../navbar/Navbar'
import Link from 'next/link'
import HeadInfo from './HeadInfo'

const Header = () => {
    return (
        <div id={styles.header}>
            <HeadInfo />
            <Navbar />
            <Image 
                objectPosition={'absolute'}
                layout="fill"
                objectFit="cover"
                src={worker}
                alt={'home image'}
            />
            <div className={styles.sectionWrapper}>
                <section>
                    <h1>Fast</h1>
                    <h1>Reliable</h1>
                    <h1>Dependable</h1>
                </section>

                <section>
                    <p style={{ fontSize: '1.2em'}}>
                        Bklea provides services to increase opportunities for workers to find
                        work and people to order items based on their needs. Bklea focuses on customer
                        service to provide the best experience to its clients.  
                    </p>
                    <Link href={`#${homeStyles.homecontent}`}>
                        <button>
                            Get Started
                        </button>
                    </Link>
                </section>
            </div>
        </div>
    )
}

export default Header