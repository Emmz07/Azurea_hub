export default function Card({ title, subtitle, children, image }){
  return (
    <div className="card rounded-lg p-4 shadow-neon-green hover:scale-102 transition-transform">
      {image && <img src={image} alt={title} className="w-full h-40 object-cover rounded-md mb-3" />}
      <h4 className="font-semibold">{title}</h4>
      {subtitle && <div className="text-sm text-gray-400">{subtitle}</div>}
      <div className="mt-2 text-gray-300 text-sm">{children}</div>
    </div>
  )
}
