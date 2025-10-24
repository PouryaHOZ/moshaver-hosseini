import CTA from './ui/home/cta'
import WhyUs from './ui/home/why-us'
import WhatDoWeDo from './ui/home/what-do-we-do'
import Introduction from './ui/home/introduction'
import CTAFloat from './ui/cta'
import Tops from './ui/home/tops'
import Blogs from './ui/home/blogs'
export default function Main(){
    return(<>
        {/*<CTAFloat/>*/}
        <Introduction/>
        <WhatDoWeDo/>
        <Tops/>
        {/*<WhyUs/>*/}
        <CTA/>
        <Blogs/>
        </>)
}