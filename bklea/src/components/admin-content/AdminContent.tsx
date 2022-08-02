import { Card, Line, Row, TextInput } from "../../shared"
import styles from './AdminContent.module.scss'

const AdminContent = ({pages=['Home', 'Register', 'Booking']}) => {
    return (
        <div id={styles.admin}>
            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {pages.map((page: any) => (
                    <Card>
                        {page}
                    </Card>  
                ))}
            </Row>
        </div>
    )
}

export default AdminContent