import React, { useState, useEffect, useContext, useMemo } from 'react'
import axios from 'axios'
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';
import { cartContext } from '../../context/cartContext';
import toast from "react-hot-toast"
import CategorySlider from "../CategorySlider/CategorySlider"
import { searchContext } from "../../context/SearchContext";
import { wishlistContext } from "../../context/WishlistContext";
import { useNavigate } from "react-router-dom";
export default function Products() {

  let { addProductToCart } = useContext(cartContext);
  const { searchTerm } = useContext(searchContext);
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useContext(wishlistContext);

  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const navigate = useNavigate();

  async function addProductItem(id) {

    const token = localStorage.getItem("userToken");
  
    if (!token) {
      toast("Please login first.");
      navigate("/login");
      return;
    }
  
    const response = await addProductToCart(id);
  
    if (response.data.status === "success") {
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  }
  function toggleWishlist(product) {

    const token = localStorage.getItem("userToken");
  
    if (!token) {
      toast("Please login first.");
      navigate("/login");
      return;
    }
  
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast("Removed from wishlist 💔");
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist ❤️");
    }
  
  }

  function getProducts() {
    axios.get('https://ecommerce.routemisr.com/api/v1/products')
      .then((response) => {
        console.log(response.data.data)
        setProducts(response.data.data)
        setLoading(false)

        if (response.data.status == 'success') {
          toast.success(response.data.message)
        }
        else {
          toast.error(response.data.message)
        }
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }

  useEffect(() => {
    getProducts();
  }, [])

  const categories = useMemo(() => [
    "All",
    ...new Set(products.map(product => product.category.name))
  ], [products]);

  const brands = useMemo(() => [
    "All",
    ...new Set(products.map(product => product.brand.name))
  ], [products]);

  const filteredProducts = useMemo(() => {
    const keyword = (searchTerm || "").toLowerCase();

    let result = products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(keyword) ||
        product.category.name.toLowerCase().includes(keyword) ||
        product.brand.name.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === "All" || product.category.name === selectedCategory;

      const matchesBrand =
        selectedBrand === "All" || product.brand.name === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });

    if (sortBy === "priceLowToHigh") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHighToLow") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.ratingsAverage - a.ratingsAverage);
    }

    return result;
  }, [products, searchTerm, selectedCategory, selectedBrand, sortBy]);

  function clearFilters() {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSortBy("default");
  }

  return (
    <div className='home'>
      <div className='container'>
        <h2 className="text-secondary py-4">Shop Popular Category</h2>
        <CategorySlider />
        <h2 className="text-secondary py-4">All Products</h2>

        {!isLoading &&
          <div className="row g-3 my-2 align-items-center">

            <div className="col-md-4">
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Sort By</option>
                <option value="priceLowToHigh">Price: Low to High</option>
                <option value="priceHighToLow">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            <div className="col-md-1">
              <button
                className="btn btn-outline-danger w-100"
                onClick={clearFilters}
                title="Clear Filters"
              >
                <i className="fa-solid fa-filter-circle-xmark"></i>
              </button>
            </div>

          </div>
        }

        {!isLoading ?
          <div className='row g-4'>
            {filteredProducts.length > 0 ? filteredProducts.map((productInfo) => {
              return (

                <div className='col-lg-3' key={productInfo.id}>
                  <div className='card p-3 h-100 rounded-4 styleProduct position-relative'>

                    <button
                      className="btn position-absolute top-0 end-0 m-2 z-1"
                      onClick={() => toggleWishlist(productInfo)}
                    >
                      <i
                        className={`fa-${isInWishlist(productInfo.id) ? "solid" : "regular"
                          } fa-heart fs-4 text-danger`}
                      ></i>
                    </button>

                    <Link to={`/productDetails/${productInfo.id}`}>
                      <img src={productInfo.imageCover} alt={productInfo.title} className='w-100' />
                      <span className='text-info d-block'> {productInfo.category.name} </span>
                      <span className='d-block'> {productInfo.title.split(' ').slice(0, 3).join(' ')} </span>

                      <div className='d-flex justify-content-between my-2'>
                        <span> {productInfo.price} EGP </span>
                        <span> <i className="fas fa-star text-warning"></i> {productInfo.ratingsAverage} </span>
                      </div>
                    </Link>

                    <button onClick={() => { addProductItem(productInfo.id) }} className='btn bg-info text-white p-2 m-2 w-100'>Add To Cart</button>

                  </div>

                </div>

              )
            })
              :
              <p className='text-center text-muted py-5'>No products match your search.</p>
            }
          </div>

          :

          <Loader className='vh-100' />
        }

      </div>
    </div>
  )

}