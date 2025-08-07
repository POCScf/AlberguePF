import React from 'react';
import './Header.css';
import error from '../../assets/error.png';

const Pagina_404 = (props) => {
    return (
        <div>
            <h1>Página no encontrada 404 !!!</h1>
            <h2>La URL a la que ingresaste es incorrecta.</h2>

            <div className="header_logo">
                <img src={error} alt="pagina 404" />
            </div>
        </div>
    );
}

export default Pagina_404;