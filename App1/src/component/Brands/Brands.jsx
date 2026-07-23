import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [isLoading, setLoading] = useState(true);

  async function getBrands() {
    try {
      const response = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
      );

      setBrands(response.data.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load brands");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBrands();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="container py-5">
      <h2 className="text-center text-info mb-5">All Brands</h2>

      <div className="row g-4">
        {brands.map((brand) => (
          <div key={brand._id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-3">

              <img
                src={brand.image}
                alt={brand.name}
                className="img-fluid mx-auto"
                style={{
                  height: "180px",
                  objectFit: "contain"
                }}
              />

              <h5 className="mt-3">{brand.name}</h5>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}