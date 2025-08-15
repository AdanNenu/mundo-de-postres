// SeccionA.js
import React from 'react';
import './EstiloSecciones.css';
import { motion } from 'framer-motion';
import { useEffect } from "react";

// Datos de productos separados arriba
const productos = [
  {
    titulo: 'Ossion Hair Spray Extra Strong - $120 MXN',
    descripcion: 'Spray capilar profesional de máxima fijación. Envase negro de 400ml con logotipo de calavera barbada. Ideal para peluquería masculina, ofrece agarre extra fuerte manteniendo el peinado intacto durante todo el día.',
    imagen: '/seccionA/1.png',
    mensajeWhatsapp: 'Hola, me interesa el modelo *Ossion Hair Spray Extra Strong.*\n¿Podrías darme más información?'
  },
  {
    titulo: 'Avalken Gloss Pomade - $150 MXN',
    descripcion: 'Pomada capilar con efecto brillo para acabado suave. Envase circular negro con detalles azules. Proporciona textura y definición al cabello, permitiendo moldear diferentes estilos con facilidad. Volumen de 100ml.',
    imagen: '/seccionA/2.png',
    mensajeWhatsapp: 'Hola, me interesa el modelo *Avalken Gloss Pomade.*\n¿Podrías darme más información?'
  },
  {
    titulo: 'Regrow Beard Balm Minoxidil 5% - $250 MXN',
    descripcion: 'Bálsamo para crecimiento de barba con Minoxidil 5%. Empaque naranja y negro de 60ml. Estimula y fortalece el crecimiento facial, mejorando densidad y apariencia para hombres con crecimiento escaso.',
    imagen: '/seccionA/3.png',
    mensajeWhatsapp: 'Hola, me interesa el modelo *Regrow Beard Balm Minoxidil 5%.*\n¿Podrías darme más información?'
  },
  {
    titulo: 'Ossion Hair Styling Wax Extra Hold - $180 MXN',
    descripcion: 'Cera profesional para styling con máxima fijación. Envase negro con detalles dorados. Agarre extra fuerte para mantener peinados intactos. Volumen de 150ml, diseño masculino con calavera barbada.',
    imagen: '/seccionA/4.png',
    mensajeWhatsapp: 'Hola, me interesa el modelo *Hair Styling Wax Extra Hold.*\n¿Podrías darme más información?'
  },
  {
    titulo: 'Regrow Minoxidil Loción Capilar 5% - $300 MXN',
    descripcion: 'Loción capilar para estimular crecimiento con Minoxidil 5%. Envase spray de 60ml. Combate la calvicie y promueve crecimiento capilar. Diseño técnico en empaque naranja y gris para hombres.',
    imagen: '/seccionA/5.png',
    mensajeWhatsapp: 'Hola, me interesa el modelo *Regrow Minoxidil Loción Capilar 5%.*\n¿Podrías darme más información?'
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
        Productos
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
