import React from "react";

const Pagination = ({ page, totalResults, pageSize, onPageChange }) => {
  const totalPages = Math.ceil(totalResults / pageSize);

  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        ◀ Prev
      </button>
      <span>
        Page {page} of {totalPages || 1}
      </span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next ▶
      </button>
    </div>
  );
};

export default Pagination;
