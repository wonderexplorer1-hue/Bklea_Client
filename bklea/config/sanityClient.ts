import { createClient, SanityClient } from "next-sanity";

abstract class Setup {
    static client: SanityClient
    constructor() {
    }
    
    static configure = () => {
        Setup.client = createClient({
            dataset: process.env.NODE_ENV,
            apiVersion: process.env.API_VERSION,
            token: process.env.TOKEN,
            projectId: process.env.PROJECT_ID,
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