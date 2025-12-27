import { mokedWorks } from "../mocks/mocked-works"

export const getWorks = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'GET',
    })
    if (response) {
        // console.log(response.json())
        return mokedWorks
    }
}