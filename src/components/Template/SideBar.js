import React from 'react';
import { Link } from 'react-router-dom';

import ContactIcons from '../Contact/ContactIcons';

const { PUBLIC_URL } = process.env; // set automatically from package.json:homepage

const SideBar = () => (
  <section id="sidebar">
    <section id="intro">
      <Link to="/" className="logo">
        <img src={`${PUBLIC_URL}/images/me.jpg`} alt="" width="400px" />
      </Link>
      <header>
        <h2>Paul Ponce</h2>
        <p>
          <a href="mailto:paul.ponce.dev@gmail.com">paul.ponce.dev@gmail.com</a>
        </p>
      </header>
    </section>

    <section className="blurb">
      <h2>Un poco acerca de mi</h2>
      <p>
        !Hola! mi nombre es Paul. Soy especialista en desarrollo de aplicaciones web/móviles
        con un título de Ingeniería en Desarrollo de Software y Sistemas de Información de
        la Universidad Iberoamericana del Ecuador <a href="https://unibe.edu.ec">UNIB.E</a>.
      </p>
      <ul className="actions">
        <li>
          {!window.location.pathname.includes('/resume') ? (
            <Link to="/resume" className="button">
              Ver mas
            </Link>
          ) : (
            <Link to="/about" className="button">
              Acerca de mi
            </Link>
          )}
        </li>
      </ul>
    </section>

    <section id="footer">
      <ContactIcons />
      <p className="copyright">
        &copy; Paul Ponce
      </p>
    </section>
  </section>
);

export default SideBar;
