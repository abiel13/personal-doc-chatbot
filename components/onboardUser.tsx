'use client'
import { useUser } from '@clerk/nextjs'
import { getUserProfile, registerUser } from '@/lib/actions/user.actions'
import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, ShieldCheck, Sparkles } from 'lucide-react'

const OnboardUser = () => {
    const { user: clerkUser } = useUser()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [statusMessage, setStatusMessage] = useState('Preparing your workspace...')

    const handleOnboard = useCallback(async () => {
        if (!clerkUser?.id) return

        setError(null)
        setStatusMessage('Preparing your workspace...')
        setIsLoading(true)

        try {
            setStatusMessage('Checking your profile...')
            const existingUser = await getUserProfile(clerkUser.id)

            if (existingUser) {
                console.log(existingUser)
                setStatusMessage('Welcome back! Logging you in...')
                router.replace('/dashboard')
                return
            }

            setStatusMessage('Finishing setup for your Personal Doc Chatbot...')
            const newUser = await registerUser(clerkUser.id)

            if (newUser) {
                console.log(newUser)
                setStatusMessage('All set! Redirecting you to your workspace...')
                router.replace('/dashboard')
                return
            }

            throw new Error('Account setup failed. Please try again.')
        } catch (err: any) {
            setError(err?.message ?? 'Something went wrong while logging you in.')
            setIsLoading(false)
        }
    }, [clerkUser?.id, router])

    useEffect(() => {
        if (clerkUser?.id) {
            handleOnboard()
        }
    }, [clerkUser?.id, handleOnboard])

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 text-white">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-15%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[200px]" />
                <div className="absolute top-[40%] left-[-10%] h-80 w-80 rounded-full bg-emerald-400/15 blur-[140px]" />
            </div>

            <div className="relative z-10 w-full max-w-lg rounded-[36px] border border-white/10 bg-white/5 px-10 py-12 text-center shadow-2xl shadow-emerald-500/20 backdrop-blur-2xl">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/10 text-emerald-200 shadow-inner shadow-emerald-500/20">
                    {isLoading ? <Loader2 className="animate-spin" size={28} /> : <Sparkles size={28} />}
                </div>

                <h1 className="mt-6 text-2xl font-semibold text-white">Logging you in</h1>
                <p className="mt-3 text-sm text-slate-300">{statusMessage}</p>

                <div className="mt-8 grid gap-3 text-left text-xs text-slate-300">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 shadow-inner shadow-black/20">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                            01
                        </span>
                        <p>Validating your profile and restoring prior settings.</p>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 shadow-inner shadow-black/20">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                            02
                        </span>
                        <p>Syncing document intelligence so copilots stay grounded.</p>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 shadow-inner shadow-black/20">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                            <ShieldCheck size={14} />
                        </span>
                        <p>Securing access with SOC2-ready guardrails.</p>
                    </div>
                </div>

                {error && (
                    <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        <p>{error}</p>
                        <button
                            className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-200/40 px-4 py-2 text-xs font-semibold text-red-100 transition hover:border-red-200 hover:text-white"
                            onClick={handleOnboard}
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!error && (
                    <p className="mt-8 text-xs uppercase tracking-[0.3em] text-emerald-200">
                        This usually takes just a moment
                    </p>
                )}
            </div>
        </div>
    )
}

export default OnboardUser