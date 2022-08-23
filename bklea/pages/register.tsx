import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import RegisterContent from '../src/components/register-content/RegisterContent'
import SmallHeader from '../src/components/header/SmallHeader'
import { locationURL } from '../src/lib/urls'

const Register: NextPage = ({ tags }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div>
      <SmallHeader title={'Register'} />
      <RegisterContent tags={tags} />
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    let tags = await (await fetch(`${locationURL}/api/tags`)).json()
  
    tags = tags.map((tag: any) => ({name: tag.name, value: tag._id}))
  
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

export default Register
