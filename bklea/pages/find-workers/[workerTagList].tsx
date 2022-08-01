import type { NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import { useRouter } from 'next/router'
import WorkerTagListContent from '../../src/components/find-worker-content/WorkerTagListContent'



const FindWorkerTag: NextPage = () => {
    const router = useRouter()
    const { workerTagList }:any = router.query

    return (
        <div>
            <SmallHeader title={workerTagList} />
            <WorkerTagListContent tag={workerTagList} />
        </div>
    )
}

export default FindWorkerTag
