// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import sanityClient from '../../config/sanityClient'

const getTags = async (res: NextApiResponse) => {
    try {
        let tags = await sanityClient.fetch('*[_type == "tags"]{name, _id}')
        res.status(200).send(tags)
    } catch (error) {
        res.send(error)
    }
}

const createTag = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
        const { name } = req.body
        const nameLower = name.toLowerCase()
        let tag = await sanityClient.createIfNotExists({ _id: nameLower, name, _type: 'tags' })
        res.status(200).send(tag)
    } catch (error) {
        res.send(error)
    }
}


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    switch (req.method) {
        case 'POST':
            createTag(req, res)
            break;
        case 'GET':
            getTags(res)
            break;
        default:
            getTags(res)
            break;
    }

}
