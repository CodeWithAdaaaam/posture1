export const Footer = () => {
  return (
    <footer className="relative py-16 md:py-24 bg-near-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Divider */}
        <div className="w-full h-[1px] bg-cream/10 mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Logo & Tagline */}
          <div className="md:col-span-5">
            <h3 className="font-display text-3xl md:text-4xl text-cream font-light tracking-[0.1em] mb-4">
              POSTURE
            </h3>
            <p className="font-body text-sm text-cream/50 leading-relaxed max-w-sm">
              A luxury Pilates & wellness studio in Harhoura, Rabat.
              Move. Align. Restore.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 md:col-start-7">
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/40 block mb-6">
              Navigate
            </span>
            <div className="space-y-3">
              {['About', 'Services', 'Coaches', 'Journal', 'Book'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.querySelector(`#${link.toLowerCase()}`);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block font-body text-sm text-cream/60 hover:text-gold transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/40 block mb-6">
              Legal
            </span>
            <div className="space-y-3">
              <a href="#" className="block font-body text-sm text-cream/60 hover:text-gold transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="block font-body text-sm text-cream/60 hover:text-gold transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="block font-body text-sm text-cream/60 hover:text-gold transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream/40">
            © 2025 POSTURE. All rights reserved.
          </p>
          <p className="font-body text-xs text-cream/40">
            T Gallery · Harhoura · Rabat · Morocco
          </p>
        </div>
      </div>
    </footer>
  );
};
