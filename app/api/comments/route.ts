// import { NextRequest, NextResponse } from 'next/server';
// import { fetchStrapiData, Comment } from '@/app/lib/strapi';

// const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

// // Define the structure of a single comment item as returned by Strapi's API
// interface StrapiCommentResponseDataItem {
//   id: number;
//   attributes: {
//     authorName: string;
//     email?: string;
//     content: string;
//     createdAt: string;
//     updatedAt: string;
//     publishedAt: string;
//     isApproved?: boolean;
//     weblog?: { data: { id: number; attributes: { slug: string } } }; // Populated weblog relation
//     parentComment?: { data: { id: number } | null }; // Populated parentComment relation
//     replies?: { data: StrapiCommentResponseDataItem[] }; // Populated replies relation
//   };
// }

// export async function GET(request: NextRequest) {
//   const weblogId = request.nextUrl.searchParams.get('weblogId');

//   if (!weblogId) {
//     return NextResponse.json({ message: 'Missing weblogId param' }, { status: 400 });
//   }

//   try {
//     const response = await fetchStrapiData<{ data: StrapiCommentResponseDataItem[] }>(
//       `${STRAPI_API_URL}/comments?filters[weblog][id][$eq]=${weblogId}&filters[isApproved][$eq]=true&populate=replies,parentComment,weblog&sort=createdAt:desc`
//     );

//     const commentsData = response.data || [];

//     const comments: Comment[] = commentsData.map(item => ({
//       id: item.id,
//       authorName: item.attributes.authorName,
//       email: item.attributes.email,
//       content: item.attributes.content,
//       createdAt: item.attributes.createdAt,
//       updatedAt: item.attributes.updatedAt,
//       publishedAt: item.attributes.publishedAt,
//       isApproved: item.attributes.isApproved,
//       weblog: item.attributes.weblog?.data ? { id: item.attributes.weblog.data.id, slug: item.attributes.weblog.data.attributes.slug } : undefined,
//       parentComment: item.attributes.parentComment?.data ? { id: item.attributes.parentComment.data.id } : undefined,
//       replies: item.attributes.replies?.data.map(replyItem => ({
//         id: replyItem.id,
//         authorName: replyItem.attributes.authorName,
//         email: replyItem.attributes.email,
//         content: replyItem.attributes.content,
//         createdAt: replyItem.attributes.createdAt,
//         updatedAt: replyItem.attributes.updatedAt,
//         publishedAt: replyItem.attributes.publishedAt,
//         isApproved: replyItem.attributes.isApproved,
//         weblog: replyItem.attributes.weblog?.data ? { id: replyItem.attributes.weblog.data.id, slug: replyItem.attributes.weblog.data.attributes.slug } : undefined,
//         parentComment: replyItem.attributes.parentComment?.data ? { id: replyItem.attributes.parentComment.data.id } : undefined,
//       })) || [],
//     }));

//     return NextResponse.json(comments);
//   } catch (error: unknown) {
//     let errorMessage = 'Error fetching comments.';
//     if (error instanceof Error) {
//       errorMessage = error.message;
//     }
//     console.error('Error fetching comments:', error);
//     return NextResponse.json({ message: errorMessage }, { status: 500 });
//   }
// }

// export async function POST(request: NextRequest) {
//   try {
//     const { weblogId, authorName, email, content, parentCommentId } = await request.json();

//     if (!weblogId || !authorName || !content) {
//       return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
//     }

//     const commentData = {
//       data: {
//         authorName,
//         email,
//         content,
//         weblog: weblogId,
//         ...(parentCommentId && { parentComment: parentCommentId }),
//         publishedAt: new Date().toISOString(),
//         isApproved: false, // Ensure new comments are not approved by default
//       },
//     };

//     const response = await fetch(`${STRAPI_API_URL}/comments`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(commentData),
//     });

//     if (!response.ok) {
//       const errorData = await response.json();
//       console.error('Error posting comment to Strapi:', errorData);
//       return NextResponse.json({ message: 'Failed to post comment', details: errorData }, { status: response.status });
//     }

//     const newComment = await response.json();
//     return NextResponse.json(newComment, { status: 201 });
//   } catch (error: unknown) {
//     let errorMessage = 'Internal Server Error';
//     if (error instanceof Error) {
//       errorMessage = error.message;
//     }
//     console.error('Error in POST /api/comments:', error);
//     return NextResponse.json({ message: errorMessage }, { status: 500 });
//   }
// }
export {};