// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import sanityClient from '../../../config/sanityClient'

// returns all booking items
const getBookingItem = async (req: NextApiRequest, res: NextApiResponse) => {
    const { bookingItem } = req.query
    console.log('BOOKing', bookingItem)

    try {
        let bookingItems = await sanityClient.fetch(`*[_type == "bookingItems" && name == "${bookingItem}"]{
            _id,
            name,
            phonenumber,
            email,
            description,
            images,
        }`)
        // console.log(bookingItems[0])

        res.status(200).send(JSON.stringify(bookingItems))
    } catch (error) {
        console.log('ERROR1', error)
        res.send(error)
    }
}

// const deleteBookingItem = async (req: NextApiRequest, res: NextApiResponse) => {
//     try {
//         const bookingId = req.body
//         // console.log(bookingData)
//         let booking = await sanityClient.delete(bookingId)
//         console.log('Booking', booking)
//         res.status(200).send(booking)
//     } catch (error) {
//         console.log(error)
//         res.send(error)
//     }
// }

// const updateBookingItem = async (req: NextApiRequest, res: NextApiResponse) => {
//     try {
//         const bookingData = JSON.parse(req.body)
//         console.log(bookingData)
//         let booking = await sanityClient.createOrReplace(bookingData)
//         console.log('Booking', booking)
//         res.status(200).send(booking)
//     } catch (error) {
//         console.log(error)
//         res.send(error)
//     }
// }

// const createBookingItem = async (req: NextApiRequest, res: NextApiResponse) => {
//     try {
//         const { 
//             name,
//             cphonenumber,
//             cemail,
//             description,
//         } = JSON.parse(req.body)
//         const nameLower = name.split(' ').join('_').toLowerCase()

//         let booking = await sanityClient.createIfNotExists({ 
//             _id: nameLower,
//             phonenumber: cphonenumber,
//             email: cemail,
//             description,
//             images: [],
//             name,
//             _type: 'bookingItems' 
//         })

//         res.status(200).send(booking)
//     } catch (error) {
//         console.log(error)
//         res.send(error)
//     }
// }


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    switch (req.method) {
        // case 'DELETE':
        //     deleteBookingItem(req, res)
        //     break;
        // case 'PATCH':
        //     updateBookingItem(req, res)
        //     break;
        // case 'POST':
        //     createBookingItem(req, res)
        //     break;
        case 'GET':
            getBookingItem(req, res)
            break;
        default:
            getBookingItem(req, res)
            break;
    }

}
