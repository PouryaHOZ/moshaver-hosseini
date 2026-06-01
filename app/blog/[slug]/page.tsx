import { getWeblog, getWeblogs } from '@/app/lib/strapi';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { formatPersianDate } from '@/app/lib/dateUtils';
import { calculateReadingTime } from '@/app/lib/blogUtils';
import { extractHeadings, generateHeadingId } from '@/app/lib/tocUtils';
import ScrollToTocButton from '@/app/ui/blog/ScrollToTocButton'; // Import the new component
import {
  CalendarIcon,
  ClockIcon,
  ShareIcon,
  ArrowLeftIcon,
  BookOpenIcon,
  TagIcon,
  ListBulletIcon
} from '@heroicons/react/24/outline';
// import CommentList from '@/app/ui/blog/CommentList'; // Removed unused import
// import CommentForm from '@/app/ui/blog/CommentForm'; // Removed unused import
import CommentSectionClient from '@/app/ui/blog/CommentSectionClient';
import { Suspense } from 'react';
import { WeblogPageSkeleton } from '@/app/ui/skeletons';

// export async function generateStaticParams() {
//   const weblogs = await getWeblogs();
//   return weblogs.map((weblog: { slug: string }) => ({
//     slug: weblog.slug,
//   }));
// }

// export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
//   const { slug } = await params;
//   const weblog = await getWeblog(slug);

//   if (!weblog) {
//     return {};
//   }

//   // Extract description: text after h1 and before the first h2
//   const h1Regex = /#\s(.+)/; // Regex to capture h1 content
//   const firstH2Regex = /\n(##\s.+)/; // Regex to capture the first h2 content

//   const h1Match = weblog.content.match(h1Regex);
//   const firstH2Match = weblog.content.match(firstH2Regex);

//   let descriptionText = '';

//   if (h1Match && firstH2Match && firstH2Match.index !== undefined) {
//     const h1EndIndex = weblog.content.indexOf(h1Match[0]) + h1Match[0].length;
//     if (h1EndIndex < firstH2Match.index) {
//       descriptionText = weblog.content.substring(h1EndIndex, firstH2Match.index).trim();
//     }
//   } else if (h1Match) {
//     // If no h2, take everything after h1
//     const h1EndIndex = weblog.content.indexOf(h1Match[0]) + h1Match[0].length;
//     descriptionText = weblog.content.substring(h1EndIndex).trim();
//   }

//   // Remove markdown formatting from descriptionText for meta description
//   const cleanDescription = descriptionText.replace(/\*\*|__|\*|_|`|\n/g, ' ').replace(/\s\s+/g, ' ').trim();

//   return {
//     title: `${weblog.title} | دکتر حسینی - بهترین مشاور کنکور تجربی و ریاضی`,
//     description: cleanDescription || `مقاله‌ی ${weblog.title} در وبلاگ دکتر حسینی، بهترین مشاور کنکور تجربی و ریاضی را بخوانید.`,
//   };
// }

// async function WeblogContent({ slug }: { slug: string }) {
//   const weblog = await getWeblog(slug);

//   if (!weblog) {
//     notFound();
//   }

//   // Get related articles (excluding current one)
//   const allWeblogs = await getWeblogs();
//   const relatedWeblogs = allWeblogs
//     .filter(w => w.id !== weblog.id)
//     .slice(0, 3);

//   const thumbnailUrl = weblog.thumbnail?.url;
//   const persianDate = formatPersianDate(weblog.publishedAt || weblog.createdAt);
//   const readingTime = calculateReadingTime(weblog.content);
//   const tocItems = extractHeadings(weblog.content);

//   // Find the insertion point for TOC (after first h2 in Markdown)
//   const firstH2Regex = /\n(##\s.+)/; // Regex to capture the first h2 content
//   const firstH2Match = weblog.content.match(firstH2Regex);

//   let introContent = weblog.content;
//   let mainContentAfterIntro = '';
//   let firstH2ElementId = '';

