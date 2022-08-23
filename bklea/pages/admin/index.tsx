import type { GetStaticProps, NextPage } from 'next'
import { useEffect, useState } from 'react'
import { checkSecret } from '../../src/lib/functions'
import AdminContent from '../../src/components/admin-content/AdminContent'
import AdminHeaderContent from '../../src/components/admin-content/AdminHeaderContent'
import AdminAuthContent from '../../src/components/admin-content/AdminAuthContent'

const Admin: NextPage = () => {
  const [isAdmin, setAdminStatus] = useState<boolean>(false)

  useEffect(() => {
    const code: string|null = sessionStorage.getItem('code')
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
        <AdminContent />
      </div>
    )
  }

  return (
    <div>
      <AdminHeaderContent />
      <AdminAuthContent />
    </div>
  )
}

// export const getStaticProps: GetStaticProps = async () => {
//   // const { about, skills, projects } = getAboutString()

//   return {
//     props: {
      
//     }
//   }
// }


export default Admin
