export type Job = {
    jobId: string,
    employerName: string,
    employerPhoneNumber: string,
    rate: number,
    workerCompleted: boolean,
    employerCompleted: boolean,
    workerId: string,
    employerReview: string,
    workerReview: string,
    jobDescription: string
}

export type Worker = {
    _id: string,
    date: string,
    workerId: string,
    fullname: string,
    profession: string,
    phonenumber: number,
    password: string,
    status: string,
    tags: string[],
    jobIds?: string[]
    description: string,
    _type: string
}

export type SelectInputOption = {
    value: any, // must be unique it doesn't show up
    name: string, // shows up
    selected?: boolean,
    disabled?: boolean
}

export type Tag = {
    _id: string,
    name: string
}

export type Booking = {
    _id: string,
    name: string,
    description: string,
    images: string[],
    phonenumber: string,
    email: string
}