"use client"
import TableC from "@/components/customUi/TableC";
import { useCallback, useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { columns, IColumnNonActiveStaff } from "./columns";
import { IStaff } from "@/types/staff";
import useNonActiveStaff from "./useNonActiveStaff";
import ActivateStaff from "./ActivateStaff";
import DeleteStaff from "./DeleteStaff";
import { useTranslations } from "next-intl";


type Props = {
  locale: "id" | "en"
}


const NonActiveStaff = (props: Props) => {
  const {
    locale
  } = props;

  const {
    page,
    limit,
    search,

    setQuery,

    data,
    isLoading,
    isRefetching,
    refetch,
    isError,
    error,

    handleSearch,
    clearSearch,

    handleSelectLimit,

    handleSelectPagination
  } = useNonActiveStaff();

  const searchParams = new URLSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    setQuery();
  }, [searchParams, pathname, page, limit, search]);


  const t = useTranslations("Admin.NonActiveStaffPage")


  const RenderCell = useCallback(
    (data: IStaff, column: IColumnNonActiveStaff) => {
      switch (column.id) {
        case "phone":
          return data.phone ?? "-";

        case "actions":
          return (
            <div className="flex justify-end gap-2">
              <ActivateStaff
                staff={data}
                refetch={refetch}
              />
              <DeleteStaff
                staff={data}
                refetch={refetch}
              />
            </div>
          );

        default:
          return String(data[column.id] ?? "-");
      }
    },[data]
  );



  const RenderError = () => {
    return (
      <div className="px-4 py-6 flex items-center justify-center">
        <h1 className="text-red-500 font-bold text-xl">
          {error?.message}
        </h1>
      </div>
    )
  }


  return (
    isError ? (
      RenderError()
    ) : (
    <div>
      <TableC
        locale={locale}

        columns={columns(locale)}
        data={data?.data}
        renderCell={RenderCell}

        limit={limit}
        page={page}

        totalPage={data?.pagination?.totalPage}
        total={data?.pagination?.total}

        isLoading={isLoading}
        isRefetching={isRefetching}

        isSearching
        onSearch={handleSearch}
        clearSearch={clearSearch}
        placeholderSearch={t("List.search.placeholder")}
        buttonSearch={t("List.search.button")}
        
        isSelectLimit
        onSelectLimit={handleSelectLimit}

        isPagination
        onSelectPagination={handleSelectPagination}
      />
      
    </div>
    )
  );
} 
export default NonActiveStaff;