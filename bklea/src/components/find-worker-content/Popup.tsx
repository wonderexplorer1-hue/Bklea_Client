import { Worker } from "../../lib/types"
import { Column, Line, Row } from "../../shared"
import styles from './FindWorkerContent.module.scss'

const Popup = ({ data, close }: any) => {
    console.log(data)
    const worker: Worker = data
    
    return (
        <div className={styles.popup}>
            <div className={styles.blur}></div>
            <div className={styles.close} onClick={close}>X</div>
            <Column styles={{ width: '50%' }} className={styles.content}> 
                <h2>{worker.fullname}</h2>
                <Row 
                    alignHorizontal={'space-between'}
                    styles={{ width: '100%' }}
                    className={styles.row}
                >
                    <p>Profession</p>
                    <p>{worker.profession}</p>
                </Row>
                <Line />
                <Row 
                    alignHorizontal={'space-between'}
                    styles={{ width: '100%' }}
                    className={styles.row}
                >
                    <p>Contact Info</p>
                    <p>{worker.phonenumber}</p>
                </Row>
                <Line />
                <Row 
                    alignHorizontal={'space-between'}
                    styles={{ width: '100%' }}
                    className={styles.row}
                >
                    <p>What I do</p>
                    <p>{worker.description}</p>
                </Row>
            </Column>
        </div>
    )
}

export default Popup