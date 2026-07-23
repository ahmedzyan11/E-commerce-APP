import React, { useContext, useEffect } from 'react'
import image from '../../assets/images/freshcart-logo.svg'
import { NavLink, useNavigate } from 'react-router-dom'
import { userContext } from '../../context/userContext'
import { cartContext } from '../../context/cartContext'
import { searchContext } from '../../context/SearchContext'

export default function Navbar() {

  let { cartNumber, getProductToCart } = useContext(cartContext)
  let { isLogin, setLogin } = useContext(userContext)
  let { searchTerm, setSearchTerm } = useContext(searchContext)
  let navigate = useNavigate()

  useEffect(() => {
    if (isLogin) {
      getProductToCart()
    }
  }, [isLogin])

  function logOut() {
    localStorage.removeItem('userToken')
    setLogin(null)
    navigate('/login')
  }

  let linkClass = ({ isActive }) =>
    `text-decoration-none px-2 py-1 fw-medium ${isActive ? 'text-success' : 'text-dark'}`

  return (
    <>
      <nav className='bg-dark-subtle px-3 shadow-sm sticky-top'>
        <div className='container-fluid d-flex flex-column flex-lg-row justify-content-between align-items-lg-center py-2'>

        <div className='logo d-flex flex-column flex-lg-row align-items-lg-center gap-lg-4'>
  <NavLink to="/">
    <img src={image} alt="logo_image" width={100} />
  </NavLink>

  <ul className='list-unstyled d-flex flex-column flex-lg-row align-items-lg-center gap-lg-2 pt-3 pt-lg-0 mb-0'>

    <li>
      <NavLink to="" className={linkClass}>
        Products
      </NavLink>
    </li>

    <li>
      <NavLink to="brands" className={linkClass}>
        Brands
      </NavLink>
    </li>

    {isLogin && (
      <li>
        <NavLink
          to="carts"
          className={({ isActive }) =>
            `${linkClass({ isActive })} position-relative`
          }
        >
          Carts

          {cartNumber > 0 && (
            <span
              className="position-absolute top-0 start-100 bg-warning rounded-circle text-dark badge translate-middle"
              style={{ fontSize: "0.65rem" }}
            >
              {cartNumber}
            </span>
          )}
        </NavLink>
      </li>
    )}

    {isLogin && (
      <li>
       
      </li>
    )}

  </ul>
</div>

          {isLogin &&
            <div className='search mx-lg-4 my-3 my-lg-0' style={{ minWidth: '280px' }}>
              <div className='input-group'>
                <span className='input-group-text bg-white border-end-0'>
                  <i className='fa-solid fa-magnifying-glass text-success'></i>
                </span>
                <input
                  type='search'
                  className='form-control border-start-0'
                  placeholder='Search products...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          }

          <div className='social'>
            <ul className='list-unstyled d-flex flex-column flex-lg-row align-items-lg-center gap-lg-2 pt-3 pt-lg-0 mb-0'>
              {!isLogin ?
                <>
                  <li><NavLink to={'register'} className={linkClass}>Register</NavLink></li>
                  <li><NavLink to={'login'} className={linkClass}>Login</NavLink></li>
                  <li className='px-2 d-flex gap-2 fs-5'>
                    <a href='https://facebook.com' target='_blank' rel='noreferrer' className='text-dark'><i className='fab fa-facebook'></i></a>
                    <a href='https://youtube.com' target='_blank' rel='noreferrer' className='text-dark'><i className='fab fa-youtube'></i></a>
                    <a href='https://instagram.com' target='_blank' rel='noreferrer' className='text-dark'><i className='fab fa-instagram'></i></a>
                  </li>
                </>
                :
                <li className='px-2'>
                  <button
                    onClick={logOut}
                    className='btn btn-sm btn-outline-danger'
                    type='button'
                  >
                    LogOut
                  </button>
                </li>
              }
            </ul>
          </div>

        </div>
      </nav>
    </>
  )
}