import type { NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import { useRouter } from 'next/router'
import WorkerTagListContent from '../../src/components/find-worker-content/WorkerTagListContent'
import { useState } from 'react'
import Popup from '../../src/components/find-worker-content/Popup'



const FindWorkerTag: NextPage = () => {
    const router = useRouter()
    const { workerTagList }:any = router.query
    const [worker, setWorker] = useState<Worker | null>(null)
    
    const showPopup = (data:Worker) => {
        setWorker(data)
        console.log("DATA", worker)
    }

    return (
        <div>
            {worker && <Popup data={worker} close={() => setWorker(null)} />}
            <SmallHeader title={workerTagList} />
            <WorkerTagListContent 
                tag={workerTagList} 
                showPopup={(data:Worker) => showPopup(data)} />
        </div>
    )
}

export default FindWorkerTag
