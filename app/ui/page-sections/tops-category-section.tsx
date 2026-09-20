'use client';

// FIX AUD-045 (P2): extracted from app/ui/page-sections/tops.tsx so the
// parent Tops can be a Server Component. CategorySection uses useState
// for the expand/collapse toggle; TopElement is also here because it's
// rendered by CategorySection (a Client Component cannot render a Server
// Component directly — it can only receive them as children).

import { ChevronDownIcon, ChevronUpIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { memo, useState, useCallback } from 'react';
import type { StudentCategory, ModeTheme } from './tops';

interface TopElementProps {
  student: import('./tops').Student;
  theme: ModeTheme;
}

const TopElement = memo(function TopElement({ student, theme }: TopElementProps) {
  // FIX AUD-045 (P2): avatar field removed from student data (was always
  // UserCircleIcon). Now hardcoded here to avoid passing a function across
  // the server-client boundary.

  return (
    <div className="card-modern flex w-full md:w-80 justify-between items-center p-6 group hover:scale-105 transition-transform duration-300 relative overflow-hidden">
      {/* Hover background overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-br ${theme.cardHoverBg} opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 relative z-10">
        <h3 className={`text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 ${theme.nameHoverColor} transition-colors`}>
          {student.name}
        </h3>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 font-medium">
          {student.acceptance}
        </p>
      </div>

      {/* Avatar */}
      <div className="relative z-10">
        <div className={`size-16 md:size-20 bg-linear-to-br ${theme.avatarRing} rounded-full p-1 group-hover:scale-110 active:scale-110 transition-transform duration-300`}>
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
            <UserCircleIcon className="size-12 md:size-16 text-gray-500" />
          </div>
        </div>
      </div>
    </div>
  );
});

TopElement.displayName = 'TopElement';

interface CategorySectionProps {
  category: StudentCategory;
  theme: ModeTheme;
  isLastCategory: boolean;
}

function CategorySection({ category, theme, isLastCategory }: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMoreButton = category.initialVisible !== undefined && category.students.length > category.initialVisible!;
  const visibleCount = isExpanded ? category.students.length : (category.initialVisible ?? category.students.length);
  const visibleStudents = category.students.slice(0, visibleCount);
  const hiddenCount = category.students.length - visibleCount;

  const handleToggleExpand = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  return (
    <div className={`w-full max-w-6xl mx-auto ${!isLastCategory ? 'mb-12 md:mb-16' : ''}`}>
      {/* Category Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          {category.title}
        </h3>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          {category.subtitle}
        </p>
        <div className={`w-20 h-1 bg-linear-to-r ${theme.dividerGradient} mx-auto rounded-full mt-4`} />
      </div>

      {/* Students Grid */}
      <div className="flex flex-wrap items-center gap-6 md:gap-8 justify-center px-4">
        {visibleStudents.map((student) => (
          <TopElement
            key={`${category.id}-${student.name}`}
            student={student}
            theme={theme}
          />
        ))}
      </div>

      {/* Show More/Less Button */}
      {hasMoreButton && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleToggleExpand}
            className="
              group flex items-center gap-2 px-8 py-3
              bg-gradient-to-r from-emerald-500 to-teal-600
              hover:from-emerald-600 hover:to-teal-700
              text-white font-semibold rounded-full
              shadow-lg hover:shadow-xl
              transform hover:-translate-y-0.5
              transition-all duration-300
              focus:outline-none focus:ring-4 focus:ring-emerald-300
              active:translate-y-0
            "
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `بستن لیست ${category.title}` : `نمایش تمام ${category.title}`}
          >
            <span className="text-sm sm:text-base">
              {isExpanded ? 'نمایش کمتر' : `نمایش بیشتر (${hiddenCount} نفر دیگر)`}
            </span>
            {isExpanded ? (
              <ChevronUpIcon className="size-5 group-hover:animate-bounce" />
            ) : (
              <ChevronDownIcon className="size-5 group-hover:animate-bounce" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}

CategorySection.displayName = 'CategorySection';

export default CategorySection;
