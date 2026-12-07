"use client"

import { AiFillFileText } from "react-icons/ai"
import { RiPlantFill } from "react-icons/ri"
import { FaHandshake } from "react-icons/fa"
import { IoIosArrowDown } from "react-icons/io"
import Image from "next/image"
import pricing from "@/app/assets/pricing-top.png"
import Footer from "../components/footer"
import { useState } from "react"


export default function Sales() {
  const [selectedBasic, setSelectedBasic] = useState(false)
  const [selectedPremium, setSelectedPremium] = useState(false)

  const premium = "premium"
  const basic = "basic"

  return (
    <>
      <div className="sales--container">
        <div className="sale--header">
          <h2>Get unlimited access to many amazing books to read</h2>
          <p>Turn ordinary moments into amazing learning opportunities</p>
        </div>
        <figure className="sales--img--wrapper">
          <Image src={pricing} alt="" />
        </figure>
        <div className="sales--points">
          <div className="sales--point">
            <AiFillFileText />
            <p className="sales--point--para"><span className="text--highlight">Key ideas in few min</span> with many books to read</p>
          </div>
          <div className="sales--point">
            <RiPlantFill />
            <p className="sales--point--para"><span className="text--highlight">3 million</span> people growing with Summarist everyday</p>
          </div>
          <div className="sales--point">
            <FaHandshake />
            <p className="sales--point--para"><span className="text--highlight">Precise recommendations</span> collections curated by experts</p>
          </div>
        </div>
        <div className="sales--plans">
          <h3>Choose the plan that fits you</h3>
          <form
            className="sales--plans--form"
            onSubmit={() => setSelectedBasic(false)}
          >
            <div className="premium--plan">
              <input
                type="checkbox"
                value="premium"
                onChange={() => setSelectedPremium(true)}
                id={premium}
                checked={selectedPremium}
              />
              <div className="plan--details">
                <p className="plan--term">Premium Plus Yearly</p>
                <p className="plan--price">$72.83/year</p>
                <p className="plan--feature">7-day free trial included</p>
              </div>
            </div>            
            <p>or</p>
            <div className="basic--plan">
              <input
                type="checkbox"
                value="basic"
                onChange={() => setSelectedBasic(true)}
                id={basic}
                checked={selectedBasic}
              />
              <div className="plan--details">
                <p className="plan--term">Premium Monthly</p>
                <p className="plan--price">$12.37/month</p>
                <p className="plan--feature">No trial included</p>
              </div>
            </div>              
            <div className="sales--purchase">
              <button 
                type="submit" 
                className="btn sales--btn"
              >
                Start your free 7-day trial
              </button>
              <p>Cancel your tial at any time before it ends, and you won't be charged.</p>
            </div>          
          </form>
        </div>
        <div className="sales--faqs">
          <div className="sales--faq">
            <h3>How does the free 7-day trial work?</h3>
            <IoIosArrowDown />
            <p>Begin your complimentary 7-day trial with Summarist annua membership. You are under no obligation to continue your subscription, and you will only be billed when the trial period expires. With Premium access, you can learn at your own pace and as frequently as you desire, and you may terminate your subsciption prior to the conclusion of the 7-day free trial.</p>
          </div>
          <div className="sales--faq">
            <h3>Can I switch subscriptions from monthly to yearly, or yearly to monthly?</h3>
            <IoIosArrowDown />
            <p>While an annual plan is active, it is not feasible to switch to a monthly plan. However, once the current month ends, transitioning from a monthly plan to an annual plan is an option.</p>
          </div>
          <div className="sales--faq">
            <h3>What's included in the Premium plan?</h3>
            <IoIosArrowDown />
            <p>Premium membership provides you with the ultimate Summarist experience, including unrestricted entry to many best-selling books high-quality audio, the ability to download titles for offline reading, and the option to send your reads to your Kindle.</p>
          </div>
          <div className="sales--faq">
            <h3>Can I cancel during my trial or subscription?</h3>
            <IoIosArrowDown />
            <p>You will not be charged if you cancel your trial before its conclusion. While you will not have complete access to the entire Summarist library, you can still expand your knowledge with one curated book per day.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
