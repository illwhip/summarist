"use client"

import { AiOutlineLoading3Quarters } from "react-icons/ai"
import { AiFillFileText } from "react-icons/ai"
import { RiPlantFill } from "react-icons/ri"
import { FaHandshake } from "react-icons/fa"
import Image from "next/image"
import pricing from "@/app/assets/pricing-top.png"
import Footer from "../components/footer"
import { useState } from "react"
import classNames from "classnames"
import FaqAccordion from "../components/faqAccordion"
import { app } from "../firebase/init"
import { useRouter } from "next/navigation"
import { getCheckoutUrl } from "../firebase/stripe"


export default function Sales() {
  const router = useRouter()
  const [premiumPlan, setPremiumPlan] = useState(true)
  const [basicPlan, setBasicPlan] = useState(false)
  const [loading, setLoading] = useState(false)

  function selectPremium() {
    setBasicPlan(false)
    setPremiumPlan(true)
  }

  function selectBasic() {
    setPremiumPlan(false)
    setBasicPlan(true)
  }

  async function buyYearly() {
    setLoading(true)
    const priceId = "price_1UlcejKdG1o0AQu8uhfY86gK"
    const checkoutUrl = await getCheckoutUrl(app, priceId)
    router.push(checkoutUrl)
  }

  async function buyMonthly() {
    setLoading(true)
    const priceId = "price_1UlcfVKdG1o0AQu8WgMxCq42"
    const checkoutUrl = await getCheckoutUrl(app, priceId)
    router.push(checkoutUrl)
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
          </div>
        </div>
        <div className="sales--purchase">
          <button 
            type="button" 
            className="btn sales--btn"
            onClick={premiumPlan ? buyYearly : buyMonthly}
          >
            <span className={classNames("sales--btn--text", {"sales--btn--text--active" : loading})}>
              {basicPlan ? "Start your first month" : "Start your free 7-day trial"}
            </span>
            <span className={classNames("loading--icon", {"loading--icon--active": loading})}>
              <AiOutlineLoading3Quarters />
            </span>
          </button>
          <p>{basicPlan ? "30-day money back guarantee, no questions asked." : "Cancel your trial at any time before it ends, and you won't be charged."}</p>
        </div>
        <FaqAccordion />
      </div>
      <Footer />
    </>
  )
}
