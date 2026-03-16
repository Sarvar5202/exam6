import { Link, useLocation } from 'react-router-dom'
import HomeIcon from '../../assets/icons/home.svg'
import HeartIcon from '../../assets/icons/heart.svg'
import CartBtnIcon from '../../assets/icons/cart-btn.svg'
import CartHeaderIcon from '../../assets/icons/cart-header.svg'
import UserIcon from '../../assets/icons/user.svg'

export default function MobileNav() {
  const { pathname } = useLocation()
  const isActive = (path) => pathname === path

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
      <div className="flex items-end justify-around h-16 px-2">

        <Link to="/" className="flex flex-col items-center justify-center pb-3 pt-2 flex-1">
          <img
            src={HomeIcon}
            alt="home"
            width={22}
            height={22}
            style={{
              filter: isActive('/')
                ? 'invert(42%) sepia(93%) saturate(400%) hue-rotate(90deg)'
                : 'invert(65%)'
            }}
          />
        </Link>

        <Link to="/wishlist" className="flex flex-col items-center justify-center pb-3 pt-2 flex-1">
          <img src={HeartIcon} alt="wishlist" width={22} height={22} style={{ filter: 'invert(65%)' }} />
        </Link>

        <div className="flex flex-col items-center justify-end flex-1 pb-1">
          <Link
            to="/cart"
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg -mt-5"
            style={{ background: 'linear-gradient(180deg, #6DBE8B 0%, #46A358 100%)' }}
          >
            <img src={CartBtnIcon} alt="cart" width={27} height={24} />
          </Link>
        </div>

        <Link to="/cart" className="flex flex-col items-center justify-center pb-3 pt-2 flex-1">
          <img src={CartHeaderIcon} alt="cart" width={22} height={22} style={{ filter: 'invert(65%)' }} />
        </Link>

        <Link to="/account" className="flex flex-col items-center justify-center pb-3 pt-2 flex-1">
          <img
            src={UserIcon}
            alt="account"
            width={22}
            height={22}
            style={{
              filter: isActive('/account')
                ? 'invert(42%) sepia(93%) saturate(400%) hue-rotate(90deg)'
                : 'invert(65%)'
            }}
          />
        </Link>

      </div>
    </nav>
  )
}
