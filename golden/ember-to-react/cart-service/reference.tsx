import { createContext, useContext, useState, type ReactNode } from 'react';

type Cart = { items: string[]; add: (item: string) => void };

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const add = (item: string) => setItems((prev) => [...prev, item]);
  return <CartContext value={{ items, add }}>{children}</CartContext>;
}

export function useCart(): Cart {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}

export function AddToCart({ product }: { product: string }) {
  const cart = useCart();
  return (
    <>
      <button type="button" onClick={() => cart.add(product)}>
        Add {product}
      </button>
      <span>{cart.items.length} in cart</span>
    </>
  );
}
