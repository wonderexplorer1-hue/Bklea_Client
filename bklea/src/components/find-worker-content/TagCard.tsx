import Link from 'next/link'
import { Card } from '../../shared'

const TagCard = ({ tag }:any) => {
    return (
        <Card>
            <Link href={`find-workers/${tag}`}>{tag}</Link>
        </Card>
    )
}

export default TagCard