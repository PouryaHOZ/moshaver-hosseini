'use client';

import { useState, useCallback, useEffect } from 'react';
import CommentList from './CommentList';
import CommentForm from './CommentForm';
import { Comment } from '@/app/lib/strapi';

interface CommentSectionClientProps {
  weblogId: number;
}

export default function CommentSectionClient({ weblogId }: CommentSectionClientProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/comments?weblogId=${weblogId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch comments');
      }
      const data = await response.json();
      // Simple nested structure (parent comments with their direct replies)
      const topLevelComments = data.filter((c: Comment) => !c.parentComment);
      const nestedComments = topLevelComments.map((c: Comment) => ({
        ...c,
        replies: data.filter((reply: Comment) => reply.parentComment?.id === c.id),
      }));
      setComments(nestedComments);
    } catch (err: unknown) { // Changed 'any' to 'unknown'
      let errorMessage = 'خطا در بارگذاری نظرات.';
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [weblogId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return (
    <section className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">نظرات</h2>
      <CommentList comments={comments} isLoading={isLoading} error={error} fetchComments={fetchComments} weblogId={weblogId} />
      <div className="mt-8">
        <CommentForm weblogId={weblogId} onCommentPosted={fetchComments} />
      </div>
    </section>
  );
}
