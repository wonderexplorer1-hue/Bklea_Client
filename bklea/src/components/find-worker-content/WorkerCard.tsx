import styles from './FindWorkerContent.module.scss'

const WorkerCard = ({ worker, showPopup }: any) => {
    return (
        <div id={styles.wokercard} onClick={showPopup}>
            <p>{worker.fullname}</p>
            <small>{worker.profession.toUpperCase()}</small>
        </div>
    )
}

export default WorkerCard