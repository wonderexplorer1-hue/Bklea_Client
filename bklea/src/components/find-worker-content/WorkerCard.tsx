import styles from './FindWorkerContent.module.scss'

const WorkerCard = ({ worker }: any) => {
    return (
        <div id={styles.wokercard}>
            {worker}
        </div>
    )
}

export default WorkerCard