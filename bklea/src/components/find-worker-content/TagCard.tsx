import Link from 'next/link'
import { Card } from '../../shared'
import styles from './FindWorkerContent.module.scss'

const TagCard = ({ tag }:any) => {
    return (
        <Card>
            <Link href={`find-workers/${tag}`}>
                <p id={styles.cardText}>{tag.toUpperCase()}</p>
            </Link>
        </Card>
    )
}

export default TagCard