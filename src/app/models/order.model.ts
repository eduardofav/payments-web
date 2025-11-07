import { Product } from "./product.model";

export interface Order {
    OrderId?: string;
    Method: string;
    Products: Product[];
    Amount: number;
    Status?: string;
    Fee?: number;
    Provider?: string;

}
