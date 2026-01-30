export default function Footer(){
  return (
    <footer className="mt-12 border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-bold neon-glow">AZUREA HUB</div>
          <div className="text-sm text-gray-400 mt-1">Open: Thu - Sun • 9pm - 3am</div>
        </div>
        <div className="text-sm text-gray-400">Follow us: Instagram • Facebook • Twitter</div>
        <div className="text-xs text-gray-500">Drink Responsibly</div>
      </div>
    </footer>
  )
}
