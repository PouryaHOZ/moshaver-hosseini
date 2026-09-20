'use client';

import { Comment } from '@/app/lib/strapi';
import CommentItem from './CommentItem';
import { ChatBubbleLeftRightIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

interface CommentListProps {
  weblogId: number;
  comments: Comment[];
  isLoading: boolean;
  error: string | null;
  fetchComments: () => void; // Function to re-fetch comments
}

export default function CommentList({
  weblogId,
  comments,
  isLoading,
  error,
  fetchComments,
}: CommentListProps) {

  if (isLoading) {
    return (
      <div className="text-center py-8 text-gray-600 flex flex-col items-center gap-2">
        <ArrowPathIcon className="w-6 h-6 animate-spin text-amber-500" />
        <span>در حال بارگذاری نظرات...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600 flex flex-col items-center gap-2">
        <p>خطا: {error}</p>
        <button
          onClick={fetchComments}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {comments.length === 0 ? (
        <div className="text-center py-8 text-gray-500 flex flex-col items-center gap-3">
          <ChatBubbleLeftRightIcon className="w-10 h-10 text-gray-500" />
          <p className="text-lg font-medium">تاکنون هیچ دیدگاهی ثبت نشده است.</p>
          <p className="text-sm">اولین نفری باشید که دیدگاه خود را به اشتراک می‌گذارد!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              weblogId={weblogId}
              onCommentPosted={fetchComments}
            />
          ))}
        </div>
      )}
    </div>
  );
}
