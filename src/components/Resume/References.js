import React from 'react';
import { Link } from 'react-router-dom';

const References = () => (
  <div className="references">
    <div className="link-to" id="referencias" />
    <div className="title">
      <Link to="/contact">
        <h3>Referencias disponibles a pedido</h3>
      </Link>
    </div>
  </div>
);

export default References;
