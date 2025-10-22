import React from 'react'

export const Button = ({text="button"}) => {
  return (
    <button className="px-6 py-3 cursor-pointer bg-[#6C541E] text-white rounded-full shadow hover:bg-[#5a461a] transition">
            {text}
    </button>
  )
}
