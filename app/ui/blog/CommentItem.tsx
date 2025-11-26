'use client';

import { useState } from 'react';
import { Comment } from '@/app/lib/strapi';
import { formatPersianDate } from '@/app/lib/dateUtils';
import { UserCircleIcon, ChatBubbleBottomCenterTextIcon, CalendarIcon } from '@heroicons/react/24/outline';
import CommentForm from './CommentForm'; // Assuming you'll create this later

interface CommentItemProps {
  comment: Comment;
  weblogId: number;
  onCommentPosted: () => void;
}

export default function CommentItem({
  comment,
  weblogId,
  onCommentPosted,
}: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);

  const handleReplyPosted = () => {
    setShowReplyForm(false);
    onCommentPosted();
  };

  return (
    <div className="bg-gray-50 rounded-xl p-4 md:p-5 shadow-sm border border-gray-100 mb-4 last:mb-0">
      <div className="flex items-center gap-3 mb-3">
        <UserCircleIcon className="w-10 h-10 text-gray-500 flex-shrink-0" />
        <div>
          <p className="font-bold text-gray-800 text-base md:text-lg">{comment.authorName}</p>
          <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>{formatPersianDate(comment.publishedAt || comment.createdAt).split(' - ')[0]}</span>
          </p>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-3 pl-1">
        {comment.content}
      </p>
      <button
        onClick={() => setShowReplyForm(!showReplyForm)}
        className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-sm transition-colors"
      >
        <ChatBubbleBottomCenterTextIcon className="w-4 h-4" />
        پاسخ
      </button>

      {showReplyForm && (
        <div className="mt-4 pr-6 border-r-2 border-amber-200">
          <CommentForm
            weblogId={weblogId}
            parentCommentId={comment.id}
            onCommentPosted={handleReplyPosted}
            onCancel={() => setShowReplyForm(false)}
          />
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 pr-6 border-r-2 border-gray-200">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={{
                ...reply,
                replies: [], // Replies to replies are not supported for now
              }}
              weblogId={weblogId}
              onCommentPosted={onCommentPosted}
            />
          ))}
        </div>
      )}
    </div>
  );
}
