import Navbar from '@/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <main className="min-h-screen  overflow-hidden">
    <div className="mx-auto  min-h-screen">
      {/* Header/Navigation */}
      <Navbar />

      <h1>This is works components</h1>
    </div>
  </main>
  )
}

export default page
