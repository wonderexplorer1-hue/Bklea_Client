import Link from "next/link"
import { Card, Line, Row, TextInput } from "../../shared"
import styles from './AdminContent.module.scss'

const AdminContent = ({}) => {
    const pages=[
        {name: 'Home', path: 'home'}, 
        {name: 'Register', path: 'register'},
        {name: 'Booking', path: 'booking'},
    ]

    return (
        <div id={styles.admin}>
            <Row id={styles.cardswrapper} alignHorizontal='flex-start'>
                {pages.map((page: any, index: number) => (
                    <Card key={index}>
                        <Link href={`admin/${page.path}`}>
                            {page.name}
                        </Link>
                    </Card>  
                ))}
            </Row>
        </div>
    )
}

export default AdminContent