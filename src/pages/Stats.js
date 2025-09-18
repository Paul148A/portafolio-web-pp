import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

import Personal from '../components/Stats/Personal';
import Site from '../components/Stats/Site';

const Stats = () => (
  <Main
    title="Stats"
    description="Algunas estadísticas sobre mi y de este sitio web."
  >
    <article className="post" id="stats">
      <header>
        <div className="title">
          <h2>
            <Link to="/stats">Estadísticas</Link>
          </h2>
        </div>
      </header>
      <Personal />
    </article>
  </Main>
);

export default Stats;
