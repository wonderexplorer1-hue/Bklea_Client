import type { NextPage } from 'next'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import AdminBookingItemContent from '../../../src/components/admin-content/AdminBookingItemContent'
import AdminHeaderContent from '../../../src/components/admin-content/AdminHeaderContent'
import { checkSecret } from '../../../src/lib/functions'
import { ADMIN_CODE } from '../../../src/lib/Strings'
import { Booking } from '../../../src/lib/types'

const BookingItem: NextPage = () => {
    const [isAdmin, setAdminStatus] = useState<boolean>(false)
    const [bookingItem, setItem] = useState<Booking | null>(null)

    useEffect(() => {
        const code: string|null = sessionStorage.getItem(ADMIN_CODE)
        const item = sessionStorage.getItem('bookingItem')
        if (item) setItem(JSON.parse(item))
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
                <AdminBookingItemContent bookingItem={bookingItem} />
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
