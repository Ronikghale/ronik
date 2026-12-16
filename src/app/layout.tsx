import type { Metadata } from 'next';
import './globals.css';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = { ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}), title: 'Ronik Ghale | AI Engineer', description: 'Ronik Ghale is an AI engineer based in Kathmandu, Nepal.', openGraph: { title: 'Ronik Ghale | AI Engineer', description: 'AI, development, and ideas made accessible.', type: 'website', ...(siteUrl ? { url: '/' } : {}) } };
const appearanceBootstrap = `
try {
  if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
} catch (e) {}
try {
  const root = document.documentElement;
  const key = 'rg-cinematic-intro-v1';
  if (!sessionStorage.getItem(key) && !matchMedia('(prefers-reduced-motion: reduce)').matches && localStorage.getItem('motion-off') !== 'true') {
    sessionStorage.setItem(key, 'complete');
    delete root.dataset.cinematicCancelled;
    root.dataset.cinematicBoot = '1';
    root.dataset.cinematicStart = String(performance.now());
    root.classList.add('cinematic-intro-pending');
    const earlySkip = (event) => {
      if (!root.classList.contains('cinematic-intro-pending') || document.querySelector('.cinematic-loader.is-running')) return;
      const isSkip = event.type === 'keydown' ? event.key === 'Escape' : event.target instanceof Element && event.target.closest('.cinematic-skip');
      if (!isSkip) return;
      event.preventDefault();
      event.stopPropagation();
      try { sessionStorage.setItem(key, 'complete'); } catch (e) {}
      root.dataset.cinematicCancelled = '1';
      window.dispatchEvent(new Event('portfolio:intro-timeout'));
      root.classList.remove('cinematic-intro-pending');
      delete root.dataset.cinematicBoot;
    };
    window.addEventListener('keydown', earlySkip, true);
    document.addEventListener('click', earlySkip, true);
    const paint = () => {
      if (root.dataset.cinematicBoot !== '1' || root.dataset.cinematicHydrated === '1') return;
      const elapsed = Math.min(performance.now() - Number(root.dataset.cinematicStart), 3000);
      const value = Math.round(elapsed / 3000 * 100);
      const num = document.querySelector('.cinematic-progress > span');
      const line = document.querySelector('.cinematic-progress-track > span');
      const progress = document.querySelector('.cinematic-progress');
      if (num) num.textContent = String(value).padStart(2, '0') + '%';
      if (line) line.style.transform = 'scaleX(' + elapsed / 3000 + ')';
      if (progress) progress.setAttribute('aria-valuenow', String(value));
      if (elapsed < 3000) requestAnimationFrame(paint);
    };
    requestAnimationFrame(paint);
    setTimeout(() => {
      window.removeEventListener('keydown', earlySkip, true);
      document.removeEventListener('click', earlySkip, true);
      if (root.dataset.cinematicBoot === '1') {
        root.dataset.cinematicCancelled = '1';
        window.dispatchEvent(new Event('portfolio:intro-timeout'));
        root.classList.remove('cinematic-intro-pending');
        delete root.dataset.cinematicBoot;
      }
    }, 3200);
  }
} catch (e) {}
`;
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:appearanceBootstrap}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Ronik Ghale',jobTitle:'AI Engineer',email:'mailto:ronikghale@gmail.com',address:{'@type':'PostalAddress',addressLocality:'Kathmandu',addressCountry:'Nepal'}})}}/></head><body>{children}</body></html> }
