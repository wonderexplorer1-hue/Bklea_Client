import { publicClient } from './sanityClient'
import imageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'

const builder = imageUrlBuilder(publicClient)

const urlFor = (source: SanityImageSource) => {
    return builder.image(source)
}

export const publicSanityClient = publicClient
export default urlFor