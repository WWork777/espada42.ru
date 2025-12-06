"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "../styles/Footer.module.scss";
import ButtonWhatsapp from "./ButtonWhatsapp";
import Modal from "./ModalForm";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  return (
    <div className={styles.footer}>
      <div className={styles.info}>
        <section className={styles.left}>
          <div className={styles.top}>
            <a className={styles.logo} href="/">
              <Image
                src="/espadalogo.svg"
                alt="Эспада"
                width={100} // укажите нужные размеры
                height={50}
                className={styles.logo_svg}
              />
              <span>
                <p className={styles.logo_name}>ЭСПАДА</p>
                <p className={styles.logo_description}>
                  Частная Охранная Организация
                </p>
              </span>
            </a>
          </div>
          <span>© 2025 Все права защищены </span>
        </section>

        <section className={styles.right}>
          <nav className={styles.nav}>
            <a href="/">ГЛАВНАЯ</a>
            <a href="/">О КОМПАНИИ</a>
            <a href="/services">УСЛУГИ</a>
            <a href="/feedback">ОТЗЫВЫ</a>
            <a href="tel:+7 (3842) 65-70-07">ОСТАВИТЬ ЗАЯВКУ</a>
            <a href="/contacts">КОНТАКТЫ</a>
          </nav>

          <div className={styles.contact}>
            <p className={styles.title_contact}>ГЛАВНЫЙ ОФИС</p>
            <p className={styles.text}>
              г. Кемерово, просп. Химиков, 26 (офис 103)
            </p>
            <p className={styles.title_contact}>ТЕЛЕФОН</p>
            <p className={styles.text}>+7 (3842) 65-70-07</p>
            <p className={styles.title_contact}>ПОЧТА</p>
            <a href="espada-op@rambler.ru" className={styles.text}>
              espada-op@rambler.ru
            </a>
            <div className={styles.buttons}>
              <a href="https://wa.me/89059059000?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D0%B8%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%BF%D0%BE%D0%B2%D0%BE%D0%B4%D1%83">
                <ButtonWhatsapp className={styles.button} />
              </a>
            </div>
          </div>
        </section>
      </div>
      <section className={styles.left_mobile}>
        <div className={styles.top}>
          <a className={styles.logo} href="/">
            <Image
              src="/espadalogo.svg"
              alt="Эспада"
              width={100} // укажите нужные размеры
              height={50}
              className={styles.logo_svg}
            />
            <span>
              <p className={styles.logo_name}>ЭСПАДА</p>
              <p className={styles.logo_description}>
                Частная Охранная Организация
              </p>
            </span>
          </a>
        </div>
        <span>© {currentYear} Все права защищены </span>
      </section>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
