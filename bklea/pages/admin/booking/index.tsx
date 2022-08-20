import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import AdminBookingContent from '../../../src/components/admin-content/AdminBookingContent'
import AdminHeaderContent from '../../../src/components/admin-content/AdminHeaderContent'
import { checkSecret } from '../../../src/lib/functions'
import { ADMIN_CODE } from '../../../src/lib/Strings'
import { locationURL } from '../../../src/lib/urls'

const BookingAdmin: NextPage = ({ bookingItems=[] }: InferGetStaticPropsType<typeof getStaticProps>) => {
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
                <AdminBookingContent bookingItems={bookingItems} />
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

export const getStaticProps: GetStaticProps = async () => {
    const bookingItems = await (await fetch(`${locationURL}/api/booking`)).json()
    console.log('items', bookingItems)

    return {
        props: {
            bookingItems
        }
    }
}

export default BookingAdmin
