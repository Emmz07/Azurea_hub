import Card from './Card'
import ScrollReveal from './ScrollReveal'

const drinks = [
  { title: "Jameson", subtitle: 'Irish Whiskey', desc: 'Triple distilled for smoothness.', image: '/jameson.jpg' },
  { title: 'Hennessy XO', subtitle: 'Cognac', desc: 'Premium cognac served neat or on the rocks.', image: '/hennessy.jpg' },
  { title: 'Classic Old Fashioned', subtitle: 'Whiskey', desc: 'Bourbon, sugar, bitters, orange peel.', image: '/whiskey.jpg' },
  { title: "Jack Daniel's", subtitle: 'Tennessee Whiskey', desc: 'Smooth, smoky, and timeless.', image: '/jd.jpg' },
  { title: "Martell", subtitle: 'Cognac', desc: 'Smooth, smoky, and timeless.', image: '/martell.jpg' },
  { title: "William Lawson's", subtitle: 'Blended Scotch', desc: 'A smooth and versatile blended Scotch whisky.', image: '/wl.jpg' },
  { title: 'Green Velvet', subtitle: 'Signature Cocktail', desc: 'Vodka, melon liqueur, lime, and edible shimmer.', image: '/green.jpg' },

]

export default function Menu(){
  return (
    <ScrollReveal className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold neon-glow text-center">Menu</h2>
      <p className="text-center text-gray-300 mt-2">A curated selection of cocktails and premium spirits.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {drinks.map((d, i) => (
          <Card key={i} title={d.title} subtitle={d.subtitle} image={d.image}>{d.desc}</Card>
        ))}
      </div>
    </ScrollReveal>
  )
}
