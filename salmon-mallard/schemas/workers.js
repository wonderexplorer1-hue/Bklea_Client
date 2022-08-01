export default {
    name: 'workers', // the type of document that sanity assigns (accessed through _type)
    type: 'document',
    title: 'Workers',
    fields: [
        {
            name: 'workerId',
            type: 'string',
            title: 'Worder ID'
        },
        {
            name: 'date',
            type: 'string',
            title: 'Date String'
        },
        {
            name: 'fullname',
            type: 'string',
            title: 'Full Name'
        },
        {
            name: 'password',
            type: 'string',
            title: 'Password'
        },
        {
            name: 'profession',
            type: 'string',
            title: 'Profession'
        },
        {
            name: 'phonenumber',
            type: 'number',
            title: 'Phone Number'
        },
        {
            name: 'tags',
            type: 'array',
            of: [{type: 'string'}],
            title: 'Tags'
        },
        {
            name: 'status',
            type: 'string',
            title: 'Status'
        },
        {
            name: 'description',
            type: 'string',
            title: 'Description'
        },
        {
            name: 'jobids',
            type: 'array',
            title: 'Job IDs',
            of: [{type: 'string'}]
        },
    ]
}
