// import { revalidatePath } from 'next/cache';
// import { NextRequest, NextResponse } from 'next/server';

// export async function POST(request: NextRequest) {
//   const secret = request.nextUrl.searchParams.get('secret');
//   const path = request.nextUrl.searchParams.get('path');

//   if (secret !== process.env.MY_SECRET_TOKEN) {
//     return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
//   }

//   if (!path) {
//     return NextResponse.json({ message: 'Missing path param' }, { status: 400 });
//   }

//   try {
//     revalidatePath(path);
//     // Revalidate specific blog paths for robustness
//     if (path.startsWith('/blog')) {
//       revalidatePath('/blog', 'page');
//       revalidatePath('/blog/[slug]', 'page');
//     }
//     revalidatePath('/sitemap.xml'); // Always revalidate sitemap when content changes
//     return NextResponse.json({ revalidated: true, now: Date.now() });
//   } catch (err) {
//     return NextResponse.json({ message: 'Error revalidating', error: err }, { status: 500 });
//   }
// }
export {};
