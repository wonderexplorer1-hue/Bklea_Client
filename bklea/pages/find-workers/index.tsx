import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import SmallHeader from '../../src/components/header/SmallHeader'
import FindWorkerContent from '../../src/components/find-worker-content/FindWorkerContent'
import sanityClient from '../../config/sanityClient'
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
  const tags = await (await fetch(`${locationURL}/api/tags`)).json()
  console.log('TAGS', tags)

  return {
    props: {
      tags
    }
  }
}

export default FindWorker
