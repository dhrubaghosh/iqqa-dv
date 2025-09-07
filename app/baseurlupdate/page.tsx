"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useApiBase } from "@/hooks/useApiBase"

export default function BaseUrlUpdatePage() {
  const { apiBase, envBase, saveApiBase } = useApiBase()
  const [draft, setDraft] = useState(apiBase ?? envBase ?? "")

  // Keep draft in sync when apiBase changes
  useEffect(() => {
    setDraft(apiBase ?? envBase ?? "")
  }, [apiBase, envBase])

  function handleSave() {
    saveApiBase(draft.trim())
  }

  return (
    <div className="max-w-xl mx-auto mt-10 space-y-6">
      <h1 className="text-xl font-semibold">Paste your ngrok URL here</h1>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="https://xxxxx.ngrok-free.app"
        />
        <Button onClick={handleSave} className="bg-green-600 text-white">
          Save
        </Button>
      </div>
    </div>
  )
}
