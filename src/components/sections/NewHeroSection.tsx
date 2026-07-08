import { Link } from 'react-router-dom';
// Old mobile hero — kept (commented out) in case we need to roll back.
// import { HeroSection } from './HeroSection';
import newHeroDesktop from '@/assets/Newherodesktop.png';
import newHeroMobile from '@/assets/Newheromobile.png';

/**
 * New desktop hero.
 *
 * Desktop (md and up): shows the Newherodesktop.png banner full-width at its
 * NATURAL aspect ratio (no object-cover crop). The navbar (Header `overlay`
 * variant rendered in Index.tsx) sits on top of it. The "SHOP NOW" button is
 * baked into the image, so an invisible Link hotspot is placed over it.
 *
 * Why natural aspect (not h-screen + object-cover): the button is baked in at a
 * fixed position in the image. With object-cover the crop changes with the
 * window's aspect ratio, so the hotspot would drift off the button whenever the
 * window is resized. At natural aspect the image is never cropped, so the
 * hotspot's percentage coordinates map 1:1 to the button on every screen size.
 *
 * Mobile (below md): the Newheromobile.png portrait banner fills the whole phone
 * screen via object-cover + h-[100svh] (no empty bands, no sideways scroll). It
 * only trims a few % off the sides and never crops vertically, so the "SHOP NOW"
 * hotspot stays on its baked-in button. The old HeroSection mobile fallback is
 * commented out (not deleted).
 */
export function NewHeroSection() {
  return (
    <>
      {/* Desktop: new hero banner image — full-width, shown at its natural
          aspect ratio so the whole banner is always visible and never cropped. */}
      <section className="hidden md:block relative w-full overflow-hidden bg-[#f5a27c]">
        <img
          src={newHeroDesktop}
          alt="Aluune Sunscreen — Broad Spectrum SPF 50+ UVA UVB"
          className="block w-full h-auto select-none"
          loading="eager"
        />

        {/* Clickable "SHOP NOW" hotspot over the baked-in button. Coordinates are
            % of the image and map 1:1 to it (natural aspect, no crop), so the
            hotspot stays locked on the button at every window size. Hover shows a
            ring + glow exactly on the button (no shift); click presses in. */}
        <Link
          to="/shop"
          aria-label="Shop Now"
          className="group absolute z-10 rounded-full cursor-pointer transition-[box-shadow,transform] duration-300 ease-out hover:ring-2 hover:ring-white/80 hover:shadow-[0_0_28px_rgba(245,140,50,0.5)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          style={{ left: '16%', top: '82%', width: '18%', height: '10%' }}
        />
      </section>

      {/* Mobile: new hero banner image — fills the entire phone screen.
          object-cover + h-[100svh] makes the portrait banner cover the whole
          viewport on every phone (no empty bands), and overflow-hidden means it
          never scrolls/pans sideways. The image is 9:20, the same shape as most
          phones, so cover only trims ~1-2% off the edges — the button stays put. */}
      <section className="md:hidden relative h-[100svh] w-full overflow-hidden bg-[#f5a27c]">
        <img
          src={newHeroMobile}
          alt="Aluune Sunscreen — Broad Spectrum SPF 50+ UVA UVB"
          className="absolute inset-0 h-full w-full object-cover object-center select-none"
          loading="eager"
        />

        {/* Clickable "SHOP NOW" hotspot over the baked-in button (% of the full
            screen, tuned for the small symmetric side-crop above). */}
        <Link
          to="/shop"
          aria-label="Shop Now"
          className="group absolute z-10 rounded-full cursor-pointer transition-[box-shadow,transform] duration-300 ease-out hover:ring-2 hover:ring-white/80 hover:shadow-[0_0_28px_rgba(245,140,50,0.5)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          style={{ left: '9.5%', top: '80%', width: '40%', height: '8%' }}
        />
      </section>

      {/* Old mobile hero — preserved for rollback, intentionally disabled.
      <div className="md:hidden">
        <HeroSection />
      </div>
      */}
    </>
  );
}
