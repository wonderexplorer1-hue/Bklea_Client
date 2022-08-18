// First, we must import the schema creator
import createSchema from 'part:@sanity/base/schema-creator'

// Then import schema types from any plugins that might expose them
import schemaTypes from 'all:part:@sanity/base/schema-type'
import workers from './workers'
import tags from './tags'
import booking from './booking'

// Then we give our schema to the builder and provide the result to Sanity
export default createSchema({
  name: 'bklea',
  types: schemaTypes.concat([
    workers,
    tags,
    booking
  ]),
})

