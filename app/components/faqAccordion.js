"use client"

import { useState } from "react"
import { items } from "../data/faq"
import classNames from "classnames"
import { IoIosArrowDown } from "react-icons/io"

export default function FaqAccordion() {
  const [activeIndex, setActiveIndex] = useState(0)

  function toggleFaq(i) {
    setActiveIndex(activeIndex === i ? null : i)
  }

  return (
    <div className="sales--faqs">
      {items.map((item, i) => (
        <div className="sales--faq" key={i}>
          <button
            type="button"
            className="sales--accordion--btn"
            onClick={() => toggleFaq(i)}
          >
            <h3>{item.q}</h3>
            <div className={classNames("arrow--wrapper", { "arrow--wrapper--open": activeIndex === i })}>
              <IoIosArrowDown />
            </div>
          </button>
          <div className={classNames("faq--answer", { "faq--answer--open": activeIndex === i })}>
            <div className="faq--answer--inner">{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  )
}