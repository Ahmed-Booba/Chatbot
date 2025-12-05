import { ChatInterface } from "@/components/chat-interface"
import { Minus, Square, X } from "lucide-react"

export default function Home() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#c0c0c0]"
      style={{
        backgroundImage: `
          linear-gradient(45deg, #a0a0a0 25%, transparent 25%),
          linear-gradient(-45deg, #a0a0a0 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #a0a0a0 75%),
          linear-gradient(-45deg, transparent 75%, #a0a0a0 75%)
        `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
      }}
    >
      <div className="w-full max-w-2xl h-[600px] flex flex-col bg-[#c0c0c0] win95-border">
        <header className="flex items-center justify-between px-1 py-1 win95-titlebar">
          <span className="font-[family-name:var(--font-pixel)] text-[10px] text-white px-1 tracking-wider">Chat</span>
          <div className="flex gap-[2px]">
            <button className="w-4 h-4 bg-[#c0c0c0] win95-button flex items-center justify-center">
              <Minus className="w-2 h-2" />
            </button>
            <button className="w-4 h-4 bg-[#c0c0c0] win95-button flex items-center justify-center">
              <Square className="w-2 h-2" />
            </button>
            <button className="w-4 h-4 bg-[#c0c0c0] win95-button flex items-center justify-center">
              <X className="w-2 h-2" />
            </button>
          </div>
        </header>
        <ChatInterface />
      </div>
    </main>
  )
}
