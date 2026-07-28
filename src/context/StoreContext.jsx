import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const { currentUser } = useAuth();

  // ==========================
  // State
  // ==========================
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartActionIds, setCartActionIds] = useState([]);
  const [wishlistActionIds, setWishlistActionIds] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [compareItems, setCompareItems] = useState([]);

  const [loading, setLoading] = useState(false);

  // ==========================
  // Initial Load
  // ==========================
  useEffect(() => {
    void loadProducts();
    void loadCategories();
  }, []);

  useEffect(() => {
    if (currentUser) {
      void loadCart();
      void loadWishlist();

      if (currentUser.role === "admin") {
        void loadUsers();
      }
    } else {
      Promise.resolve().then(() => {
        setCart([]);
        setWishlist([]);
        setCartActionIds([]);
        setWishlistActionIds([]);
      });
    }
  }, [currentUser]);

  // ==========================
  // Products
  // ==========================
  async function loadProducts() {
    try {
      setLoading(true);

      const { data } = await api.get("/products");

      setProducts(data.products || []);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  }

  // ==========================
  // Categories
  // ==========================
  async function loadCategories() {
    try {
      const { data } = await api.get("/categories");

      setCategories(data.categories || []);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }

  // ==========================
  // Users (Admin)
  // ==========================
  async function loadUsers() {
    try {
      const { data } = await api.get("/auth/users");

      setUsers(data.users || []);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  }
  // ==========================
  // Cart
  // ==========================
  async function loadCart() {
    try {
      const { data } = await api.get("/cart");

      setCart(data.cart || []);
    } catch (error) {
      console.error("Error loading cart:", error);
      setCart([]);
    }
  }

  const addToCart = async (productId, quantity = 1) => {
    const product = products.find((item) => item._id === productId);

    if (!product) {
      try {
        await api.post("/cart", {
          product: productId,
          quantity,
        });

        await loadCart();
      } catch (error) {
        console.error("Error adding to cart:", error);
      }
      return;
    }

    const previousCart = cart;

    setCartActionIds((prev) => [...prev, productId]);

    setCart((prev) => {
      const existing = prev.find((item) => item.product?._id === productId);

      if (existing) {
        return prev.map((item) =>
          item.product?._id === productId
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [
        ...prev,
        {
          _id: `temp-cart-${productId}-${Date.now()}`,
          product,
          quantity,
        },
      ];
    });

    try {
      const { data } = await api.post("/cart", {
        product: productId,
        quantity,
      });

      setCart((prev) =>
        prev.map((item) =>
          item.product?._id === productId
            ? {
                ...item,
                _id: data.cartItem?._id || item._id,
                quantity: data.cartItem?.quantity ?? item.quantity,
              }
            : item,
        ),
      );
    } catch (error) {
      setCart(previousCart);
      console.error("Error adding to cart:", error);
    } finally {
      setCartActionIds((prev) => prev.filter((id) => id !== productId));
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const cartItem = cart.find((item) => item._id === cartItemId);
      await api.delete(`/cart/${cartItemId}`);

      setCart((prev) => prev.filter((item) => item._id !== cartItemId));

      setCompareItems((prev) =>
        prev.filter((id) => id !== cartItem?.product?._id),
      );
    } catch (error) {
      console.error("Error removing cart:", error);
    }
  };

  const increaseQty = async (cartItem) => {
    try {
      await api.put(`/cart/${cartItem._id}`, {
        quantity: cartItem.quantity + 1,
      });

      await loadCart();
    } catch (error) {
      console.error(error);
    }
  };

  const decreaseQty = async (cartItem) => {
    try {
      if (cartItem.quantity <= 1) {
        await removeFromCart(cartItem._id);
        return;
      }

      await api.put(`/cart/${cartItem._id}`, {
        quantity: cartItem.quantity - 1,
      });

      await loadCart();
    } catch (error) {
      console.error(error);
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart");

      setCart([]);
      setCompareItems([]);
    } catch (error) {
      console.error(error);
    }
  };

  // ==========================
  // Wishlist
  // ==========================
  async function loadWishlist() {
    try {
      const { data } = await api.get("/wishlist");

      setWishlist(data.wishlist || []);
    } catch (error) {
      console.error(error);
      setWishlist([]);
    }
  }

  const toggleWishlist = async (productId) => {
    const product = products.find((item) => item._id === productId);
    const exists = wishlist.find((item) => item.product?._id === productId);
    const previousWishlist = wishlist;

    setWishlistActionIds((prev) => [...prev, productId]);

    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => item.product?._id !== productId),
      );
    } else if (product) {
      setWishlist((prev) => [
        ...prev,
        {
          _id: `temp-wishlist-${productId}-${Date.now()}`,
          product,
        },
      ]);
    }

    try {
      if (exists) {
        await api.delete(`/wishlist/${exists._id}`);
      } else {
        const { data } = await api.post("/wishlist", {
          product: productId,
        });

        setWishlist((prev) =>
          prev.map((item) =>
            item.product?._id === productId
              ? {
                  ...item,
                  _id: data.wishlist?._id || item._id,
                }
              : item,
          ),
        );
      }
    } catch (error) {
      setWishlist(previousWishlist);
      console.error(error);
    } finally {
      setWishlistActionIds((prev) => prev.filter((id) => id !== productId));
    }
  };

  // ==========================
  // Product CRUD (Admin)
  // ==========================
  const addProduct = async (productData) => {
    try {
      const { data } = await api.post("/products", productData);

      setProducts((prev) => [data.product, ...prev]);

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to add product",
      };
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      const { data } = await api.put(`/products/${id}`, productData);

      setProducts((prev) =>
        prev.map((item) => (item._id === id ? data.product : item)),
      );

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to update product",
      };
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);

      setProducts((prev) => prev.filter((item) => item._id !== id));

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to delete product",
      };
    }
  };

  // ==========================
  // User CRUD (Admin)
  // ==========================
  const updateUserRole = async (id) => {
    try {
      const { data } = await api.put(`/auth/users/${id}/role`);

      setUsers((prev) =>
        prev.map((user) => (user._id === id ? data.user : user)),
      );

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to update role",
      };
    }
  };

  const deleteUser = async (id) => {
    try {
      await api.delete(`/auth/users/${id}`);

      setUsers((prev) => prev.filter((user) => user._id !== id));

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to delete user",
      };
    }
  };
  // ==========================
  // Place Order
  // ==========================
  const placeOrder = async (paymentMethod = "Cash on Delivery") => {
    try {
      const items = cart.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const { data } = await api.post("/orders", {
        items,
        totalAmount: total,
        paymentMethod,
      });

      await clearCart();

      return {
        success: true,
        message: data.message,
        order: data.order,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to place order",
      };
    }
  };

  // ==========================
  // Compare Products
  // ==========================
  const toggleCompare = (productId) => {
    setCompareItems((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }

      if (prev.length >= 2) {
        return [prev[1], productId];
      }

      return [...prev, productId];
    });
  };

  const clearCompareItems = () => {
    setCompareItems([]);
  };

  // ==========================
  // Cart Totals
  // ==========================
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  }, [cart]);

  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 20;

  const tax = subtotal * 0.08;

  const total = subtotal + shipping + tax;

  return (
    <StoreContext.Provider
      value={{
        // State
        products,
        categories,
        users,
        cart,
        wishlist,
        cartActionIds,
        wishlistActionIds,
        loading,

        // Search
        searchTerm,
        setSearchTerm,

        // Load
        loadProducts,
        loadCategories,
        loadCart,
        loadWishlist,
        loadUsers,

        // Cart
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,

        // Wishlist
        toggleWishlist,
        isCartActionPending: (productId) => cartActionIds.includes(productId),
        isWishlistActionPending: (productId) =>
          wishlistActionIds.includes(productId),

        // Products
        addProduct,
        updateProduct,
        deleteProduct,

        // Users
        updateUserRole,
        deleteUser,

        // Orders
        placeOrder,

        // Compare
        compareItems,
        toggleCompare,
        clearCompareItems,

        // Totals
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

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  return useContext(StoreContext);
}
