import React from 'react';
import Banner from '../components/Banner';
import Features from '../components/Features';
import ProductList from '../components/ProductList';
import BlogSection from '../components/BlogSection';
import Subscription from '../components/Subscription';

// Datos de ejemplo
const sampleProducts = [
  { id: 1, name: "Reloj Rosa", price: 870, category: "relojes" },
  { id: 2, name: "Reloj Pesado", price: 680, category: "relojes" },
  { id: 3, name: "Reloj Manchado", price: 750, category: "relojes" },
  { id: 4, name: "Reloj Negro", price: 650, category: "relojes" }
];

const mobileProducts = [
  { id: 5, name: "iPhone 10", price: 980, category: "moviles" },
  { id: 6, name: "iPhone 11", price: 1100, category: "moviles" },
  { id: 7, name: "iPhone 8", price: 780, category: "moviles" },
  { id: 8, name: "iPhone 13", price: 1500, category: "moviles" }
];

const Home = () => {
  return (
    <>
      <Banner />
      <Features />
      <ProductList products={sampleProducts} title="RELOJES INTELIGENTES" />
      
      {/* Sección de oferta */}
      <section className="oferta">
        <div className="contenedor">
          <h2 className="oferta-titulo">10% DE DESCUENTO</h2>
          <h3 className="oferta-subtitulo">OFERTA DE AÑO NUEVO</h3>
          <a href="/ofertas" className="boton">VER OFERTAS</a>
        </div>
      </section>
      
      <ProductList products={mobileProducts} title="PRODUCTOS MÓVILES" />
      <BlogSection />
      <Subscription />
    </>
  );
};

export default Home;