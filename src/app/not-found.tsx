import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <section className="min-h-screen h-fit xl:h-screen pt-28 bg-background">
        <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="text-6xl font-[objectivity] font-light mb-4">404</h1>
            <p className="text-xl font-[objectivity] mb-8">Oops! The page you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className="text-md font-[objectivity] bg-foreground text-background px-6 py-3 rounded-full hover:bg-background hover:text-foreground border-2 border-foreground transition-colors">
                Go Back Home
            </Link>
        </div>
    </section>
  )
}

export default NotFound