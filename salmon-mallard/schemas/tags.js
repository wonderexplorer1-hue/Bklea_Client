export default {
    name: 'tags', // the type of document that sanity assigns (accessed through _type)
    type: 'document',
    title: 'Tags',
    fields: [
        {
            name: 'name',
            type: 'string',
            title: 'Tag Name'
        }
    ]
}