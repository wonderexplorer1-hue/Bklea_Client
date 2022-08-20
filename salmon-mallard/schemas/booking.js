export default {
    name: 'bookingItems', // the type of document that sanity assigns (accessed through _type)
    type: 'document',
    title: 'Booking Items',
    fields: [
        {
            name: 'name',
            type: 'string',
            title: 'Name'
        },
        {
            name: 'discription',
            type: 'string',
            title: 'Description'
        },
        {
            name: 'images',
            type: 'array',
            of: [{type: 'string'}],
            title: 'Images'
        },
        {
            name: 'phonenumber',
            type: 'string',
            title: 'Phone Number'
        },
        {
            name: 'email',
            type: 'string',
            title: 'Email'
        },
    ]
}