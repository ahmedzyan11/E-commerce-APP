import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';


export default function Checkout() {

  let { cartId } = useParams();

  let [isLoading, setLoading] = useState(false);

  function handleCheckout(formData) {

    setLoading(true);

    axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      { shippingAddress: formData },
      {
        headers: { token: localStorage.getItem('userToken') },
        params: { url: 'http://localhost:5173' }
      }
    )
      .then((response) => {
        console.log(response);
        location.href = response.data.session.url;
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  let validationSchema = Yup.object({
    details: Yup.string()
      .min(5, 'Details must be at least 5 characters')
      .required('Details is required'),
    city: Yup.string()
      .required('City is required'),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, 'Enter a valid Egyptian phone number')
      .required('Phone is required')
  });

  let formik = useFormik({
    initialValues: {
      details: '',
      phone: '',
      city: ''
    },
    validationSchema,
    onSubmit: handleCheckout
  });


  return (
    <>
      <section className="bg-light py-3 py-md-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
              <div className="card border border-light-subtle rounded-3 shadow-sm">
                <div className="card-body p-3 p-md-4 p-xl-5">

                  <h1 className="fs-2 text-center text-success mb-4">Pay Now</h1>

                  <form onSubmit={formik.handleSubmit} action="#!">
                    <div className="row gy-2 overflow-hidden">

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            type="text"
                            className={`form-control ${formik.touched.details && formik.errors.details ? 'is-invalid' : ''}`}
                            name="details"
                            value={formik.values.details}
                            id="details"
                            placeholder="details"
                          />
                          <label htmlFor="details" className="form-label"> details </label>
                          {formik.errors.details && formik.touched.details && (
                            <div className="invalid-feedback">
                              {formik.errors.details}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            type="tel"
                            className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`}
                            name="phone"
                            value={formik.values.phone}
                            id="phone"
                            placeholder="phone"
                          />
                          <label htmlFor="phone" className="form-label"> phone </label>
                          {formik.errors.phone && formik.touched.phone && (
                            <div className="invalid-feedback">
                              {formik.errors.phone}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            type="text"
                            className={`form-control ${formik.touched.city && formik.errors.city ? 'is-invalid' : ''}`}
                            name="city"
                            value={formik.values.city}
                            id="city"
                            placeholder="city"
                          />
                          <label htmlFor="city" className="form-label"> city </label>
                          {formik.errors.city && formik.touched.city && (
                            <div className="invalid-feedback">
                              {formik.errors.city}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="d-grid my-3">
                          <button
                            className="btn btn-success btn-lg"
                            type="submit"
                            disabled={!(formik.isValid && formik.dirty) || isLoading}
                          >
                            {isLoading ? <i className="fa fa-spinner text-white fa-spin"></i> : 'Pay Now'}
                          </button>
                        </div>
                      </div>

                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>

  );
}