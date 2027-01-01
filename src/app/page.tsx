import React from 'react'
import HomePage from '@/app/home-page'
import ChurchSite from '@/components/church-site/ChurchSite'

const page = () => {
  return (
    <main id="main-content">
      <ChurchSite />
      <HomePage />
    </main>
  )
}

export default page