//   if (firstH2Match && firstH2Match.index !== undefined) {
//     introContent = weblog.content.substring(0, firstH2Match.index);
//     mainContentAfterIntro = weblog.content.substring(firstH2Match.index);
//     firstH2ElementId = generateHeadingId(firstH2Match[1].replace(/^##\s/, ''));
//   }

//   return (
//     <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
//       {/* Breadcrumbs */}
//       <div className="bg-white border-b border-gray-200">
//         <div className="container mx-auto px-4 md:px-8 py-4">
//           <nav className="flex items-center gap-2 text-sm text-gray-600">
//             <Link href="/" className="hover:text-amber-600 transition-colors">خانه</Link>
//             <span>/</span>
//             <Link href="/#blogs" className="hover:text-amber-600 transition-colors">مقالات</Link>
//             <span>/</span>
//             <span className="text-gray-900 font-medium">{weblog.title}</span>
//           </nav>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//           {/* Main Content */}
//           <article className="lg:col-span-8">
//             {/* Back Button */}
//             <Link
//               href="/blog"
//               className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors mb-6 group"
//             >
//               <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
//               <span>بازگشت به مقالات</span>
//             </Link>

//             {/* Hero Image */}
//             {thumbnailUrl && (
//               <div className="relative w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl mb-8">
//                 <Image
//                   src={thumbnailUrl.startsWith('http') ? thumbnailUrl : `${process.env.NEXT_PUBLIC_STRAPI_API_URL?.replace('/api', '')}${thumbnailUrl}`}
//                   alt={weblog.title}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 66vw"
//                   priority
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//               </div>
//             )}

//             {/* Article Header */}
//             <header className="mb-8">
//               <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
//                 {weblog.title}
//               </h1>

//               {/* Metadata Bar */}
//               <div className="flex flex-wrap items-center gap-4 md:gap-6 pb-6 border-b-2 border-gray-200">
//                 <div className="flex items-center gap-2 text-gray-600">
//                   <CalendarIcon className="w-5 h-5 text-amber-600" />
//                   <span className="text-sm md:text-base font-medium">{persianDate}</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-600">
//                   <ClockIcon className="w-5 h-5 text-amber-600" />
//                   <span className="text-sm md:text-base font-medium">{readingTime} دقیقه مطالعه</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-600">
//                   <BookOpenIcon className="w-5 h-5 text-amber-600" />
//                   <span className="text-sm md:text-base font-medium">مقاله آموزشی</span>
//                 </div>
//               </div>

//               {/* Social Share Buttons */}
//               <div className="flex items-center gap-3 mt-6">
//                 <span className="text-sm font-semibold text-gray-700">اشتراک‌گذاری:</span>
//                 <div className="flex items-center gap-2">
//                   <a
//                     href={`https://telegram.me/share/url?url=${encodeURIComponent(process.env.NEXT_PUBLIC_BASE_URL + '/blog/' + weblog.slug)}&text=${encodeURIComponent(weblog.title)}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
//                   >
//                     <ShareIcon className="w-5 h-5" />
//                   </a>
//                   <a
//                     href={`https://t.me/share/url?url=${encodeURIComponent(process.env.NEXT_PUBLIC_BASE_URL + '/blog/' + weblog.slug)}&text=${encodeURIComponent(weblog.title)}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors text-sm font-medium"
//                   >
//                     تلگرام
//                   </a>
//                   <a
//                     href={`https://api.whatsapp.com/send?text=${encodeURIComponent(weblog.title + ' ' + process.env.NEXT_PUBLIC_BASE_URL + '/blog/' + weblog.slug)}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
//                   >
//                     واتساپ
//                   </a>
//                 </div>
//               </div>
//             </header>

