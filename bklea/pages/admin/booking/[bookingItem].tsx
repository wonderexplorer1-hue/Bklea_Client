import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import AdminHeaderContent from '../../../src/components/admin-content/AdminHeaderContent'
import BookingItemContent from '../../../src/components/booking-content/BookingItemContent'
import { checkSecret } from '../../../src/lib/functions'
import { ADMIN_CODE } from '../../../src/lib/Strings'

const BookingItem: NextPage = () => {
    const router = useRouter()
    const { bookingItem } = router.query
    const [isAdmin, setAdminStatus] = useState<boolean>(false)

    useEffect(() => {
        const code: string|null = sessionStorage.getItem(ADMIN_CODE)
        if (code) {
            checkSecret(code).then((val:boolean) => {
                setAdminStatus(val)
            })
        }
    }, [])

    if (isAdmin) {
        return (
            <div>
                <AdminHeaderContent />
                <BookingItemContent />
            </div>
        )
    }

    return (
        <div>
            <p>Only Admins Can Access these page</p>
            Click here if you are an admin <Link href={'/admin'}>I am admin</Link>
        </div>
    )
}


export default BookingItem
