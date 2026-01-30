import ScrollReveal from './ScrollReveal'

export default function About(){
  return (
    <ScrollReveal className="max-w-5xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold neon-glow">About AZUREA HUB</h2>
      <p className="mt-4 text-gray-300 max-w-3xl mx-auto">
        AZUREA HUB blends premium mixes, cutting-edge DJs, and immersive lighting to create a high-end nightlife experience. From handcrafted cocktails to curated soundscapes, our lounge is designed for those who enjoy the finer side of nightlife.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 rounded-lg neon-border">
          <h3 className="font-semibold">Music</h3>
          <p className="mt-2 text-gray-300 text-sm">Top DJs playing electronic, house, and R&B all night.</p>
        </div>
        <div className="card p-6 rounded-lg neon-border">
          <h3 className="font-semibold">Drinks</h3>
          <p className="mt-2 text-gray-300 text-sm">Premium spirits, signature cocktails, and VIP bottle service.</p>
        </div>
        <div className="card p-6 rounded-lg neon-border">
          <h3 className="font-semibold">Ambience</h3>
          <p className="mt-2 text-gray-300 text-sm">Luxurious lounge seating, neon highlights and immersive visuals.</p>
        </div>
      </div>
    </ScrollReveal>
  )
}
