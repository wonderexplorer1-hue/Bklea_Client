// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import sanityClient from '../../config/sanityClient'

const getBookingItems = async (res: NextApiResponse) => {
    try {
        let booking = await sanityClient.fetch(`*[_type == "bookingItems"]{
            name,
            phonenumber,
            email,
            description,
            images,
        }`)
        res.status(200).send(booking)
    } catch (error) {
        res.send(error)
    }
}

const createBookingItem = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
        const { 
            name,
            cphonenumber,
            cemail,
            description,
            files
        } = JSON.parse(req.body)
        console.log(name)
        const nameLower = name.split(' ').join('_').toLowerCase()
        console.log(nameLower)

        let booking = await sanityClient.createIfNotExists({ 
            _id: nameLower,
            phonenumber: cphonenumber,
            email: cemail,
            description,
            images: files,
            name,
            _type: 'bookingItems' 
        })

        console.log(booking)
        res.status(200).send(booking)
    } catch (error) {
        console.log(error)
        res.send(error)
    }
}


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    switch (req.method) {
        case 'POST':
            createBookingItem(req, res)
            break;
        case 'GET':
            getBookingItems(res)
            break;
        default:
            getBookingItems(res)
            break;
    }

}
