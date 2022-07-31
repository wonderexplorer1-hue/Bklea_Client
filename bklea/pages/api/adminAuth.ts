// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import sanityClient from '../../config/sanityClient'

const SECRET_CODE = '134'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<boolean>
) {
    if (req.method !== 'POST') {
        res.status(400).send(false)
    }

    const { secretCode } = JSON.parse(req.body)

    console.log(req.body, secretCode)

    if (SECRET_CODE === secretCode) {
        res.status(200).send(true)
    }

    // sanityClient.create(worker)
    res.status(400).send(false)
}
