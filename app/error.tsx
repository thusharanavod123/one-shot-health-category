'use client'
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="story"><h2>We couldn’t load this page.</h2><button className="pill" onClick={reset}>Try again</button></section>}
