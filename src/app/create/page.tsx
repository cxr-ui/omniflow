"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import CyberButton from '@/components/CyberButton'

export default function CreateAutomation() {
  const [prompt, setPrompt] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    await fetch('/api/workflow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })
    
    router.push('/workflows') // Go to workflows list after saving
  }

  return (
    <div className="flex min-h-screen bg-grid">
      {/* 1. The Sidebar (Consistent with Dashboard) */}
      <Sidebar />

      {/* 2. Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* Top Bar: Back Button (Safe location) */}
        <div className="flex items-center justify-between mb-8">
          <a href="/" className="text-slate-400 hover:text-white text-sm flex items-center gap-2 transition">
            ← Back to Dashboard
          </a>
          <div className="text-xs text-slate-500">AI Builder v1.0</div>
        </div>

        {/* Centered Form Container */}
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            ✨ AI Automation Builder
          </h1>
          <p className="text-slate-400 mb-8">
            Describe your workflow in plain English. Our AI will build the steps for you.
          </p>
          
          <form onSubmit={handleSubmit} className="glass p-6 md:p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                What should happen?
              </label>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                required
                className="w-full bg-black/20 text-white border border-white/10 rounded-xl p-4 h-32 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 resize-none transition placeholder-slate-500"
                placeholder="e.g., When a new customer buys something on Shopify, send them a thank you email using Gmail and add their details to a Google Sheet."
              ></textarea>
            </div>
            
            <div className="flex justify-end pt-2">
              <CyberButton type="submit" className="w-full md:w-auto">
                <span>🤖</span> Generate & Save Workflow
              </CyberButton>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}