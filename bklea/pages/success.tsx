import type { NextPage } from 'next'
import Link from 'next/link'

const Success: NextPage = () => {
  return (
    <div>
      Success
      <Link href={'/'}>Return Home</Link>
    </div>
  )
}

export default Success
