'use client';

import { useState } from 'react';
// import { Comment } from '@/app/lib/strapi'; // Removed unused import
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

interface CommentFormProps {
  weblogId: number;
  parentCommentId?: number; // Optional, for nested comments
  onCommentPosted: () => void;
  onCancel?: () => void; // Optional, for reply form cancellation
}

export default function CommentForm({
  weblogId,
  parentCommentId,
  onCommentPosted,
  onCancel,
}: CommentFormProps) {
  const [authorName, setAuthorName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    if (!authorName.trim() || !content.trim()) {
      setError('لطفاً نام و محتوای نظر را وارد کنید.');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          weblogId,
          authorName,
          email: email.trim() === '' ? undefined : email,
          content,
          parentCommentId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'خطا در ارسال نظر');
      }

      setAuthorName('');
      setEmail('');
      setContent('');
      setSuccess(true);
      onCommentPosted(); // Notify parent component to refresh comments
    } catch (err: unknown) { // Changed 'any' to 'unknown' for better type safety
      let errorMessage = 'خطایی رخ داد. لطفاً دوباره تلاش کنید.';
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 md:p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-5 border-b pb-3 border-amber-100">
        {parentCommentId ? 'ارسال پاسخ' : 'دیدگاه خود را بنویسید'}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="authorName" className="block text-sm font-medium text-gray-700 mb-1">
            نام <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="authorName"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            required
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            ایمیل (اختیاری)
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
            دیدگاه شما <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-y"
            required
            disabled={isLoading}
          ></textarea>
        </div>
        {error && (
          <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
            <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm">دیدگاه شما با موفقیت ثبت شد و پس از تأیید نمایش داده خواهد شد.</p>
          </div>
        )}
        <div className="flex justify-end gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50"
              disabled={isLoading}
            >
              لغو
            </button>
          )}
          <button
            type="submit"
            className="px-5 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'در حال ارسال...' : 'ارسال دیدگاه'}
          </button>
        </div>
      </form>
    </div>
  );
}
