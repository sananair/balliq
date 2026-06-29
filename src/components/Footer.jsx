export default function Footer() {
  const cols = [
    {
      heading: 'Platform',
      links: ['Intelligence', 'Modules', 'The Method', 'Community', 'Certification']
    },
    {
      heading: 'Learn',
      links: ['Tactical Analysis', 'Positioning', 'Decision Making', 'Match Analysis', 'Spatial Awareness']
    },
    {
      heading: 'Company',
      links: ['About BallIQ', 'Blog', 'Careers', 'Press Kit', 'Contact']
    }
  ]

  return (
    <footer className="relative border-t border-white/5 bg-[#0F1419]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-[#00A19D] rounded-sm rotate-45 scale-75" />
                <div className="absolute inset-0 border border-[#D4AF37] rounded-sm rotate-12 scale-90 opacity-60" />
                <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xs z-10">IQ</span>
              </div>
              <span className="font-black text-white tracking-tight text-xl">
                Ball<span className="text-[#00A19D]">IQ</span>
              </span>
            </div>

            <p className="text-[#536877] text-sm leading-relaxed max-w-xs mb-6">
              Teaching players, coaches, and analysts how to think like elite footballers. Intelligence is the invisible edge.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              {['X', 'IG', 'YT', 'LI'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 border border-white/10 hover:border-[#00A19D]/40 rounded-sm flex items-center justify-center text-[#536877] hover:text-[#00A19D] text-xs font-bold transition-all duration-300"
                  data-hover
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {cols.map((col, i) => (
            <div key={i}>
              <div className="text-[10px] font-bold tracking-widest uppercase text-[#536877] mb-5">
                {col.heading}
              </div>
              <div className="space-y-3">
                {col.links.map(link => (
                  <a
                    key={link}
                    href="#"
                    className="block hover-underline text-[#91A3B1] hover:text-white text-sm transition-colors duration-200"
                    data-hover
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[#536877] text-xs">
            © 2025 BallIQ. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-[#536877] hover:text-[#91A3B1] text-xs transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
