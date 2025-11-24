import CTA from './ui/home/cta'
import WhatDoWeDo from './ui/home/what-do-we-do'
import Introduction from './ui/home/introduction'
import Tops from './ui/home/tops'
import Blogs from './ui/home/blogs'
import FAQ from './ui/home/faq'
import PageSectionsNav from './ui/page-sections-nav'
export default function Main(){
    return(<> 
        <PageSectionsNav/>
        <Introduction id="introduction"/>
        <WhatDoWeDo id="services"/>
        <Tops id="success-stories"/>
        {/*<WhyUs/>*/}
        <CTA id="contact-cta"/>
        <Blogs id="blog-posts"/>
        <FAQ id="faq"/>
        </>)
}