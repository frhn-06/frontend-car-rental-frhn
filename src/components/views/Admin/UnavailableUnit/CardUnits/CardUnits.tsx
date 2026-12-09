import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import ActivateUnit from "../ActivateUnit"
import { IUnit } from "@/types/unit"
import { useMemo } from "react"
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { LimitItemsSelect2 } from "@/utils/template"
import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination"
import { cls } from "@/utils/cls"


type Props = {
  locale: "id" | "en"

  title: string;
  
  isTotal?: boolean;
  total: number;
  totalPage?: number;

  data: IUnit[];
  refetch: () => void;

  isCaption?: boolean;
  caption?: string;

  isSelectLimit?: boolean;
  limit?: number;
  onSelectLimit?: (value: number) => void

  isPagination?: boolean;
  page: number;
  onSelectPagination?: (value: number) => void;
}

const CardUnits = (props: Props) => {
  const {
    locale,

    title,
  
    isTotal,
    total,
    totalPage,

    data,
    refetch,

    isCaption,
    caption,

    limit,
    isSelectLimit,
    onSelectLimit,

    isPagination,
    page,
    onSelectPagination
  } = props;

  



  const RenderLimitSelect = useMemo(() => {
    return (
      <Select 
        items={LimitItemsSelect2} 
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
            {LimitItemsSelect2.map((item) => (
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
                if(Number(page) > 1 && onSelectPagination) onSelectPagination(Number(page) - 1)
              }}
              className={cls(Number(page) <= 1 && "text-gray-400 hover:text-gray-400")}
              text={locale === "id" ? "Sebelumnya" : "Previous"}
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
                      if(onSelectPagination) onSelectPagination(i + 1)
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
                if(Number(page) < Number(totalPage) && onSelectPagination) onSelectPagination(Number(page) + 1)
              }}
              className={cls(Number(page) >= Number(totalPage) && "text-gray-400 hover:text-gray-400")}
              text={locale === "id" ? "Selanjutnya" : "Next"}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
  },[page, totalPage, onSelectPagination])



  return (
    <div>
      <Card>
        <CardHeader className="flex flex-row justify-between">
          <CardTitle>
            {title}
          </CardTitle>

          {isTotal && (
            <Badge variant="outline">
              total {total}
            </Badge>
          )}
        </CardHeader>
        <CardContent>
          <div className="w-full py-4 overflow-x-auto">
            <div className="w-full flex flex-col gap-8">
              {data?.map((unit: IUnit) => (
                <div key={unit?.id} className="flex flex-wrap gap-3 justify-between">
                  <div className="flex gap-4 items-start w-[85%]">
                    <div className="w-18 aspect-square rounded-lg overflow-hidden">
                      <Image 
                        src={String(unit?.image)} 
                        alt={`unit-${unit?.id}`} 
                        height={200} 
                        width={200} 
                        className="w-full aspect-square object-cover" 
                      />
                    </div>

                    <div className="flex flex-col">
                      <h1 className="text-xl font-semibold text-foreground">
                        {unit?.name}
                      </h1>
                      <p className="text-muted-foreground">
                        {unit?.plat} - {unit?.year}
                      </p>
                      <Badge 
                        variant={unit?.status === "INACTIVE" ? "destructive" : "secondary"} 
                        className="mt-1"
                      >
                        {unit?.status}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <ActivateUnit 
                      refetch={refetch}
                      unit={unit}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        {isCaption && (
          <CardFooter>
            <p>
              {caption}
            </p>
          </CardFooter>
        )}
      </Card>

      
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

    </div>
  )
}


export default CardUnits