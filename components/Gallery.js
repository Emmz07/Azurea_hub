import ScrollReveal from './ScrollReveal'
const images = ['/placeholder1.svg','/placeholder2.svg','/placeholder3.svg','/placeholder4.svg','/placeholder1.svg','/placeholder2.svg']

export default function Gallery(){
  return (
    <ScrollReveal className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold neon-glow text-center">Gallery</h2>
      <p className="text-center text-gray-300 mt-2">Snapshots from AZUREA HUB</p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {images.map((src, i) => (
          <div key={i} className="rounded overflow-hidden">
            <img src={src} alt={`gallery-${i}`} className="object-cover w-full h-36" />
          </div>
        ))}
      </div>
    </ScrollReveal>
  )
}
