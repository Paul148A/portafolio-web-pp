import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

const Index = () => (
  <Main
    description={
      'Sitio web y portafolio personal de Paul Ponce. Desarrollador FrontEnd y Backend, '
      + 'ingeniero en desarrollo de software graduado de la Universidad Iberoamericana del Ecuador.'
    }
  >
    <article className="post" id="index">
      <header>
        <div className="title">
          <h2>
            <Link to="/">Acerca de este sitio</Link>
          </h2>
          <p>
            Una moderna single-page-aplication desarrollada con Javascript moderno y React.Js.
          </p>
        </div>
      </header>
      <p>
        {' '}
        Bienvenido a mi sitio web personal, conoce un poco más{' '}
        <Link to="/about">acerca de mi</Link>, o tambien puedes revisar algunas cosas relevantes como mi{' '}
        <Link to="/resume">resumen</Link>, <Link to="/projects">proyectos</Link>,{' '}
        mira tambien <Link to="/stats">datos adicionales</Link>, o{' '}
        <Link to="/contact">contactame</Link>.
      </p>
    </article>
  </Main>
);

export default Index;
