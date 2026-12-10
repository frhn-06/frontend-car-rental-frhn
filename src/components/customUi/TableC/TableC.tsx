import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { cls } from "@/utils/cls";
import { LimitItemsSelect, UnitDiscountSelect } from "@/utils/template";
import { useMemo } from "react";

export type IColumn<T> = {
  id: keyof T | "actions";
  text: string;
};

type Props<T extends { id: string | number }> = {
  locale?: "id" | "en";

  columns: IColumn<T>[];
  data?: T[];
  renderCell?: (data: T, column: IColumn<T>) => React.ReactNode;

  limit?: number;
  isSelectLimit?: boolean;
  onSelectLimit: (value: number) => void;

  page?: number;
  isPagination?: boolean;
  onSelectPagination: (value: number) => void;

  totalPage?: number;
  total?: number;

  isLoading?: boolean;
  isRefetching?: boolean;

  isSearching?: boolean;
  onSearch?: (search: string) => void;
  clearSearch?: () => void;
  placeholderSearch?: string;
  buttonSearch?: string;

  isSelectDiscount?: boolean;
  discount?: boolean | undefined;
  onSelectDiscount?: (discount: "all" | "true" | "false") => void;

  isCreating?: boolean;
  create?: React.ReactNode;

  textNotFound?: string;
};

function TableC<T extends { id: string | number }>(props: Props<T>) {
  const { 
    locale = "id",

    columns,
    data,
    renderCell,

    limit,
    isSelectLimit,
    onSelectLimit,

    page,
    isPagination,
    onSelectPagination,

    totalPage,
    total,

    isLoading = false,
    isRefetching = false,

    isSearching = false,
    onSearch,
    placeholderSearch = "Search....",
    buttonSearch = "Search",

    isSelectDiscount = false,
    discount,
    onSelectDiscount,

    isCreating = false,
    create = null,

    textNotFound = "Data is not found"
  } = props;


  const RenderInputSearch = useMemo(() => (
    <Field 
      orientation="horizontal" 
      className="w-full max-w-80 gap-2"
    >
      <Input 
        type="search" 
        placeholder={placeholderSearch}
        className="bg-primary-foreground focus:bg-primary-foreground/80"
        onChange={(e) => onSearch && onSearch(e.target.value)}
      />
      <Button>
        {buttonSearch}
      </Button>
    </Field>
  ), [onSearch]);


  const RenderDiscountSelect = useMemo(() => {
    const discountValue = discount === undefined ? "all" : discount ? "true" : "false";
    return (
      <Select 
        items={UnitDiscountSelect(locale)} 
        value={discountValue}
        onValueChange={(value) => onSelectDiscount && onSelectDiscount(value as "all" | "true" | "false") }
      >
        <SelectTrigger className="w-full max-w-48 bg-primary-foreground focus:bg-primary-foreground/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {locale === "id" ? "Filter Diskon" : "Discount Filter"}
            </SelectLabel>
            {UnitDiscountSelect(locale).map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  },[locale, discount, onSelectDiscount])


  const RenderCaption = () => {
    switch (locale) {
      case "id":
        return `Menampilkan ${limit} dari ${data?.length}, halaman ${page} dari ${totalPage}`;
      case "en":
        return `Showing ${limit} of ${data?.length}, page ${page} of ${totalPage}`;
      default:
        return "";
    }
  }



  const RenderLimitSelect = useMemo(() => {
    return (
      <Select 
        items={LimitItemsSelect} 
        value={limit}
        onValueChange={(value) => onSelectLimit && onSelectLimit(value as number) }
      >
        <SelectTrigger className="w-24 bg-primary-foreground focus:bg-primary-foreground/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {locale === "id" ? "Filter Limit" : "Limit Filter"}
            </SelectLabel>
            {LimitItemsSelect.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  },[limit, onSelectLimit])


  const RenderPagination = useMemo(() => {
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious 
              aria-disabled={Number(page) <= 1}
              onClick={() => {
                if(Number(page) > 1) onSelectPagination(Number(page) - 1)
              }}
              className={cls(Number(page) <= 1 && "text-gray-400 hover:text-gray-400")}
            />
          </PaginationItem>
          {Array.from({length: Number(totalPage)}).map((item, i) => {
            const active = (i+1) === page;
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
              aria-disabled={Number(page) >= Number(totalPage)}
              onClick={() => {
                if(Number(page) < Number(totalPage)) onSelectPagination(Number(page) + 1)
              }}
              className={cls(Number(page) >= Number(totalPage) && "text-gray-400 hover:text-gray-400")}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
  },[page, totalPage])



  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 md:flex-row">
        {isSearching && RenderInputSearch}

        {isCreating && create}
      </div>

      {isSelectDiscount && RenderDiscountSelect}



      <div className={cls("relative rounded-xl overflow-hidden", {
        "h-36" : isLoading || isRefetching
      })}>
        
        {/* saat loading dan refetch */}
        {(isLoading || isRefetching) && (
          <div className="absolute z-10 top-0 bottom-0 min-h-36 w-full flex items-center justify-center bg-black/40 backdrop-blur-xs">
            <Spinner className="text-primary w-8 h-8" />
          </div>
        )}

        {/* saat data kosong */}
        {!(isLoading && isRefetching) && data && data?.length < 1 && (
          <div className="flex items-center justify-center h-24">
            <p className="italic text-muted-foreground">
              {textNotFound}
            </p>
          </div>  
        )}

        {/* saat ada data */}
        {data && data?.length > 0 && (
          <Table className="bg-primary-foreground " >
            <TableCaption>{RenderCaption()}</TableCaption>

            <TableHeader className="bg-primary/10">
              <TableRow>
                {columns.map((column) => {
                  const actionColumn = column.id === "actions";
                  return (
                    <TableHead 
                      key={String(column.id)}
                      className={cls("text-primary", actionColumn && "text-right")}
                    >
                      {column.text}
                    </TableHead>
                  )
                })}
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.map((item) => (
                <TableRow key={item.id}>
                  {columns.map((column) => (
                    <TableCell
                      key={String(column.id)}
                      className={cls({
                        "font-medium": column.id === "name",
                        "text-right": column.id === "actions",
                      })}
                    >
                      {renderCell
                          ? renderCell(item, column)
                          : column.id === "actions"
                          ? null
                          : String(item[column.id] ?? "")
                      }
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* saat ada data */}
        {data && data?.length > 0 && (
          <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            {isSelectLimit && limit && (
              <div className="w-fit mx-auto">
                {RenderLimitSelect}
              </div>
            )}
            {isPagination && page && totalPage && (
              <div className="w-fit mx-auto">
                {RenderPagination}
              </div>
            )}
          </div>
        )}
        
      </div>
    </div>
  );
} 


export default TableC;