// SeccionA.js
import React from 'react';
import './EstiloSecciones.css';
import { motion } from 'framer-motion';
import { useEffect } from "react";

// Datos de productos separados arriba
const productos = [
  {
    titulo: 'Mundo de Postres - Cupcake Decorado - $60 MXN',
    descripcion: 'Delicioso cupcake de vainilla con betún de fresa y decoración especial. Perfecto para celebraciones o para consentirte en cualquier momento.',
    imagen: '/seccionA/1.png',
    mensajeWhatsapp: 'Hola, me interesa el *Cupcake Decorado*. ¿Podrías darme más información?'
  },
  {
    titulo: 'Gelatina de Leche y Fresa - $70 MXN',
    descripcion: 'Postre fresco y cremoso con una base de leche y una capa de gelatina de fresa natural. Ideal para ocasiones especiales o como postre después de la comida.',
    imagen: '/seccionA/2.png',
    mensajeWhatsapp: 'Hola, me interesa la *Gelatina de Leche y Fresa*. ¿Podrías darme más información?'
  },
  {
    titulo: 'Pay de Queso con Jalea de Fresa - $50 MXN',
    descripcion: 'Rebanada de Pay cremoso de queso con una cubierta de jalea de fresa, combinación perfecta de dulzura y acidez. Presentación individual ideal para un antojo.',
    imagen: '/seccionA/3.png',
    mensajeWhatsapp: 'Hola, me interesa el *Pay de Queso con Jalea de Fresa*. ¿Podrías darme más información?'
  },
  {
    titulo: 'Pastel de Chocolate - $70 MXN',
    descripcion: 'Rebanada de pastel de chocolate húmedo y esponjoso, cubierta con betún de chocolate y decoraciones. El postre favorito para los amantes del cacao.',
    imagen: '/seccionA/4.png',
    mensajeWhatsapp: 'Hola, me interesa el *Pastel de Chocolate*. ¿Podrías darme más información?'
  },
  {
    titulo: 'Flan Napolitano (Mediano) - $350 MXN',
    descripcion: 'Flan napolitano cremoso con un toque de vainilla y caramelo suave. Presentación mediana con 8 porciones, perfecto para compartir en familia.',
    imagen: '/seccionA/5.png',
    mensajeWhatsapp: 'Hola, me interesa el *Flan Napolitano (Mediano)*. ¿Podrías darme más información?'
  }
];


const SeccionA = () => {
	


return (
<div className="seccion fondo-repetido">
    <header className="header">
      <motion.img
        src="/logo.png"
        alt="Logo"
        className="logo-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      />
      <motion.h1
        className="titulo-convencional"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        Postres y Antojitos
      </motion.h1>
    </header>

    <div className="productos">
      {productos.map((producto, index) => (
        <motion.div
          className="producto"
          key={index}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.3, type: 'spring' }}
        >
          <div className="imagen">
            <img src={producto.imagen} alt={producto.titulo} />
          </div>

          {/* BOTÓN MOVIDO DENTRO DE CARACTERÍSTICAS */}
          <div className="caracteristicas">
            <h2>{producto.titulo}</h2>
            <p>{producto.descripcion}</p>
            <div className="boton">
              <a
                href={`https://wa.me/524772547348?text=${encodeURIComponent(producto.mensajeWhatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir Informes
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

};

export default SeccionA;
