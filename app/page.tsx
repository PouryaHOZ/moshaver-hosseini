
import Footer from './ui/home/footer'
import CTA from './ui/home/cta'
import WhyUs from './ui/home/why-us'
import WhatDoWeDo from './ui/home/what-do-we-do'
import Introduction from './ui/home/introduction'
export default function Main(){
    return(<>
        <Introduction/>
        <WhatDoWeDo/>
        <WhyUs/>
        <CTA/>
        <Footer/>
        </>)
}