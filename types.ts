
export interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
