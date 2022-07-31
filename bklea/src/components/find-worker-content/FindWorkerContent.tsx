import styles from './FindWorkerContent.module.scss'
import { Column, Row } from '../../shared'
import TagCard from './TagCard'

const FindWorkerContent = () => {
    return (
        <div id={styles.findworkercontent}>
            <h2>
                Find Workers
            </h2>
            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {['plumbier', 'driver', 'Internet'].map(tag => (
                    <TagCard tag={tag.toLocaleUpperCase()}  />
                ))}
            </Row>

        </div>
    )
}

export default FindWorkerContent