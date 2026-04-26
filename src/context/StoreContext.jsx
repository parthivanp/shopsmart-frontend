import { createContext, useContext, useEffect, useMemo, useState } from "react";
import productsData from "../data/products";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem("shopsmart-products");
      if (!raw) return productsData;

      const saved = JSON.parse(raw);

      if (!Array.isArray(saved) || saved.length === 0) {
        return productsData;
      }

      return saved;
    } catch (error) {
      return productsData;
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopsmart-wishlist")) || [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopsmart-cart")) || [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [compareItems, setCompareItems] = useState([]);

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      localStorage.setItem("shopsmart-products", JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    localStorage.setItem("shopsmart-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("shopsmart-cart", JSON.stringify(cart));
  }, [cart]);

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    setCompareItems((prev) => prev.filter((item) => item !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => {
    setCart([]);
    setCompareItems([]);
  };

  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
      oldPrice: Number(newProduct.oldPrice || 0),
      rating: Number(newProduct.rating || 4),
      reviews: Number(newProduct.reviews || 100),
      stock: true,
    };
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id ? updatedProduct : item,
      ),
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleCompare = (id) => {
    setCompareItems((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length === 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const shipping = subtotal > 100 ? 0 : subtotal === 0 ? 0 : 20;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <StoreContext.Provider
      value={{
        products,
        wishlist,
        cart,
        searchTerm,
        setSearchTerm,
        toggleWishlist,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        addProduct,
        updateProduct,
        deleteProduct,
        compareItems,
        toggleCompare,
        subtotal,
        shipping,
        tax,
        total,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
