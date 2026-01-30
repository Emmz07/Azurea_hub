import ScrollReveal from './ScrollReveal'

export default function Events(){
  const events = [
    { title: 'Friday DJ Night', date: 'Every Friday', desc: 'Resident DJs spinning house and techno.' },
    { title: 'VIP Bottle Nights', date: 'Saturdays', desc: 'Reserved tables, bottle service specials.' },
    { title: 'Tungba Nights', date: 'Sundays', desc: 'Guest Artists perform live acts.' },
    { title: 'Guest Mix Series', date: 'Monthly', desc: 'Top DJs Spin All Night Long.' }
  ]

  return (
    <ScrollReveal className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold neon-glow text-center">Events</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((e, i) => (
          <div key={i} className="card p-6 rounded-lg neon-border">
            <div className="text-sm text-gray-400">{e.date}</div>
            <h3 className="mt-2 font-semibold text-lg">{e.title}</h3>
            <p className="mt-2 text-gray-300 text-sm">{e.desc}</p>
            <div className="mt-4">
              <a href="#contact" className="px-4 py-2 rounded-md bg-neon text-black font-semibold">Reserve</a>
            </div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  )
}
