import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import StickyCallButton from './components/layout/StickyCallButton'
import Button from './components/common/Button'
import Input from './components/common/Input'
import Modal from './components/common/Modal'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' }
]

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Header links={NAV_LINKS} logoText="AirVault" />

        <main className="flex-1 px-4 py-8">
          <Routes>
            <Route path="/" element={<h1 className="mb-4 text-center text-3xl font-bold">Home</h1>} />
            <Route path="/about" element={<h1 className="mb-4 text-center text-3xl font-bold">About</h1>} />
            <Route path="/services" element={<h1 className="mb-4 text-center text-3xl font-bold">Services</h1>} />
            <Route path="/contact" element={<h1 className="mb-4 text-center text-3xl font-bold">Contact</h1>} />
          </Routes>

          <section className="py-6">
            <div className="mx-auto max-w-md text-center">
              <h2 className="mb-4 text-2xl font-bold">Button &amp; Modal Demo</h2>

              <div className="flex justify-center gap-3">
                <Button
                  label="Open Modal"
                  variant="primary"
                  onClick={() => setModalOpen(true)}
                />
                <Button
                  label="Secondary"
                  variant="secondary"
                  onClick={() => setModalOpen(true)}
                />
              </div>

              <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Sample Modal"
              >
                <p className="mb-4 text-gray-700">
                  This is a reusable modal with overlay, close on Esc and outside click,
                  focus trap, and aria attributes.
                </p>
                <Button
                  label="Close"
                  variant="secondary"
                  onClick={() => setModalOpen(false)}
                />
              </Modal>
            </div>
          </section>

          <section className="py-6">
            <div className="mx-auto max-w-md space-y-4">
              <h2 className="mb-4 text-2xl font-bold text-center">Input Demo</h2>

              <Input
                label="Email"
                name="email"
                type="email"
                placeholder="enter email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                helperText="We'll never share your email"
              />

              <Input
                label="Password"
                name="password"
                type="password"
                placeholder="enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                error={password.length > 0 && password.length < 8 ? 'Password must be at least 8 characters' : (!password ? 'Password must be at least 8 characters' : '')}
                helperText="Minimum 8 characters"
              />
            </div>
          </section>
        </main>

        <Footer
          businessName="AirVault Pty Ltd"
          abn="00 000 000 000"
          address="142 James Street, Guildford WA 6055"
          links={NAV_LINKS}
        />

        <StickyCallButton phone="08 6102 4890" label="Call Now" />
      </div>
    </Router>
  )
}
