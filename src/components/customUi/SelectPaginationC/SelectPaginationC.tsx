import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination"
import { cls } from "@/utils/cls";


type Props = {
  currentPage: number;
  totalPage: number;
  onSelectPagination: (page: number) => void;
}

const SelectPaginationC = (props: Props) => {
  const {
    currentPage,
    totalPage,
    onSelectPagination
  } = props

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious 
            aria-disabled={currentPage <= 1}
            onClick={() => {
              if(currentPage > 1) onSelectPagination(currentPage - 1)
            }}
            className={cls(currentPage <= 1 && "text-gray-400 hover:text-gray-400")}
          />
        </PaginationItem>
        {Array.from({length: totalPage}).map((_, i) => {
          const active = (i+1) === currentPage;
          return (
            <PaginationItem key={i}>
              {active ? (
                <PaginationLink 
                  isActive
                >
                  {i + 1}
                </PaginationLink>
              ) : (
                <PaginationLink 
                  onClick={() => {
                    onSelectPagination(i + 1)
                  }}
                >
                  {i + 1}
                </PaginationLink>
              )}
            </PaginationItem>
          )
        })}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext 
            aria-disabled={currentPage >= totalPage}
            onClick={() => {
              if(currentPage < totalPage) onSelectPagination(currentPage + 1)
            }}
            className={cls(currentPage >= totalPage && "text-gray-400 hover:text-gray-400")}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}


export default SelectPaginationC