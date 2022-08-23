import { createClient, SanityClient } from "next-sanity";

abstract class Setup {
    static client: SanityClient
    constructor() {
        console.log(process.env)
    }

    static configure = () => {
        Setup.client = createClient({
            dataset: process.env.NODE_ENV || process.env.NEXT_PUBLIC_NODE_ENV,
            apiVersion: process.env.API_VERSION || process.env.NEXT_PUBLIC_API_VERSION,
            token: process.env.TOKEN || process.env.NEXT_PUBLIC_TOKEN,
            projectId: process.env.PROJECT_ID || process.env.NEXT_PUBLIC_PROJECT_ID,
            useCdn: false
        });
    }

    get getClient() { return Setup.client }
}

class SanitySetup extends Setup {
    constructor() {
        super()
    }
}

Setup.configure()

const setUp = new SanitySetup()

const sanityClient = setUp.getClient
export const publicClient = sanityClient
export default sanityClient