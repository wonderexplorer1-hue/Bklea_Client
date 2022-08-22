// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import urlFor, { publicSanityClient } from '../../config/imageURL'
// import sanityClient from '../../config/sanityClient'

// const getTags = async (res: NextApiResponse) => {
//     try {
//         let tags = await sanityClient.fetch('*[_type == "tags"]{name, _id}')
//         res.status(200).send(tags)
//     } catch (error) {
//         res.send(error)
//     }
// }

const uploadImage = async (req: NextApiRequest, res: NextApiResponse) => {
    const file = req.body
    try {
        const doc = await publicSanityClient.assets.upload('image', file, { 
            contentType: file.type, 
            filename: file.name 
        })

        const imgUrl = urlFor(doc).url()
        console.log('IMAGEURL___',imgUrl)
        // .then((document) => {
            // if (bookingItem) {
            //     const imgUrl = urlFor(document).url()

            //     const newBookingImg: Booking = { 
            //         ...bookingItem,
            //         images: [ ...bookingItem.images, imgUrl ]
            //     }
            //     console.log(imgUrl)
            //     fetch(`${locationURL}/api/booking`, {
            //         method: 'UPDATE',
            //         body: JSON.stringify(newBookingImg)
            //     })
            //     .then((res) => (res.json()))
            //     .then(res => {
            //         console.log(res)
            //         // setIsDisabled(false)
            //         // location.href = '/success'
            //     })
            //     .catch(err => { console.log(err) })
            // }
        // })
        // .catch(err => console.log('ERROR', err))
        res.status(200).send(imgUrl)
    } catch (error) {
        res.status(400).send(error)
    }
}


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    switch (req.method) {
        case 'POST':
            uploadImage(req, res)
            break;
        case 'GET':
            // getTags(res)
            break;
        default:
            // getTags(res)
            break;
    }

}
