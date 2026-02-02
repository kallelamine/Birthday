"use client"

import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import { Gift } from "lucide-react"
import Button from "../Button"

const confettiColors = ["#ff8fab", "#ffb3c6", "#fca5a5", "#e9a8ff", "#ffd166"]

export default function IntroScreen({ onNext }) {
    const handleStart = () => {
        confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.7 },
            colors: confettiColors,
        })
        onNext?.()
    }

    return (
        <motion.div
            className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl  min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4"
        >
            <div className="relative h-44 md:h-52 bg-linear-to-b from-white/80 to-pink-200 w-full rounded-[40px] flex items-end justify-center shadow-inner">
                <img
                    loading="lazy"
                    src="/gifs/intro.gif"
                    alt="Cute"
                    className="w-26 md:w-32"
                />
            </div>

            <div className="text-center">
                <h1 className="text-2xl md:text-3xl font-semibold text-primary drop-shadow leading-tight will-change-transform"
                    style={{
                        filter: "drop-shadow(0 0 20px rgba(255,105,180,0.4))",
                    }}>
                    Maryoum was born today, 28 years ago!
                </h1>
                <p className="mt-4 text-foreground will-change-transform">Yes, it’s YOU! A little surprise awaits...</p>
            </div>

            <div
                className="mt-4">
                <Button
                    onClick={handleStart}
                    className="bg-[#f1caeb] text-primary"
                >
                    <Gift size={20} />
                    Start the surprise
                </Button>
            </div>
        </motion.div >
    )
}
