import Image from 'next/image'
import introductionImage from '@/public/img/introduction-image.jpg'
import manToConsultIcon from '@/public/icons/man-to-consult.svg'
import rocket from '@/public/img/rocket.png'
import trophyPrizeMedal from '@/public/icons/trophy-prize-medal.svg'
import maleStudentStudyingIcon from '@/public/icons/male-student-studying.svg'
import wavingHandIcon from '@/public/icons/waving-hand.svg'
import { FadeIn, ZoomIn } from './ui/scroll-effector'
import classIcon from '@/public/icons/class.svg'
import supportingBussinessIcon from '@/public/icons/supporting-business-person.svg'
import stepUpMaleIcon from '@/public/icons/step-up-male.svg'
import doctorIcon from '@/public/icons/doctor.svg'
import teacherIcon from '@/public/icons/teacher.svg'
import miladTower from '@/public/img/milad-tower.png'
import savingsIcon from '@/public/icons/savings.svg'
import pouryaHOZ from '@/public/img/pourya-hoz.jpg'
export default function Main(){
    return(<><div>
        <ZoomIn><Image quality={10} className="object-cover h-[50vh]" src={introductionImage} alt="دکتر محمدمهدی حسینی"/></ZoomIn>
        <ZoomIn><div className="flex px-2 flex-col gap-20 text-center bg-blue-50 text-xl py-16 leading-loose font-bold">
            <div className="flex flex-col-reverse gap-5"><Image src={wavingHandIcon} alt="" className="size-16 mx-auto"/><h1 className="text-blue-500 justify-normal text-4xl">سلام به شما عزیزان!</h1></div>
            <h2 className="text-xl text-slate-700">من <span className="text-blue-500 text-2xl">دکتر محمد مهدی حسینی</span> هستم</h2>
            <h2>دانشجوی <span className="text-blue-500 font-morvarid text-3xl">پزشکی قم</span> و <span className="text-blue-500 font-morvarid text-3xl">دبیر رسمی</span> آموزش و پرورش</h2>
            <FadeIn><h2 className="flex flex-col-reverse items-center gap-2"><Image className='size-16' src={trophyPrizeMedal} alt=""/><span>با <span className="text-yellow-500 text-4xl font-khodkar">بیش از 5 سال</span> سابقه تدریس در تیزهوشان و آموزشگاه های معتبر تهران!</span></h2></FadeIn>
            <FadeIn><h2>آماده هستم تا به شما در رسید به اهدافتون راهنمایی کنم!</h2></FadeIn>
            <FadeIn><Image quality={10} className="size-80 mx-auto" src={rocket} alt="با آموزشگاه کنکوری ما در قم، پیشرفت بکنید!"/></FadeIn>
        </div></ZoomIn>
        <ZoomIn><div className="flex px-2 flex-col leading-loose gap-10 bg-emerald-50 py-16">
            <FadeIn><h1 className="font-bold text-emerald-500 text-4xl text-center">چه خدماتی به شما ارائه می دهیم؟</h1></FadeIn>
            <div className="flex flex-col gap-20 flex-wrap jusitify-evenly">
                <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
                <Image quality={10} className="size-64" src={manToConsultIcon} alt="مشاوره کنکور قم"/>
                <h1 className="text-2xl font-bold text-center">مشاوره و برنامه ریزی کنکور</h1>
                <h2 className="text-xl font-bold text-center text-slate-700">
                با تجربه و دانش عمیق، به شما کمک می‌کنم تا یک برنامه‌ریزی شخصی و دقیق برای موفقیت در کنکور، به‌ویژه در رشته‌های پزشکی و مهندسی طراحی کنید، و در این مسیر، موفق بشید
                </h2>
                <h2 className="text-2xl font-bold text-center text-emerald-700">
                شما تنها نیستید، من در هر قدم همراهتون هستم!
                </h2>
                </div></FadeIn>
                <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
                <Image quality={10} className="size-64" src={classIcon} alt="مشاوره کنکور قم"/>
                <h1 className="text-2xl font-bold text-center">تدریس حرفه ای فیزیک و شیمی، چه در منزل، چه در آموزشگاه!</h1>
                <h2 className="text-xl font-bold text-right text-slate-700">
                تمامی مباحث فیزیک و شیمی را از پایه تا پیشرفته به شما تدریس می‌کنم تا در کنکور و امتحانات نهایی بهترین نتیجه را بگیرید. تدریس برای پسران و دختران به‌صورت خصوصی و در منزل یا آموزشگاه، متناسب با نیاز شما انجام میشه.
                </h2>
                </div></FadeIn>
                <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
                <Image quality={10} className="size-64" src={maleStudentStudyingIcon} alt="مشاوره کنکور قم"/>
                <h1 className="text-2xl font-bold text-center">آمادگی برای امتحانات نهایی و کنکور!</h1>
                <h2 className="text-xl font-bold text-right text-slate-700">
                تکنیک های تست زنی، روش های دادن امتحانات نهایی و شیوه خوندن دروس برای کنکور و امتحانات نهایی، همه این ها رو به شما یاد میدم تا بالاترین درصد ممکن و نمره 20 بگیرید!
                </h2>
                <h2 className="text-2xl font-bold text-center text-emerald-700">
                    با این آموزش‌ها، شما رو برای هر آزمونی آماده می کنم!
                </h2>
                </div></FadeIn>
                <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
                <Image quality={10} className="size-64" src={stepUpMaleIcon} alt="مشاوره کنکور قم"/>
                <h1 className="text-2xl font-bold text-center">مشاوره تحصیلی!</h1>
                <h2 className="text-xl font-bold text-right text-slate-700">
                    برای موفقیت و قبولی در مدارس تیزهوشان و دیگر مدارس برتر، برنامه ریزی دقیق و هدفمند به شما ارائه میدم
                </h2>
                <h2 className="text-2xl font-bold text-center text-emerald-700">
                    شما با یک مسیر مشخص، به بهترین نتایج خواهید رسید.
                </h2>
                </div></FadeIn>
                <FadeIn><div className="flex flex-1 gap-5 flex-col items-center">
                <Image quality={10} className="size-64" src={supportingBussinessIcon} alt="آموزشگاه کنکور قم"/>
                <h1 className="text-2xl font-bold text-center">پشتیبانی و پیگیری!</h1>
                <h2 className="text-xl font-bold text-right text-slate-700">
                    در تمام طول مسیر همراه شما هستم تا هر سوالی یا چالشی براتون پیش اومد، حل کنم و در اینکه با برنامه پیش برید، کمک میکنم.
                    <br/>
                    با انگیزه و انرژی مثبت همیشه کنار شما هستم!
                </h2>
                <h2 className="text-2xl font-bold text-center text-emerald-700">
                    یک جلسه کافیست تا تفاوت را حس کنید!
                </h2>
                </div></FadeIn>
            </div>
        </div></ZoomIn>
        <ZoomIn><div className="flex flex-col bg-indigo-50 items-center text-md text-center py-16 px-2 leading-loose gap-24">
            <h1 className="text-4xl font-bold text-indigo-500 text-center">
                چرا من؟
            </h1>
            <FadeIn><div className="flex items-center">
            <Image src={doctorIcon} className="size-32 w-fit" alt=""/>
            <div className="flex-1 flex-col items-center">
                <h1 className="text-2xl text-indigo-700 font-bold">
                    دانشجوی پزشکی قم هستم
                </h1>
                <h2 className="text-justify ">
                    پس من تمام این مسیر رو گذروندم و کامل با مسیر رتبه برتری آشنایی دارم
                </h2>
            </div>
            </div></FadeIn>
            <FadeIn><div className="flex items-center flex-row-reverse">
            <Image src={teacherIcon} className="size-32 scale-x-[-1] w-fit" alt=""/>
            <div className="flex-1 flex-col items-center">
                <h1 className="text-2xl text-indigo-700 font-bold">
                    مدرس رسمی آموزش و پرورش هستم
                </h1>
                <h2 className="text-justify ">
                    پس به بهترین شیوه میتونم تدریس کنم
                </h2>
            </div>
            </div></FadeIn>
            <FadeIn><div className="flex items-center">
            <div className="w-32"><Image src={miladTower} className="h-32 mx-auto w-fit object-contain" alt=""/></div>
            <div className="flex-col flex-3 w-fit">
                <h1 className="text-2xl text-indigo-700 font-bold">
                    سابقه تدریس و مشاوره مدارس تیزهوشان و موسسات تهران و مدرسه ماندگار امام صادق قم دارم
                </h1>
                <h2 className="text-justify ">
                    پس هم تجربه خیلی خوبی در تدریس دارم
                    و هم به بهترین ها مشاوره دادم
                </h2>
            </div>
            </div></FadeIn>
            <FadeIn><div className="flex items-center flex-row-reverse">
            <Image src={savingsIcon} className="size-32 w-fit" alt=""/>
            <div className="flex-1 flex-col items-center">
                <h1 className="text-2xl text-indigo-700 font-bold">
                    کیفیت بالا و قیمت مناسب!
                </h1>
                <h2 className="text-justify ">
                    اگه مشکل مالی هم داشته باشید، با شما کنار میام و نمیزارم از خدماتم محروم بشید!
                    <br/>
                    و مطمئن باشید کیفیت رو حفظ میکنم و به بهترین شکل خدماتم رو ارائه میدم!
                </h2>
            </div>
            </div></FadeIn>
        </div></ZoomIn>
        <ZoomIn><div className='flex flex-col py-16 gap-24 bg-amber-50'>
            <h1 className="text-2xl font-bold text-amber-600 text-center">
                برای دریافت مشاوره و اطلاعات بیشتر، همین حالا با من تماس بگیرید!
            </h1>
            <h2 className="text-xl font-bold text-amber-600 text-center">
                مطمئن باشید، یک جلسه کافیه تا تفاوت رو حس کنید!
                <br/>
                <span className="text-emerald-500 text-3xl">این جلسه رو مهمونم باشید!</span>
            </h2>
            <h2 className="text-2xl font-bold text-amber-600 text-center">
                برای تماس بر روی شماره زیر کلیک کنید!
            </h2>
            <a href="tel:09931434970"><h2 className="text-5xl font-bold text-slate-700 font-morvarid text-center">09931434970</h2></a>
        </div>
        </ZoomIn>
        </div>
        <footer className="text-slate-700 text-sm text-center border-t-2 border-indigo-600 bg-indigo-200 rounded-[1rem_1rem_0_0]">
            <h1 className="bottom-4 relative py-1 border-2 border-indigo-600 px-2 bg-indigo-200 rounded-2xl w-fit mx-auto">حقوق این سایت برای <span className="font-bold text-black">دکتر محمدمهدی حسینی</span> محفوظ است</h1>
            <div className="flex gap-2 w-full justify-center items-center"><h1>
                طراحی و توسعه و بهینه سازی <span className="font-bold text-black">پوریا حبیب اله زاده</span>
            </h1><Image src={pouryaHOZ} className="size-12 rounded-full" alt="پوریا حبیب اله زاده"/></div>
        </footer>
        </>)
}