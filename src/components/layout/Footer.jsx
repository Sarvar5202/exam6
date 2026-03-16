import { Link } from 'react-router-dom'
import LogoIcon from '../../assets/icons/logo.svg'
import FacebookIcon from '../../assets/icons/facebook.svg'
import TwitterIcon from '../../assets/icons/twitter.svg'
import InstagramIcon from '../../assets/icons/instagram.svg'
import LinkedinIcon from '../../assets/icons/linkedin.svg'
import YoutubeIcon from '../../assets/icons/youtube.svg'
import PaymentsImg from '../../assets/icons/payments.png'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={LogoIcon} alt="GreenShop" width={28} height={28} />
              <span className="font-extrabold text-gray-800 uppercase tracking-wide">GreenShop</span>
            </div>
            <p className="text-sm text-gray-500 mb-1">70-80 Upper St Norwich NR2, UK</p>
            <p className="text-sm text-gray-500 mb-1">info@greenshop.com</p>
            <p className="text-sm text-gray-500">+88 (097) 171 48</p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <img src={FacebookIcon} alt="facebook" width={13} height={13} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <img src={TwitterIcon} alt="twitter" width={13} height={13} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <img src={InstagramIcon} alt="instagram" width={13} height={13} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <img src={LinkedinIcon} alt="linkedin" width={13} height={13} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <img src={YoutubeIcon} alt="youtube" width={13} height={13} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 text-sm">My Account</h4>
            <ul className="space-y-2">
              {['My Account','Our Story','Careers','Contact Us','Specials'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-gray-500 hover:text-primary transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 text-sm">Help & Guide</h4>
            <ul className="space-y-2">
              {['Help Center','How to Buy','Shipping & Delivery','Return Policy','How to Return'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-gray-500 hover:text-primary transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 text-sm">Categories</h4>
            <ul className="space-y-2">
              {['House Plants','Potter Plants','Seeds','Small Plants','Accessories'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-gray-500 hover:text-primary transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">© 2025 GreenShop. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-semibold">We accept:</span>
            <img src={PaymentsImg} alt="PayPal Mastercard Visa" height={20} className="h-5 object-contain" />
          </div>
        </div>
      </div>
    </footer>
  )
}
