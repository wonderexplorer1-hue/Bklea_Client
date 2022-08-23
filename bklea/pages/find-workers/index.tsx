import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import FindWorkerContent from '../../src/components/find-worker-content/FindWorkerContent'
import { locationURL } from '../../src/lib/urls'

const FindWorker: NextPage = ({ tags }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div>
      <SmallHeader title={'Find Workers'} />
      <FindWorkerContent tags={tags} />
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const tags = await (await fetch(`${locationURL}/api/tags`)).json()
  
    return {
      props: {
        tags
      }
    }
  } catch (error) {
    return {
      props: {
        tags: []
      }
    }
  }

}

export default FindWorker
