import styles from './FindWorkerContent.module.scss'

const WorkerCard = ({ worker }: any) => {
    return (
        <div id={styles.wokercard}>
            <p>{worker.fullname}</p>
            <small>{worker.profession.toUpperCase()}</small>
        </div>
    )
}

export default WorkerCard