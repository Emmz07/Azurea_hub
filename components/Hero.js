import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <header
      className="relative flex items-center justify-center h-screen text-center overflow-hidden bg-center bg-cover"
      style={{
        backgroundImage: "url('/party0.jpg')",
      }}
      aria-label="AZUREA HUB hero"
    >
  {/* darker overlay to keep text readable */}
  <div className="absolute inset-0 -z-10 bg-black/50" />
  <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#00110a] via-[#03040a] to-[#000000] opacity-90" />
      <div className="max-w-4xl px-6">
        <motion.h1 className="text-6xl md:text-8xl font-extrabold leading-none neon-glow" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.8}}>
          We're Open
        </motion.h1>
        <motion.p className="mt-6 text-xl text-gray-300" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
          Favorite place to be... nightlife, music, and premium drinks.
        </motion.p>

        <motion.div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
          <a href="#contact" className="px-6 py-3 rounded-md bg-neon text-black font-semibold shadow-neon-green hover:scale-105 transition">Visit Us</a>
          <a href="#menu" className="px-6 py-3 rounded-md border border-white/10 text-gray-200 hover:bg-white/3 transition">View Menu</a>
        </motion.div>
      </div>

      {/* subtle animated floating shapes */}
      <motion.div className="absolute -left-40 -top-20 w-96 h-96 rounded-full bg-neon/10 filter blur-3xl" animate={{scale:[1,1.05,1]}} transition={{duration:6, repeat:Infinity}} />
      <motion.div className="absolute -right-40 -bottom-20 w-72 h-72 rounded-full bg-gold/6 filter blur-2xl" animate={{scale:[1,1.04,1]}} transition={{duration:8, repeat:Infinity}} />
    </header>
  )
}
