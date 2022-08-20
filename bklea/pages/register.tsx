import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import RegisterContent from '../src/components/register-content/RegisterContent'
import SmallHeader from '../src/components/header/SmallHeader'
import { locationURL } from '../src/lib/urls'

const Register: NextPage = ({ tags=[] }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div>
      <SmallHeader title={'Register'} />
      <RegisterContent tags={tags} />
    </div>
  )
}

// This function gets called at build time
export async function getStaticPaths() {
  // Call an external API endpoint to get posts
  const tags = await (await fetch(`${locationURL}/api/tags`)).json()

  // Get the paths we want to pre-render based on posts
  const paths = tags.map((tag: any) => ({
    params: {name: tag.name, value: tag._id}
  }))

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  // let tags = await (await fetch(`${locationURL}/api/tags`)).json()
  
  // tags = tags.map((tag: any) => ({name: tag.name, value: tag._id}))

  return {
    props: {
      tags: params
    }
  }
}

export default Register
