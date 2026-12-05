import { PaginationReviewsProps } from 'pages/landing/models/types';

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from 'shared/ui';

export function PaginationReviews({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationReviewsProps) {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <Pagination>
      <PaginationContent className="w-full justify-between">
        <PaginationItem className="flex justify-start gap-6">
          <div className="flex gap-6">
            <PaginationPrevious
              className="text-foreground ring-foreground/20 hover:bg-primary dar:hover:bg-primary/80 ring"
              onClick={handlePrevious}
              disabled={currentPage === 1}
            />
            <PaginationNext
              className="text-foreground ring-foreground/20 focus:bg-primary hover:bg-primary dar:hover:bg-primary/80 ring"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            />
          </div>
        </PaginationItem>
        <PaginationItem className="justify-end">
          <div className="flex gap-2">{renderDots(totalPages, currentPage, onPageChange)}</div>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function renderDots(totalPages: number, currentPage: number, onPageChange: (page: number) => void) {
  return Array.from({ length: totalPages }, (_value, index) => {
    const isActive = currentPage === index + 1;
    return (
      <button
        type="button"
        key={index}
        aria-label={`Перейти на страницу ${index + 1}`}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => onPageChange(index + 1)}
        className={`size-2 rounded-full transition-colors ${isActive ? 'bg-primary' : 'bg-muted'}`}
      />
    );
  });
}
