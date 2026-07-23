import { createContext, useEffect, useState } from "react";

export const wishlistContext = createContext();

export default function WishlistContextProvider({ children }) {

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  function addToWishlist(product) {

    const exists = wishlist.find(item => item.id === product.id);

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  }

  function removeFromWishlist(id) {
    setWishlist(wishlist.filter(item => item.id !== id));
  }

  function isInWishlist(id) {
    return wishlist.some(item => item.id === id);
  }

  return (
    <wishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist
      }}
    >
      {children}
    </wishlistContext.Provider>
  );
}