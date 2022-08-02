import { useEffect, useState } from 'react'
import { locationURL } from '../../lib/urls'
import styles from './FindWorkerContent.module.scss'
import Popup from './Popup'
import WorkerCard from './WorkerCard'


const WorkerTagListContent = ({ tag, showPopup }: any) => {
    const [workers, setWorkers] = useState<Worker[]>()

    const getWorkers = () => {
        fetch(`${locationURL}/api/workers?tag=${tag}`)
        .then((data) => {
            return data.json()
        })
        .then((data) => {
            console.log('Data', data)
            setWorkers(data)
        })
    }

    useEffect(() => {
        if (tag) getWorkers()
    }, [tag])
    
    return (
        <div id={styles.workertaglist}>
            <div className={styles.div}>
                {workers && workers.map((worker:Worker) => (
                    <WorkerCard worker={worker} showPopup={() => showPopup(worker)} />
                ))}
            </div>
        </div>
    )
}

export default WorkerTagListContent