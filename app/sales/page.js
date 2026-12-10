"use client"

import { AiFillFileText } from "react-icons/ai"
import { RiPlantFill } from "react-icons/ri"
import { FaHandshake } from "react-icons/fa"
import { IoIosArrowDown } from "react-icons/io"
import Image from "next/image"
import pricing from "@/app/assets/pricing-top.png"
import Footer from "../components/footer"
import { useState } from "react"
import classNames from "classnames"
import Link from "next/link"
import FaqAccordion from "../components/faqAccordion"


export default function Sales() {
  const [premiumPlan, setPremiumPlan] = useState(true)
  const [basicPlan, setBasicPlan] = useState(false)
  const [faqOne, setFaqOne] = useState(false)
  const [faqTwo, setFaqTwo] = useState(false)
  const [faqThree, setFaqThree] = useState(false)
  const [faqFour, setFaqFour] = useState(false)

  function selectPremium() {
    setBasicPlan(false)
    setPremiumPlan(true)
  }

  function selectBasic() {
    setPremiumPlan(false)
    setBasicPlan(true)
  }
  
  function closeFaq() {
    setFaqOne(false)
    setFaqTwo(false)
    setFaqThree(false)
    setFaqFour(false)
  }

  function openFaqOne() {
    closeFaq()
    setFaqOne(true)
  }

  function openFaqTwo() {
    closeFaq()
    setFaqTwo(true)
  }

  function openFaqThree() {
    closeFaq()
    setFaqThree(true)
  }

  function openFaqFour() {
    closeFaq()
    setFaqFour(true)
  }

  return (
    <>
      <div className="sales--container">
        <div className="sales--header">
          <h2>Get unlimited access to many amazing books to read</h2>
          <p>Turn ordinary moments into amazing learning opportunities</p>
          <figure className="sales--img--wrapper">
          <Image className="sales--img" src={pricing} alt="" />
        </figure>
        </div>        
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
          <div className="sales--plans--form">
            <button 
              type="button"
              onClick={selectPremium}
              className={classNames("premium--plan", {"premium--plan--active": premiumPlan})}
            >
              <div className="selected--light">
                <div className={classNames("selected--bulb", {"selected--bulb--on": premiumPlan})}></div>
              </div>
              <div className="plan--details">
                <p className="plan--term">Premium Plus Yearly</p>
                <p className="plan--price">$72.83/year</p>
                <p className="plan--feature">7-day free trial included</p>
              </div>
            </button>            
            <div className="space space--sales">
              <span className="space--text">or</span>
            </div>
            <button 
              type="button"
              className={classNames("basic--plan", {"basic--plan--active": basicPlan})}
              onClick={selectBasic}
            >
              <div className="checkbox--wrapper">
                <div className="selected--light">
                  <div className={classNames("selected--bulb", {"selected--bulb--on": basicPlan})}></div>
                </div>
              </div>
              <div className="plan--details">
                <p className="plan--term">Premium Monthly</p>
                <p className="plan--price">$12.37/month</p>
                <p className="plan--feature">No trial included</p>
              </div>
            </button>              
            <div className="sales--purchase">
              <button 
                type="button" 
                className="btn sales--btn"
              >
                <Link href="/payment">
                  Start your free 7-day trial
                </Link>
              </button>
              <p>Cancel your trial at any time before it ends, and you won't be charged.</p>
            </div>          
          </div>
        </div>
        <div className="sales--faqs">
          <div className="sales--faq">
            <button 
              type="button" 
              className="sales--accordion--btn"
              onClick={faqOne ? closeFaq : openFaqOne}
            >              
              <h3>How does the free 7-day trial work?</h3>
              <div className={classNames("arrow--wrapper", {"arrow--wrapper--open": faqOne})}>
                <IoIosArrowDown />
              </div>
            </button>
            <p className={classNames("faq--para", {"faq--para--open": faqOne})}>Begin your complimentary 7-day trial with Summarist annua membership. You are under no obligation to continue your subscription, and you will only be billed when the trial period expires. With Premium access, you can learn at your own pace and as frequently as you desire, and you may terminate your subsciption prior to the conclusion of the 7-day free trial.</p>
          </div>
          <div className="sales--faq">
            <button 
              type="button" 
              className="sales--accordion--btn"
              onClick={faqTwo ? closeFaq : openFaqTwo}
            >
              <h3>Can I switch subscriptions from monthly to yearly, or yearly to monthly?</h3>
              <div className={classNames("arrow--wrapper", {"arrow--wrapper--open": faqTwo})}>
                <IoIosArrowDown />
              </div>
            </button>
            <p className={classNames("faq--para", {"faq--para--open": faqTwo})}>While an annual plan is active, it is not feasible to switch to a monthly plan. However, once the current month ends, transitioning from a monthly plan to an annual plan is an option.</p>
          </div>
          <div className="sales--faq">
            <button 
              type="button" 
              className="sales--accordion--btn"
              onClick={faqThree ? closeFaq : openFaqThree}
            >              
              <h3>What's included in the Premium plan?</h3>
              <div className={classNames("arrow--wrapper", {"arrow--wrapper--open": faqThree})}>
                <IoIosArrowDown />
              </div>
            </button>
            <p className={classNames("faq--para", {"faq--para--open": faqThree})}>Premium membership provides you with the ultimate Summarist experience, including unrestricted entry to many best-selling books high-quality audio, the ability to download titles for offline reading, and the option to send your reads to your Kindle.</p>
          </div>
          <div className="sales--faq">
            <button 
              type="button" 
              className="sales--accordion--btn"
              onClick={faqFour ? closeFaq : openFaqFour}
            >
              <h3>Can I cancel during my trial or subscription?</h3>
              <div className={classNames("arrow--wrapper", {"arrow--wrapper--open": faqFour})}>
                <IoIosArrowDown />
              </div>
            </button>
            <p className={classNames("faq--para", {"faq--para--open": faqFour})}>You will not be charged if you cancel your trial before its conclusion. While you will not have complete access to the entire Summarist library, you can still expand your knowledge with one curated book per day.</p>
          </div>
        </div>
        <FaqAccordion />
      </div>
      <Footer />
    </>
  )
}
