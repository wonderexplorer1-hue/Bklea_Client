// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'

const SECRET_CODE = process.env.SECRET_CODE

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<boolean>
) {
    if (req.method !== 'POST') {
        res.status(400).send(false)
        return
    }

    const { secretCode } = JSON.parse(req.body)

    if (SECRET_CODE === secretCode) {
        res.status(200).send(true)
        return
    }

    // sanityClient.create(worker)
    res.status(400).send(false)
}
