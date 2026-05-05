// import BlogsSection from './ui/page-sections/blogs-section';
import PageSectionsNav from './ui/page-sections/page-sections-nav';
import Introduction from './ui/page-sections/introduction';
import DecisionSection from './ui/home/decision-section';
import Tops from './ui/page-sections/tops';
import CTA from './ui/page-sections/cta';
import FAQ from './ui/page-sections/faq';
import ReviewsSection from './ui/review-section';

export default function Main() {
    return (<>
      <PageSectionsNav mode="home"/>
      <Introduction mode="home"/>
      <DecisionSection />
      <ReviewsSection />
      <Tops mode='home'/>
      <CTA mode="home"/>
      {/* <BlogsSection mode='home'/> */}
      <FAQ mode='home'/>
      </>);
}
