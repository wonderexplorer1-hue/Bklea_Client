import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import AdminBookingItemContent from '../../../src/components/admin-content/AdminBookingItemContent'
import AdminHeaderContent from '../../../src/components/admin-content/AdminHeaderContent'
import { checkSecret } from '../../../src/lib/functions'
import { ADMIN_CODE } from '../../../src/lib/Strings'
import { Booking } from '../../../src/lib/types'
import { locationURL } from '../../../src/lib/urls'

type PageProps ={ 
    bookingItem: Booking
}

const BookingItem: NextPage = ({ bookingItem=[] }: InferGetStaticPropsType<typeof getStaticProps>) => {
    const [isAdmin, setAdminStatus] = useState<boolean>(false)
    // const [bookingItems, setItem] = useState<Booking | null>(null)

    useEffect(() => {
        const code: string|null = sessionStorage.getItem(ADMIN_CODE)
        // const item = sessionStorage.getItem('bookingItem')
        // if (item) setItem(JSON.parse(item))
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

// This function gets called at build time
export const getStaticPaths: GetStaticPaths = async () => {
    // Call an external API endpoint to get posts
    try {
        const bookingItems = await (await fetch(`${locationURL}/api/booking`)).json()
  
        // Get the paths we want to pre-render based on posts
        const paths = bookingItems.map((item: Booking) => ({
            params: { bookingItem: item.name },
        }))
      
        // We'll pre-render only these paths at build time.
        // { fallback: false } means other routes should 404.
        return { paths, fallback: false }
    } catch (error) {
        return { paths:[], fallback: false }
    }

}

export const getStaticProps: GetStaticProps = async ({ params }) => {

    try {
        const bookingItem = await (await fetch(`${locationURL}/api/booking/${params?.bookingItem}`)).json()

        console.log('Booking items!!!!!!!!', bookingItem[0])
        return {
            props: {
                bookingItem: bookingItem[0]
            }
        }
        
    } catch (error) {
        return {
            props: {
                bookingItem: {
                    _id: 'Error',
                    description: 'error',
                    email: 'error',
                    images: [],
                    name: 'error',
                    phonenumber: 33333333
                }     
            }
        }
    } 
}

export default BookingItem
