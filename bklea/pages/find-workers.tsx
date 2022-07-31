import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import SmallHeader from '../src/components/header/SmallHeader'
import FindWorkerContent from '../src/components/find-worker-content/FindWorkerContent'
import sanityClient from '../config/sanityClient'

const FindWorker: NextPage = ({}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div>
      <SmallHeader title={'Find Workers'} />
      <FindWorkerContent />
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  sanityClient.fetch('*[_type == "worker"]').then((data) => {
    console.log(data)
  })

  return {
      props: {
          // aboutText: about,
          // skills: skills,
          // projects: projects
      }
  }
}

export default FindWorker
