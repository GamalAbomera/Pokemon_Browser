import Button from "../atoms/Button";

interface PaginationProps {
  count: number;
  currentPage: number;
  limit: number;
  offset: number;
  onChange: (page: number) => void;
}
export default function Pagination({
  count,
  currentPage,
  limit,
  onChange,
}: PaginationProps) {
  const pagesCount = Math.ceil(count / limit);
  const buttonsAfter = currentPage + 5;
  const buttons = [];
  for (let i = currentPage; i <= buttonsAfter; i++) {
    if (i < pagesCount && i > 1) {
      buttons.push(i);
    }
  }
  const handlePageChange = (page: number) => {
    onChange(page);
  };
  return (
    <div className="flex flex-col gap-2 items-center p-2">
      <div className="flex items-center gap-1 flex-wrap justify-center">
        <Button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </Button>
        <Button active={currentPage === 1} onClick={() => handlePageChange(1)}>
          1
        </Button>
        {currentPage > 2 && <Button>...</Button>}
        {buttons.map((button) => (
          <Button
            active={currentPage === button}
            key={button}
            onClick={() => handlePageChange(button)}
          >
            {button}
          </Button>
        ))}
        {currentPage <= pagesCount - 7 && <Button>...</Button>}
        <Button
          active={currentPage === pagesCount}
          onClick={() => handlePageChange(pagesCount)}
        >
          {pagesCount}
        </Button>
        <Button
          disabled={currentPage === pagesCount}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </Button>
      </div>
      <p className="text-center text-gray-600">
        Page {currentPage} of {pagesCount} {limit} Pokemon shown at this page
      </p>
    </div>
  );
}
