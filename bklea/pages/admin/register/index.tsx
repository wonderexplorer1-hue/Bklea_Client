import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import AdminHeaderContent from '../../../src/components/admin-content/AdminHeaderContent'
import AdminRegisterContent from '../../../src/components/admin-content/AdminRegisterContent'
import { checkSecret } from '../../../src/lib/functions'
import { ADMIN_CODE } from '../../../src/lib/Strings'

const RegisterAdmin: NextPage = () => {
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
                <AdminRegisterContent />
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

// export const getStaticProps: GetStaticProps = async () => {

//     return {
//         props: {
//             // tags
//         }
//     }
// }

export default RegisterAdmin
