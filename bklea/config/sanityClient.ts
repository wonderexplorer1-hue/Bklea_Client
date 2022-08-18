import { createClient } from "next-sanity";
import imageUrlBuilder from "san";


const sanityClient = createClient({
    projectId: "27bs7ljm",
    dataset: "development",
    apiVersion: "2022-03-25",
    token: 'skR0hOXIHB8hTtvLFApuRVMSbg2Tjy8NcWMuIWHpfJRpOdqlD36KrYg6Te8iiYCH4vb6U64Fmtm9H9xXcYFdNPkcIXqq4C0pswoXTXhy8y23KQ13sXWdw4dHLoSnCZe8AWDNMQjjukvc9sY4grvEnu8wRGSpLqOOUhxjkTkUhnXVA62KL6Z2',
    useCdn: false
});

export default sanityClient