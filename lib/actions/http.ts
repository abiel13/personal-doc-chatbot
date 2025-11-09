import axios from 'axios'

const baseURL =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_BASE_URL ||
    'http://localhost:8081';



type ApiMessage = {
        message?: string
        error?: string
    }

export const http = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
    timeout: 10000,
    validateStatus(status) {
        return status >= 200 && status < 300
    },
})

http.interceptors.response.use(
    (response) => {
        if (typeof response.data === 'string' && response.data.length > 0) {
            try {
                // eslint-disable-next-line no-param-reassign
                response.data = JSON.parse(response.data)
            } catch {
             
            }
        }
        return response
    },
    (error) => {
        if (typeof error?.response?.data === 'string') {
            try {
                // eslint-disable-next-line no-param-reassign
                error.response.data = JSON.parse(error.response.data)
            } catch {
               
            }
        }
        return Promise.reject(error)
    }
)



export const extractMessage = (error: any, fallback: string) => {
    const data = error?.response?.data as ApiMessage | undefined
    return data?.message || data?.error || error?.message || fallback
}