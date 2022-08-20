import styles from './Header.module.scss'
import Image from 'next/image'
import worker from '../../../public/worker.jpeg'
import Navbar from '../navbar/Navbar'
import HeadInfo from './HeadInfo'

const SmallHeader = ({title}:any) => {
    return (
        <div id={styles.smallheader}>
            <HeadInfo />
            <Navbar />
            <Image 
                objectPosition={'absolute'}
                layout="fill"
                objectFit="cover"
                src={worker}
                alt={'header image'}
            />
            <div id={styles.overlay}></div>
            <h1>{title}</h1>
        </div>
    )
}

export default SmallHeader