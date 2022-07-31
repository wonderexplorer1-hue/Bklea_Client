import styles from './FindWorkerContent.module.scss'
import WorkerCard from './WorkerCard'

const WorkerTagListContent = ({ worker }: any) => {
    return (
        <div id={styles.workertaglist}>
            <div className={styles.div}>
                {[1,2,3,4].map(worker => (
                    <WorkerCard worker={worker} />
                ))}
            </div>
        </div>
    )
}

export default WorkerTagListContent