import React from 'react';

const BlogSection = () => {
  const blogPosts = [
    {
      date: "22 FEB 2023 - GADGETS",
      title: "CONSIGUE ALGUNOS GADGETS GENIALES EN 2023",
      category: "GADGETS"
    },
    {
      date: "25 FEB 2023 - TECNOLOGÍA",
      title: "HACKS TECNOLÓGICOS QUE NO CONOCÍAS",
      category: "TECNOLOGÍA"
    },
    {
      date: "22 FEB 2023 - CÁMARAS",
      title: "TOP 10 CÁMARAS PEQUEÑAS EN EL MUNDO",
      category: "CÁMARAS"
    }
  ];

  return (
    <section className="contenedor">
      <h2 className="seccion-titulo">PUBLICACIONES RECIENTES</h2>
      <div className="entradas-blog">
        {blogPosts.map((post, index) => (
          <div key={index} className="entrada-blog">
            <div className="entrada-blog-imagen">Imagen del Blog</div>
            <div className="entrada-blog-info">
              <p className="entrada-blog-fecha">{post.date}</p>
              <h3 className="entrada-blog-titulo">{post.title}</h3>
              <a href="#" className="entrada-blog-enlace">LEER BLOG</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;