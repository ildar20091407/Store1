import React from 'react';
import styles from './Footer.module.scss';
import { Link } from 'react-router-dom'; // If you use React Router
import  VkIcon  from '../../assets/images/VK.png'; // Assuming you have SVG icons
import InstagramIcon  from '../../assets/images/Instagram.png';
import   Telegramm  from '../../assets/images/Telegram.png';
import  WhatsAppIcon  from '../../assets/images/Whatsapp.png';
import "../../css/main.scss"

const Footer = () => {
  return (
    <div className="container">

    <footer className={styles.footer}>
      <div className={styles.footer__box}>

      <div className={styles.logo}>QPick</div>

      <div className={styles.links}>
        <ul className={styles.list}>
          <li><Link to="/favourites">Избранное</Link></li>
          <li><Link to="/card">Корзина</Link></li>
          <li><Link to="/contacts">Контакты</Link></li>
        </ul>
      </div>

      <div className={styles.service}>
        <ul className={styles.list}>
          <li><Link to="/conditions">Условия сервиса</Link></li>

      <div className={styles.language}>
        <ul>
          <li><a href="#">🌐 Каз</a></li>
          <li><a href="#">Рус</a></li>
          <li><a href="#">Eng</a></li>
        </ul>
      </div>
        </ul>
      </div>

      <div className={styles.social}>
          <a href="#" aria-label="VK"><img src={VkIcon} className={styles.socialIcon} alt="VK icon" /></a>
          <a href="#" aria-label="Instagram"><img src={InstagramIcon} className={styles.socialIcon} alt="Instagram icon" /></a>
          <a href="#" aria-label="Telegram"><img src={Telegramm} className={styles.socialIcon} alt="Telegram icon"/></a>
          <a href="#" aria-label="WhatsApp"><img src={WhatsAppIcon} className={styles.socialIcon} alt="WhatsApp icon"/></a>
      </div>
      </div>
    </footer>
    </div>
  );
};

export default Footer;