//             {/* Main Content Sections */}
//             <section className="prose prose-lg max-w-none mb-12">
//               {/* Introductory Content */}
//               <Markdown components={{
//                 h1: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h1 id={id} className="text-gray-900 mt-10 mb-6 pb-3 border-b-2 border-amber-200 scroll-mt-20" {...props}>{_children}</h1>;
//                 },
//                 h2: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   // Assign a specific ID to the first h2 for the scroll button trigger
//                   const h2Id = id === firstH2ElementId ? firstH2ElementId : id;
//                   return <h2 id={h2Id} className="text-gray-800 mt-8 mb-4 text-2xl font-bold scroll-mt-20" {...props}>{_children}</h2>;
//                 },
//                 h3: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h3 id={id} className="text-gray-800 mt-6 mb-3 text-xl font-semibold scroll-mt-20" {...props}>{_children}</h3>;
//                 },
//                 h4: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h4 id={id} className="text-gray-800 mt-5 mb-2 text-lg font-semibold scroll-mt-20" {...props}>{_children}</h4>;
//                 },
//                 h5: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h5 id={id} className="text-gray-800 mt-4 mb-2 text-base font-semibold scroll-mt-20" {...props}>{_children}</h5>;
//                 },
//                 h6: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h6 id={id} className="text-gray-800 mt-4 mb-2 text-sm font-semibold scroll-mt-20" {...props}>{_children}</h6>;
//                 },
//                 p: ({ children: _children, ...props }) => <p className="mb-6 leading-8 text-base md:text-lg text-gray-700" {...props}>{_children}</p>,
//                 img: ({ children: _children, ...props }) => {
//                   const imgSrc = props.src as string || '';
//                   if (!imgSrc) return null;
//                   const imgAlt = props.alt as string || '';
//                   const imgWidth = props.width ? Number(props.width) : undefined;
//                   const imgHeight = props.height ? Number(props.height) : undefined;

//                   return (
//                     <div className="my-8 rounded-xl shadow-xl overflow-hidden">
//                       <Image
//                         {...props}
//                         src={imgSrc}
//                         alt={imgAlt}
//                         width={imgWidth}
//                         height={imgHeight}
//                         className="w-full h-auto object-cover"
//                       />
//                     </div>
//                   );
//                 },
//                 a: ({ children: _children, ...props }) => <a className="text-amber-600 hover:text-amber-800 underline font-medium transition-colors" {...props}>{_children}</a>,
//                 ul: ({ children: _children, ...props }) => <ul className="list-disc list-inside mb-6 mr-6 space-y-3" {...props}>{_children}</ul>,
//                 ol: ({ children: _children, ...props }) => <ol className="list-decimal list-inside mb-6 mr-6 space-y-3" {...props}>{_children}</ol>,
//                 li: ({ children: _children, ...props }) => <li className="leading-7 text-gray-700" {...props}>{_children}</li>,
//                 blockquote: ({ children: _children, ...props }) => (
//                   <blockquote className="border-r-4 border-amber-400 pr-6 my-8 italic text-gray-700 bg-amber-50 p-4 rounded-lg" {...props}>{_children}</blockquote>
//                 ),
//                 code: ({ children: _children, ...props }) => (
//                   <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-amber-700" {...props}>{_children}</code>
//                 ),
//                 pre: ({ children: _children, ...props }) => (
//                   <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto my-8" {...props}>{_children}</pre>
//                 ),
//               }}>
//                 {introContent}
//               </Markdown>

//               {/* Table of Contents - Injected after introduction */}
//               {tocItems.length > 0 && (
//                 <div id="toc-main-section" className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-xl shadow-lg p-6 md:p-8 border-2 border-amber-200 my-8">
//                   <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-amber-300">
//                     <ListBulletIcon className="w-6 h-6 text-amber-600" />
//                     <h3 className="text-xl md:text-2xl font-bold text-gray-900">فهرست مطالب</h3>
//                   </div>
//                   <nav className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                     {tocItems.map((item, index) => (
//                       <a
//                         key={index}
//                         href={`#${item.id}`}
//                         className={`flex items-start gap-2 text-sm text-gray-700 hover:text-amber-600 hover:bg-white/60 transition-all rounded-lg py-2 px-3 ${
//                           item.level === 1 ? 'font-bold md:col-span-2 border-r-4 border-amber-500' :
//                           item.level === 2 ? 'font-semibold' :
//                           item.level === 3 ? 'pr-4 text-xs' :
//                           'pr-8 text-xs'
//                         }`}
//                       >
//                         <span className="text-amber-600 flex-shrink-0 mt-1">•</span>
//                         <span className="flex-1">{item.text}</span>
//                       </a>
//                     ))}
//                   </nav>
//                 </div>
//               )}

