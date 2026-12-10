"use client"
import TableC from "@/components/customUi/TableC";
import { useCallback, useEffect } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import useActiveStaff from "./useActiveStaff";
import { columns, IColumnActiveStaff } from "./columns";
import { IStaff } from "@/types/staff";
import CreateStaff from "./CreateStaff";
import DeactivateStaff from "./DeactivatStaff";
import { useTranslations } from "next-intl";


type Props = {
  locale: "id" | "en"
}


const ActiveStaff = (props: Props) => {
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
  } = useActiveStaff();

  const searchParams = new URLSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    setQuery();
  }, [searchParams, pathname, page, limit, search]);


  const t = useTranslations("Admin.ActiveStaffPage")


  const RenderCell = useCallback(
    (data: IStaff, column: IColumnActiveStaff) => {
      switch (column.id) {
        case "phone":
          return data.phone ?? "-";

        case "actions":
          return (
            <div className="flex justify-end gap-2">
              <Link
                href={`/admin/active-staff/${data.id}`}
                className="bg-blue-500 text-white px-2 py-1 rounded-lg hover:bg-blue-600 active:scale-95 transition-transform duration-200"
              >
                {t("List.actions.edit")}
              </Link>

              <DeactivateStaff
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

        isCreating
        create={
          <CreateStaff refetch={refetch} />
        }
      />
      
    </div>
    )
  );
} 
export default ActiveStaff;