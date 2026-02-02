"use client"

import { Mail } from "lucide-react"
import Button from "../Button"

const photo = "/images/hearts.svg"

export default function PhotosScreen({ onNext }) {
  return (
    <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-accent">
        </h2>
      </div>

      <div className="relative p-6 bg-linear-to-b from-white/80 to-violet-200 w-full rounded-[40px] flex items-end justify-center shadow-inner">
        <div className="w-53.75 h-70 md:w-59.25 md:h-77.5 flex items-center justify-center">
          <img
            src={photo}
            alt="Cute hearts"
            className="h-full w-full rounded-2xl object-contain"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <Button onClick={onNext} className="bg-[#ddd6ff] text-accent">
          <Mail size={18} /> Open My Message
        </Button>
      </div>
    </div>
  )
}