//               {/* Remaining Content */}
//               <Markdown components={{
//                 h1: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h1 id={id} className="text-gray-900 mt-10 mb-6 pb-3 border-b-2 border-amber-200 scroll-mt-20" {...props}>{_children}</h1>;
//                 },
//                 h2: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   // Assign a specific ID to the first h2 for the scroll button trigger
//                   const h2Id = id === firstH2ElementId ? firstH2ElementId : id;
//                   return <h2 id={h2Id} className="text-gray-800 mt-8 mb-4 text-2xl font-bold scroll-mt-20" {...props}>{_children}</h2>;
//                 },
//                 h3: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h3 id={id} className="text-gray-800 mt-6 mb-3 text-xl font-semibold scroll-mt-20" {...props}>{_children}</h3>;
//                 },
//                 h4: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h4 id={id} className="text-gray-800 mt-5 mb-2 text-lg font-semibold scroll-mt-20" {...props}>{_children}</h4>;
//                 },
//                 h5: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h5 id={id} className="text-gray-800 mt-4 mb-2 text-base font-semibold scroll-mt-20" {...props}>{_children}</h5>;
//                 },
//                 h6: ({ children: _children, ...props }) => {
//                   const text = String(_children);
//                   const id = generateHeadingId(text);
//                   return <h6 id={id} className="text-gray-800 mt-4 mb-2 text-sm font-semibold scroll-mt-20" {...props}>{_children}</h6>;
//                 },
//                 p: ({ children: _children, ...props }) => <p className="mb-6 leading-8 text-base md:text-lg text-gray-700" {...props}>{_children}</p>,
//                 img: ({ children: _children, ...props }) => {
//                   const imgSrc = props.src as string || '';
//                   if (!imgSrc) return null;
//                   const imgAlt = props.alt as string || '';
//                   const imgWidth = props.width ? Number(props.width) : undefined;
//                   const imgHeight = props.height ? Number(props.height) : undefined;

//                   return (
//                     <div className="my-8 rounded-xl shadow-xl overflow-hidden">
//                       <Image
//                         {...props}
//                         src={imgSrc}
//                         alt={imgAlt}
//                         width={imgWidth}
//                         height={imgHeight}
//                         className="w-full h-auto object-cover"
//                       />
//                     </div>
//                   );
//                 },
//                 a: ({ children: _children, ...props }) => <a className="text-amber-600 hover:text-amber-800 underline font-medium transition-colors" {...props}>{_children}</a>,
//                 ul: ({ children: _children, ...props }) => <ul className="list-disc list-inside mb-6 mr-6 space-y-3" {...props}>{_children}</ul>,
//                 ol: ({ children: _children, ...props }) => <ol className="list-decimal list-inside mb-6 mr-6 space-y-3" {...props}>{_children}</ol>,
//                 li: ({ children: _children, ...props }) => <li className="leading-7 text-gray-700" {...props}>{_children}</li>,
//                 blockquote: ({ children: _children, ...props }) => (
//                   <blockquote className="border-r-4 border-amber-400 pr-6 my-8 italic text-gray-700 bg-amber-50 p-4 rounded-lg" {...props}>{_children}</blockquote>
//                 ),
//                 code: ({ children: _children, ...props }) => (
//                   <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-amber-700" {...props}>{_children}</code>
//                 ),
//                 pre: ({ children: _children, ...props }) => (
//                   <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto my-8" {...props}>{_children}</pre>
//                 ),
//               }}>
//                 {mainContentAfterIntro}
//               </Markdown>
//             </section>

