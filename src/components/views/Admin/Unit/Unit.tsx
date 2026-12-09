"use client"
import TableC from "@/components/customUi/TableC";
import useUnit from "./useUnit";
import React, { useCallback, useEffect } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { columns, IColumnsUnitAdmin } from "./columns";
import { IUnit } from "@/types/unit";
import Image from "next/image";
import CreateUnit from "./CreateUnit";
import { useTranslations } from "next-intl";
import DeleteUnit from "./DeleteUnit";


type Props = {
  locale: "id" | "en"
}


const Unit = (props: Props) => {
  const {
    locale
  } = props;

  const {
    page,
    limit,
    search,
    discount,

    setQuery,

    data,
    isLoading,
    isRefetching,
    refetch,
    isError,
    error,

    handleSearch,
    clearSearch,

    handleSelectDiscount,

    handleSelectLimit,

    handleSelectPagination
  } = useUnit();

  const searchParams = new URLSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    setQuery();
  }, [searchParams, pathname, page, limit, search, discount]);


  const t = useTranslations("Admin.UnitPage")


  const RenderCell = useCallback((data: IUnit, column: IColumnsUnitAdmin) => {
    const value = data[column.id as keyof IUnit];
    
    switch (column.id) {
      case "dailyRate":
        return (
          <span>
            Rp. {Number(value).toLocaleString("id-ID")}
          </span>
        );
      case "image":
        return (
          <div className="w-18 relative">
            <Image
              src={value as string}
              alt={data.name}
              width={100}
              height={100}
              className="w-full object-cover"
            />
          </div>
        );

      case "actions":
        return (
          <div className="flex justify-end gap-2">
            <Link 
              href={`/admin/unit/${data.id}`}
              className="bg-blue-500 text-white px-2 py-1 rounded-lg hover:bg-blue-600 active:scale-95 transition-transform duration-200"
            >
              {t("List.actions.edit")}
            </Link>
            
            <DeleteUnit 
              unit={data}
              refetch={refetch}
            />
          </div>
        );
      default:
        return value as React.ReactNode;
    }
  }, [data]);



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
        placeholderSearch={t("List.Filter.placeholder")}
        buttonSearch={t("List.Filter.button")}

        isSelectDiscount
        discount={discount}
        onSelectDiscount={handleSelectDiscount}

        isSelectLimit
        onSelectLimit={handleSelectLimit}

        isPagination
        onSelectPagination={handleSelectPagination}

        isCreating
        create={
          <CreateUnit refetch={refetch} />
        }
      />
      
    </div>
    )
  );
} 
export default Unit;