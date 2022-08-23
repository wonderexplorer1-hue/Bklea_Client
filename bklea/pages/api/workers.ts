// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import type { Worker } from '../../src/lib/types'
import { v4 as uuid } from 'uuid';
import sanityClient from '../../config/sanityClient'

const getWorker = async (req:NextApiRequest, res: NextApiResponse) => {
  const { tag } = req.query

  try {
    let tags = await sanityClient.fetch(`*[_type == "workers" && "${tag}" in tags]{
      _id,
      date,
      workerId,
      fullname,
      profession,
      phonenumber,
      password,
      status,
      tags,
      jobIds,
      description,
      _type
    }`)
    res.status(200).json(JSON.stringify(tags))
  } catch (error) {
    res.json(JSON.stringify(error))
  }
}

const createWorker = async (req:NextApiRequest, res: NextApiResponse) => {
  const {
    fullname,
    profession,
    phonenumber,
    password,
    tags,
    description,
  } = JSON.parse(req.body)
  // console.log(req.body)
  const workerId = uuid()
  const id = `${phonenumber}`
  const date = Date.now().toPrecision()

  const worker: Worker = {
    _id: id,
    _type: 'workers',
    workerId,
    fullname,
    profession,
    phonenumber: parseInt(phonenumber),
    password,
    tags,
    description,
    status: 'pending',
    date
  }
  
  try {
    const data = await sanityClient.createOrReplace(worker)
    res.status(200).json(JSON.stringify(data))
  } catch (error) {
    res.status(400).json(JSON.stringify(error))
  }
}


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  switch (req.method) {
    case 'POST':
      createWorker(req, res)
      break;
    case 'GET':
      getWorker(req, res)
      break;
    default:
      res.status(400).json(JSON.stringify({ success: false }))
      break;
  }
}


// {
//   "fullname":"Josue",
//   "profession": "Dev",
//   "phonenumber": "12345678",
//   "password":"sdf",
//   "tags": ["Plumber"],
//   "description":"Hello"
// }