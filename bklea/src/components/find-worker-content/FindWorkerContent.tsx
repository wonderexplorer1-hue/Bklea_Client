import styles from './FindWorkerContent.module.scss'
import { Row } from '../../shared'
import TagCard from './TagCard'
import { Tag } from '../../lib/types'

const FindWorkerContent = ({ tags }: any) => {
    return (
        <div id={styles.findworkercontent}>
            <h2>
                Find Workers
            </h2>
            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {tags.map((tag:Tag) => (
                    <TagCard key={tag} tag={tag.name}  />
                ))}
            </Row>
        </div>
    )
}

export default FindWorkerContent