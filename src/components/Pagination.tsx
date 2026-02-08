"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const pages: (number | "...")[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <nav
      className="flex items-center justify-center gap-2 mt-8"
      aria-label="Paginação"
    >
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Página anterior"
        className="w-10 h-10 flex items-center justify-center rounded-full
                   bg-white/80 text-orange-primary border-2 border-orange-primary
                   hover:bg-orange-primary hover:text-white
                   disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/80 
                   disabled:hover:text-orange-primary
                   transition-all duration-200 shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      {/* Page numbers */}
      {visiblePages.map((page, index) =>
        page === "..." ? (
          <span
            key={`dots-${index}`}
            className="w-10 h-10 flex items-center justify-center text-white font-medium"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            aria-label={`Ir para página ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold
                       transition-all duration-200 shadow-md
                       ${
                         currentPage === page
                           ? "bg-white text-orange-primary border-2 border-orange-primary scale-110"
                           : "bg-white/50 text-white border-2 border-white/50 hover:bg-white hover:text-orange-primary"
                       }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Próxima página"
        className="w-10 h-10 flex items-center justify-center rounded-full
                   bg-white/80 text-orange-primary border-2 border-orange-primary
                   hover:bg-orange-primary hover:text-white
                   disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/80 
                   disabled:hover:text-orange-primary
                   transition-all duration-200 shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>
    </nav>
  );
}
