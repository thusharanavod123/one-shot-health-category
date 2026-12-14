import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="footerMain">
        <div className="footerBrand">
          <Link className="logo" href="/">
            <svg viewBox="0 0 40 36" aria-hidden="true">
              <path d="M0 33 17 3h8L8 33zm13 0 14-25 13 25h-9l-4-9-5 9z" />
            </svg>
            Aescend
          </Link>
          <p>Full-day meal plans, simple prep, and grocery lists for life around the gym.</p>
        </div>
        <div className="footerLinks">
          <h2>Meal plans</h2>
          <Link href="/meal-plans">All meal plans</Link>
          <Link href="/meal-plans?tag=Morning+gym">Morning gym</Link>
          <Link href="/meal-plans?tag=Evening+gym">Evening gym</Link>
          <Link href="/meal-plans?tag=Plant-forward">Plant-forward</Link>
        </div>
        <div className="footerLinks">
          <h2>Explore</h2>
          <Link href="/shop">Shop</Link>
          <Link href="/prep-guide">Prep guide</Link>
          <Link href="/meal-plans?saved=1">Saved plans</Link>
          <Link href="/meal-plans?search=1">Search plans</Link>
          <Link href="/about">About Aescend</Link>
        </div>
      </div>
      <div className="footerPolicy">
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy policy</Link>
        <Link href="/disclaimer">Disclaimer</Link>
      </div>
      <div className="footerBase">
        <span>© {new Date().getFullYear()} Aescend</span>
        <a href="#top">Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
        </a>
      </div>
    </footer>
  )
}

