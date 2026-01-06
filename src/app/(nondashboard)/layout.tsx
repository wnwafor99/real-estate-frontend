import Navbar from '@/components/Navbar'
import React, { Children } from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className = {"h-full flex w-full"}>
        <Navbar />
        <main className= {'h-full flex w-full flex-col '}
        style={{paddingTop:'${NAVBAR_HEIGHT}px'}}
        >
            {children}
        </main>
    </div>
  )
}

export default layout