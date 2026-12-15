import { GetAllBrandsResponse, GetAllCategoriesResponse, GetAllProductsResponse, productDetailsResponse } from "../types/product.type";

export async function GetAllCategories(): Promise<GetAllCategoriesResponse> {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories?limit=12", {
        cache: "force-cache",
        next: { revalidate: 90 },
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch categories");
    }
    return data;
}

export async function GetAllBrands(): Promise<GetAllBrandsResponse> {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=100", {
        cache: "force-cache",
        next: { revalidate: 90 },
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch brands");
    }
    return data;
}

export async function GetAllProducts(): Promise<GetAllProductsResponse> {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products`,{
        cache: `force-cache`,
        next:{
            revalidate: 90
        }
    }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
    }

    
    return data;
}

export async function searchProducts(keyword: string): Promise<GetAllProductsResponse> {
    const products = await GetAllProducts();
    const query = keyword.trim().toLocaleLowerCase();
    const matches = products.data.filter((product) =>
        [product.title, product.description, product.brand?.name, product.category?.name]
            .some((value) => value?.toLocaleLowerCase().includes(query))
    );

    return {
        ...products,
        results: matches.length,
        data: matches,
        metadata: {
            ...products.metadata,
            currentPage: 1,
            numberOfPages: matches.length ? 1 : 0,
            limit: matches.length,
            nextPage: 0,
        },
    };
}

export async function getProductDetails(id:string):Promise<productDetailsResponse>{
    const response= await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`,{
        cache: `force-cache`,
        next:{
            revalidate: 90
        }
    });
    

    if (!response.ok) {
        throw new Error("Error in fetching product details");
    }

    const data = await response.json();
    
    return data; 
}

