import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaMapMarkedAlt, FaMapMarkerAlt } from 'react-icons/fa'; 


import './footer.css';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-container">

                <div className="footer-section customer-service">
                    <h3>Ayuda y Soporte</h3>
                    <ul>
                        <li><a href="/contacto" aria-label="Contactarse con tienda sol">Contáctanos</a></li>
                        <li><a href="/preguntas-frecuentes" aria-label="Preguntas frecuentes">Preguntas Frecuentes (FAQ)</a></li>
                        <li><a href="/#" aria-label="Guia rapida de uso">Guía rápida de uso</a></li> 
                        {/* por ahi podemos incluir una pantalla con un texto bien simple de los pasos para comprar un producto, si nos llega a quedar tiempo */}
                        <li><a href="/devoluciones" aria-label="Cambios y devoluciones">Cambios y Devoluciones</a></li>
                    </ul>
                </div>
               
                <div className="footer-section contact-social">
                    <h3>Tienda Sol</h3>
                    <p className="contact-info">
                        <FaEnvelope /> <a href="mailto:contacto@tiendasol.com" aria-label="Email para contactarse Tienda Sol">consultas@tiendasol.com</a>
                    </p>
                    <p className="contact-info">
                        <FaMapMarkerAlt/> <a href="https://share.google/8j7Ji9vFSOyfsbTMR" aria-label="Sucursal de Tienda Sol">Av. Medrano 951, CABA</a>
                    </p>

                    <div className="social-icons">
                        <a href="https://facebook.com/somostiendasol" aria-label="Facebook"><FaFacebook /></a>
                        <a href="https://twitter.com/somostiendasol" aria-label="Twitter"><FaTwitter /></a>
                        <a href="https://instagram.com/somostiendasol" aria-label="Instagram"><FaInstagram /></a>
                    </div>
                </div>

            </div>

            <div className="sub-footer">
                <p className="copyright">
                    Tienda Sol, todos los derechos reservados &copy; 2025.
                </p>
                <div className="legal-links">
                    <a href="/terminos">Términos y Condiciones</a>
                   
                    <a href="/privacidad">Política de Privacidad</a>

                    <a href="/productos" id='volver'>Volver al inicio</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;