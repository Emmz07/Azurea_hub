import ScrollReveal from './ScrollReveal'

export default function Contact(){
  return (
    <ScrollReveal className="max-w-5xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold neon-glow">Contact & Location</h2>
      <p className="mt-4 text-gray-300">Find us in the heart of the city. Reserve a table, inquire about events or book bottle service.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="card p-6 rounded-lg neon-border text-left">
          <h3 className="font-semibold">Address</h3>
          <p className="text-gray-300 mt-2">Leslie Road Opposite The Apostolic Church, Ilaro, Ogun State.</p>
          <h3 className="font-semibold mt-4">Phone</h3>
          <p className="text-gray-300 mt-2">+234 </p>
          <div className="mt-4">
            <a href="https://wa.me/15551234567" target="_blank" rel="noreferrer" className="inline-block px-4 py-2 bg-neon text-black rounded-md">WhatsApp</a>
          </div>
        </div>

        <div className="card p-6 rounded-lg neon-border">
          <h3 className="font-semibold">Location</h3>
          <div className="mt-3 w-full h-64 bg-black rounded">
            {/* Google Maps embed placeholder - replace src with real embed when available */}
            <iframe title="AZUREA HUB location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31687.91412031435!2d2.9971835654540757!3d6.891886682763674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b08b4cc9c0e81%3A0xdfa957b8dc22360f!2sIAB%20Bar%20%26%20Car%20Wash%20Ilaro!5e0!3m2!1sen!2sng!4v1769731878648!5m2!1sen!2sng" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}