//             {/* Tags Section */}
//             <div className="flex items-center gap-3 mb-12 pb-8 border-b-2 border-gray-200">
//               <TagIcon className="w-6 h-6 text-amber-600" />
//               <div className="flex flex-wrap gap-2">
//                 <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">مشاوره کنکور</span>
//                 <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">فیزیک</span>
//                 <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">شیمی</span>
//               </div>
//             </div>

//             {/* Related Articles */}
//             {relatedWeblogs.length > 0 && (
//               <section className="mb-12">
//                 <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-amber-200">
//                   مقالات مرتبط
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   {relatedWeblogs.map((related) => (
//                     <Link
//                       key={related.id}
//                       href={`/blog/${related.slug}`}
//                       className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
//                     >
//                       {related.thumbnail?.url && (
//                         <div className="relative w-full aspect-video overflow-hidden">
//                           <Image
//                             src={related.thumbnail.url.startsWith('http') ? related.thumbnail.url : `${process.env.NEXT_PUBLIC_STRAPI_API_URL?.replace('/api', '')}${related.thumbnail.url}`}
//                             alt={related.title}
//                             fill
//                             className="object-cover group-hover:scale-110 transition-transform duration-500"
//                           />
//                         </div>
//                       )}
//                       <div className="p-4">
//                         <h3 className="text-lg font-bold text-gray-800 group-hover:text-amber-600 transition-colors line-clamp-2 mb-2">
//                           {related.title}
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           {formatPersianDate(related.publishedAt || related.createdAt)}
//                         </p>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Comments Section */}
//             <CommentSectionClient weblogId={weblog.id} />
//           </article>

//           {/* Sidebar */}
//           <aside className="lg:col-span-4 space-y-6">
//             {/* Popular Posts */}
//             <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
//               <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-amber-200">
//                 پربازدیدترین مقالات
//               </h3>
//               <div className="space-y-4">
//                 {allWeblogs.slice(0, 5).map((post, index) => (
//                   <Link
//                     key={post.id}
//                     href={`/blog/${post.slug}`}
//                     className="flex items-start gap-3 group hover:bg-gray-50 p-3 rounded-lg transition-colors"
//                   >
//                     <span className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center font-bold text-sm">
//                       {index + 1}
//                     </span>
//                     <div className="flex-1 min-w-0">
//                       <h4 className="text-sm font-semibold text-gray-800 group-hover:text-amber-600 transition-colors line-clamp-2">
//                         {post.title}
//                       </h4>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {formatPersianDate(post.publishedAt || post.createdAt)}
//                       </p>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* Categories */}
//             <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
//               <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-amber-200">
//                 دسته‌بندی‌ها
//               </h3>
//               <div className="space-y-2">
//                 {['مشاوره کنکور', 'فیزیک', 'شیمی', 'ریاضی', 'زیست‌شناسی'].map((category) => (
//                   <Link
//                     key={category}
//                     href={`/blog?category=${category}`}
//                     className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 rounded-lg transition-colors"
//                   >
//                     {category}
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* CTA Card */}
//             <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-lg p-6 text-white">
//               <h3 className="text-xl font-bold mb-3">مشاوره رایگان</h3>
//               <p className="text-amber-50 mb-4 text-sm">
//                 برای دریافت مشاوره رایگان با ما در تماس باشید
//               </p>
//               <Link
//                 href="/contactus"
//                 className="inline-block w-full text-center px-6 py-3 bg-white text-amber-600 rounded-lg hover:bg-amber-50 transition-colors font-bold"
//               >
//                 تماس با ما
//               </Link>
//             </div>
//           </aside>
//         </div>
//       </div>

//       {/* Floating Scroll to TOC Button */}
//       {firstH2ElementId && (
//         <ScrollToTocButton tocId="toc-main-section" triggerElementId={firstH2ElementId} />
//       )}
//     </div>
//   );
// }

export default async function WeblogPage({ params }: { params: Promise<{ slug: string }> }) {
  // const { slug } = await params;
  return (
    <Suspense fallback={<WeblogPageSkeleton />}>
      {/* <WeblogContent slug={slug} /> */}
    </Suspense>
  );
}
