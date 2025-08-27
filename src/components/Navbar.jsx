import { Link } from 'react-router-dom';
import './Navbar.scss';
import likeIcon from '../assets/images/Vector (3).png';
import cardIcon from '../assets/images/Vector (4).svg';
import logo from '../assets/images/QPICK.png';
import PhoneModelSelector from './PhoneModelSelector'; // Import PhoneModelSelector

const Navbar = () => {
  return (
    <>
      <header className="navbar">
        <div className="container">
          <div className="navbar__box">
            <div className="navbar__box-left">
              <Link to="/" className="navbar__link">
                <button className="navbar__button" aria-label="Главная">
                  <img src={logo} alt="Логотип" className="navbar__logo" />
                </button>
              </Link>

              <PhoneModelSelector /> {/* Use PhoneModelSelector here */}
            </div>
            <div className="navbar__box-right">
              <Link to="/favourites" className="navbar__link">
                <button className="navbar__button" aria-label="Избранное">
                  <img src={likeIcon} alt="Избранное" className="navbar__icon1" />
                </button>
              </Link>
              <Link to="/card" className="navbar__link">
                <button className="navbar__button" aria-label="Корзина">
                  <img src={cardIcon} alt="Корзина" className="navbar__icon" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;

