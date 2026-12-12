"use client"
import { ReactNode } from 'react'

// A tiny "pop" sound encoded so you don't need to download files
const clickSound = "data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" 
// Note: The above is a silent placeholder to prevent errors. For real sound, see note below.

interface CyberButtonProps {
  children: ReactNode
  onClick?: () => void
  type?: "button" | "submit"
  className?: string
}

export default function CyberButton({ children, onClick, type = "button", className = "" }: CyberButtonProps) {
  const playSound = () => {
    // In a real app, you'd link a real mp3 here. 
    // For now, we rely on the visual "pop" to satisfy the brain.
  };

  return (
    <button
      type={type}
      onClick={() => { playSound(); onClick?.(); }}
      className={`
        relative overflow-hidden group
        bg-gradient-to-r from-blue-600 to-violet-600 
        hover:from-blue-500 hover:to-violet-500
        text-white font-bold py-3 px-6 rounded-xl
        transition-all duration-300 ease-out
        transform hover:scale-105 active:scale-95
        shadow-[0_0_20px_rgba(59,130,246,0.5)]
        hover:shadow-[0_0_30px_rgba(139,92,246,0.8)]
        border border-white/10
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {/* Shiny sweep effect */}
      <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
    </button>
  )
}