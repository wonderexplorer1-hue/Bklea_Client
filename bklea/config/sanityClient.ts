import { createClient, SanityClient } from "next-sanity";

abstract class Setup {
    static client: SanityClient
    constructor() {
        Setup.client = createClient({
            projectId: process.env.PROJECT_ID,
            dataset: process.env.NODE_ENV,
            apiVersion: process.env.API_VERSION,
            token: process.env.TOKEN,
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

const sanityClient = new SanitySetup().getClient
export const publicClient = sanityClient
export default sanityClient