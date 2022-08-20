import { Button, Column, Row } from "../../shared"
import TabNav from "../../shared/TabNav"
import styles from "./AdminContent.module.scss"

const WorkerDataRow = ({ worker }:any) => {
    return (
        <Row>
            <Column>
                <p>{worker.fullName}</p>
                {worker.tags.map((tag:string) => (<p key={tag}>{tag}</p>))}
            </Column>
            
            <p>{worker.profession}</p>
            <p>{worker.description}</p>
            <Button  />
        </Row>
    )
}

const AdminRegisterContent = () => {
    return (
        <div id={styles.adminregistercontent}>
            <TabNav
                actions={[
                    {
                        text: 'All Workers',
                        callback: () => {}
                    },
                    {
                        text: 'Accepted Workers',
                        callback: () => {}
                    },
                    {
                        text: 'Rejected Workers',
                        callback: () => {}
                    },
                    {
                        text: 'Pending Workers',
                        callback: () => {}
                    },
                    {
                        text: 'Worker Tags',
                        callback: () => {}
                    }
                ]}
            />

            
        </div>
    )
}



export default AdminRegisterContent