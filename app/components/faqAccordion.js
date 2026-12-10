"use client"

import { useState } from "react"
import { items } from "../data/faq"

export default function FaqAccordion() {
  const [isActive, setIsActive] = useState(null)

  return (
    <div>
      {items.map((item, i) => (
        <detail key={i} isActive={isActive === i}>
          <summary>{item.q}</summary>
          <p>{items.a}</p>
        </detail>
      ))}
    </div>
  )
}