import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { initialProducts } from "../data/initialProducts";

const StoreContext = createContext(null);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const normalizeName = (name = "") =>
  String(name).trim().replace(/\s+/g, " ").toLocaleLowerCase();
const normalizeImage = (image = "") => {
  try {
    const url = new URL(String(image), window.location.origin);
    return `${url.hostname.toLowerCase()}${url.pathname.toLowerCase()}`;
  } catch {
    return String(image).split(/[?#]/)[0].trim().toLowerCase();
  }
};

const uniqueProducts = (items = []) => {
  const names = new Set();
  const images = new Set();

  return items.filter((item) => {
    const nameKey = normalizeName(item?.name);
    const imageKey = normalizeImage(item?.image);

    if (!nameKey || !imageKey || names.has(nameKey) || images.has(imageKey))
      return false;

    names.add(nameKey);
    images.add(imageKey);
    return true;
  });
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const found = state.find((item) => item.id === action.product.id);
      return found
        ? state.map((item) =>
            item.id === action.product.id
              ? { ...item, qty: item.qty + 1 }
              : item,
          )
        : [...state, { ...action.product, qty: 1 }];
    }
    case "REMOVE":
      return state.filter((item) => item.id !== action.id);
    case "UPDATE_QTY":
      return state.map((item) =>
        item.id === action.id
          ? { ...item, qty: Math.max(1, Number(action.qty) || 1) }
          : item,
      );
    case "CLEAR":
      return [];
    case "RESTORE":
      return Array.isArray(action.items) ? action.items : [];
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    uniqueProducts(read("pcm_products", initialProducts)),
  );
  const [cart, dispatchCart] = useReducer(cartReducer, undefined, () =>
    read("pcm_cart", []),
  );
  const [wishlist, setWishlist] = useState(() => read("pcm_wishlist", []));
  const [compare, setCompare] = useState(() => read("pcm_compare", []));
  const [orders, setOrders] = useState(() => read("pcm_orders", []));
  const [messages, setMessages] = useState(() => read("pcm_messages", []));

  useEffect(() => {
    if (localStorage.getItem("pcm_products_seed_v4")) return;

    setProducts((current) =>
      uniqueProducts([
        ...current,
        ...initialProducts.filter(
          (product) => !current.some((item) => item.id === product.id),
        ),
      ]),
    );

    localStorage.setItem("pcm_products_seed_v4", "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("pcm_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("pcm_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("pcm_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("pcm_compare", JSON.stringify(compare));
  }, [compare]);

  useEffect(() => {
    localStorage.setItem("pcm_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("pcm_messages", JSON.stringify(messages));
  }, [messages]);

  const addToCart = useCallback((product) => {
    dispatchCart({ type: "ADD", product });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatchCart({ type: "REMOVE", id });
  }, []);

  const updateQty = useCallback((id, qty) => {
    dispatchCart({ type: "UPDATE_QTY", id, qty });
  }, []);

  const clearCart = useCallback(() => {
    dispatchCart({ type: "CLEAR" });
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product],
    );
  }, []);

  const toggleCompare = useCallback((product) => {
    setCompare((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : current.length >= 4
          ? current
          : [...current, product],
    );
  }, []);

  const addProduct = useCallback(
    (product) => {
      const nameKey = normalizeName(product.name);
      const imageKey = normalizeImage(product.image);
      const duplicate = products.some(
        (item) =>
          normalizeName(item.name) === nameKey ||
          normalizeImage(item.image) === imageKey,
      );

      if (!nameKey || !imageKey || duplicate) return false;

      setProducts((current) =>
        uniqueProducts([{ ...product, id: Date.now() }, ...current]),
      );
      return true;
    },
    [products],
  );

  const updateProduct = useCallback(
    (product) => {
      const nameKey = normalizeName(product.name);
      const imageKey = normalizeImage(product.image);
      const duplicate = products.some(
        (item) =>
          item.id !== product.id &&
          (normalizeName(item.name) === nameKey ||
            normalizeImage(item.image) === imageKey),
      );

      if (!nameKey || !imageKey || duplicate) return false;

      setProducts((current) =>
        uniqueProducts(
          current.map((item) => (item.id === product.id ? product : item)),
        ),
      );
      return true;
    },
    [products],
  );

  const deleteProduct = useCallback((id) => {
    setProducts((current) => current.filter((item) => item.id !== id));
  }, []);

  const createOrder = useCallback(
    (order) => {
      const newOrder = {
        ...order,
        id: `PCM-${Date.now().toString().slice(-7)}`,
        date: new Date().toISOString(),
        status: "Yangi",
      };
      setOrders((current) => [newOrder, ...current]);
      clearCart();
      return newOrder;
    },
    [clearCart],
  );

  const updateOrder = useCallback((id, status) => {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  }, []);

  const value = useMemo(
    () => ({
      products,
      cart,
      wishlist,
      compare,
      orders,
      messages,
      setMessages,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      toggleCompare,
      addProduct,
      updateProduct,
      deleteProduct,
      createOrder,
      updateOrder,
      setProducts,
    }),
    [
      products,
      cart,
      wishlist,
      compare,
      orders,
      messages,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      toggleCompare,
      addProduct,
      updateProduct,
      deleteProduct,
      createOrder,
      updateOrder,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
