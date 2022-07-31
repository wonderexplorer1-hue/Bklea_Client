export const checkSecret = async (code: string) => {
    try {
        const isAdmin: boolean = await (await fetch('/api/adminAuth', {
            method: 'POST',
            body: JSON.stringify({
              secretCode: code
            })
        })).json()

        return isAdmin
    } catch (error) {
        return false
    }
}