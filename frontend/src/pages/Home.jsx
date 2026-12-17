import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return <section className="intro">
    <div>
      <h1>A little spice.<br /><em>A lot of flavour.</em></h1>
      <p>Explore our seasoning blends for your kitchen or create a private label for your brand.</p>
      <Link className="pill" to="/products">Explore products <ArrowRight size={17} /></Link>
    </div>
    <img src="/chilli.svg" alt="" width="420" height="370" />
  </section>
}
