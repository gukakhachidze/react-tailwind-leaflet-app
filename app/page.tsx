"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import MapViewer from "@/components/map-viewer"

export default function Home() {
  const [selectedMap, setSelectedMap] = useState<string | null>(null)

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar onMapSelect={setSelectedMap} />
      <main className="flex-1 overflow-hidden">
        <MapViewer selectedMap={selectedMap} />
      </main>
    </div>
  )
}
