'use server'

import { cookies } from 'next/headers'
import { http } from './http'

type ApiMessage = {
    message?: string
    error?: string
}

const extractMessage = (error: any, fallback: string) => {
    const data = error?.response?.data as ApiMessage | undefined
    return data?.message || data?.error || error?.message || fallback
}

export async function registerUser(clerkId: string) {
    try {
        const cookieStore = await cookies()
        const response = await http.post('/user/create', { clerkId })
        const createdUser = response?.data?.user ?? null
        console.log(createdUser)
        if (createdUser) {
            cookieStore.set('user', JSON.stringify(createdUser), { path: '/', expires: new Date(Date.now() + 1000 * 60 * 60 * 72 * 30) })
        }

        return createdUser
    } catch (error) {
        const cookieStore = await cookies()
        cookieStore.delete('user')
        throw new Error(extractMessage(error, 'Unable to register user.'))
    }
}

export async function getUserProfile(clerkId: string) {
    try {
        const cookieStore = await cookies()
        const response = await http.get(`/user/profile/${clerkId}`)
        const profile = response?.data?.data ?? null
        console.log(profile)
        if (profile) {
            cookieStore.set('user', JSON.stringify(profile), { path: '/', expires: new Date(Date.now() + 1000 * 60 * 60 * 72 * 30) })
        } else {
            cookieStore.delete('user')
        }

        return profile
    } catch (error) {
        const cookieStore = await cookies()
        cookieStore.delete('user')
        throw new Error(extractMessage(error, 'Unable to fetch user profile.'))
    }
}