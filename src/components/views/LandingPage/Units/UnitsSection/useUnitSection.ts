import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

const useUnitSection = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleSelectPagination = (page: number) => {
        const query = new URLSearchParams(searchParams.toString());

        query.set("page", String(page));

        router.replace(`${pathname}?${query.toString()}#unit-list`);
    };


    const createCategoryUrl = (category?: string) => {
        const params = new URLSearchParams(searchParams.toString());
    
        if (category) {
          params.set("category", category);
        } else {
          params.delete("category");
        }
    
        params.set("page", "1");
    
        return `${pathname}?${params.toString()}`;
    };

    const handleRemoveFilter = (keys: string[]) => {
        const params = new URLSearchParams(searchParams.toString());

        keys.forEach((key) => params.delete(key));

        params.set("page", "1");

        router.replace(`${pathname}?${params.toString()}#unit-list`);
    };



    return {
        handleSelectPagination,

        createCategoryUrl,

        handleRemoveFilter
    };
};

export default useUnitSection;