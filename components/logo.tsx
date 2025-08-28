

import Image from "next/image"

export function Logo() {
  return (
    <div className="flex items-center justify-center text-center">
      <div className="relative w-[180px] h-[60px] md:w-[220px] md:h-[80px] max-h-[80px] flex items-center justify-center">
        <img
          src="/images/new-logo.png"
          alt="Reptile Factory Logo"
          className="object-contain w-full h-full"
          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))', maxHeight: '80px' }}
        />
      </div>
    </div>
  )
}
