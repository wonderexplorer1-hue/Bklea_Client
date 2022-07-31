import type { NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import { useRouter } from 'next/router'
import WorkerTagListContent from '../../src/components/find-worker-content/WorkerTagListContent'
// import Head from 'next/head'
// import Image from 'next/image'
// import styles from '../styles/Home.module.css'

const FindWorkerTag: NextPage = () => {
    const router = useRouter()
    const { workerTagList } = router.query

    return (
        <div>
            <SmallHeader title={workerTagList} />
            <WorkerTagListContent />
        </div>
    )
}

export default FindWorkerTag
