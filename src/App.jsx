// src/App.jsx

import React, { useState } from 'react'
import './App.css'
import Grafico from './Grafico.jsx'
import IndicadorCard from './IndicadorCard.jsx' 

// --- DATOS SIMULADOS POR RANGO DE TIEMPO ---
const datos1Mes = [
  { name: 'S1', precio: 2200, volumen: 1500 },
  { name: 'S2', precio: 2450, volumen: 1700 },
  { name: 'S3', precio: 2600, volumen: 1850 },
  { name: 'S4', precio: 2780, volumen: 1900 },
];
const datos3Meses = [
  { name: 'M1', precio: 1500, volumen: 3000 },
  { name: 'M2', precio: 2100, volumen: 2500 },
  ...datos1Mes, 
];
const datos6Meses = [
  { name: 'Q1', precio: 1000, volumen: 4500 },
  { name: 'Q2', precio: 1200, volumen: 4000 },
  { name: 'Q3', precio: 1800, volumen: 3500 },
  ...datos3Meses,
];

const dataMap = {
    '1M': datos1Mes,
    '3M': datos3Meses,
    '6M': datos6Meses,
};

// DATOS CLAVE DEL ACTIVO PARA DAR CONTEXTO
const ACTIVO_SIMBOLO = 'GOOGL';
const ACTIVO_NOMBRE = 'Alphabet Inc. (Google)';
const ULTIMO_PRECIO_DIA_ANTERIOR = 2700; 
const VOLUMEN_INICIAL = datos1Mes[datos1Mes.length - 1].volumen;

function App() {
  const [datosFinancieros, setDatosFinancieros] = useState(datos1Mes);
  const [tiempoActivo, setTiempoActivo] = useState('1M');
  
  // ESTADO PARA EL INDICADOR DINÁMICO (SE ACTUALIZA CON EL MOUSE HOVER)
  const [indicadorActual, setIndicadorActual] = useState({ 
      precio: datos1Mes[datos1Mes.length - 1].precio,
      volumen: VOLUMEN_INICIAL,
  });

  // FUNCIÓN PARA ACTUALIZAR LOS INDICADORES CON DATOS DEL GRÁFICO (INTERACCIÓN PROFUNDA)
  const handleActualizarIndicadores = (data) => {
    if (data && data.activePayload && data.activePayload.length) {
        const payload = data.activePayload[0].payload;
        setIndicadorActual({
            precio: payload.precio,
            volumen: payload.volumen,
        });
    } else {
        // Regresa al último punto de la data si el mouse sale del gráfico
        setIndicadorActual({
            precio: datosFinancieros[datosFinancieros.length - 1].precio,
            volumen: datosFinancieros[datosFinancieros.length - 1].volumen,
        });
    }
  };

  const cambiarRango = (rango) => {
    const nuevosDatos = dataMap[rango];
    setDatosFinancieros(nuevosDatos);
    setTiempoActivo(rango);
    // Reiniciar los indicadores al cambiar el rango
    setIndicadorActual({ 
      precio: nuevosDatos[nuevosDatos.length - 1].precio,
      volumen: nuevosDatos[nuevosDatos.length - 1].volumen,
    });
  };
  
  // Lógica de Indicadores (Ahora usa indicadorActual)
  const precioActual = indicadorActual.precio; 
  const volumenActual = indicadorActual.volumen;
  
  const cambioDiarioAbsoluto = precioActual - ULTIMO_PRECIO_DIA_ANTERIOR;
  const cambioDiarioPorcentaje = (cambioDiarioAbsoluto / ULTIMO_PRECIO_DIA_ANTERIOR) * 100;

  return (
    <div className="app-container">
      {/* TÍTULO CLARO DEL ACTIVO */}
      <h1>📈 Visualizador: {ACTIVO_SIMBOLO} - {ACTIVO_NOMBRE}</h1>
      
      {/* CONTENEDOR DE INDICADORES (TARJETAS DINÁMICAS) */}
      <div className="indicadores-container">
        <IndicadorCard 
            titulo="Precio Visualizado" 
            valor={precioActual} 
            cambio={cambioDiarioPorcentaje} 
        />
        <IndicadorCard 
            titulo="Cambio Desde Ayer" 
            valor={cambioDiarioAbsoluto} 
            cambio={cambioDiarioPorcentaje} 
        />
         <IndicadorCard 
            titulo="Volumen Visualizado" 
            valor={volumenActual} 
            cambio={5.55} 
        />
      </div>
      
      {/* BOTONES DE RANGO */}
      <div className="controles-rango">
        {['1M', '3M', '6M'].map((rango) => (
          <button
            key={rango}
            onClick={() => cambiarRango(rango)}
            className={tiempoActivo === rango ? 'btn-rango activo' : 'btn-rango'}
          >
            {rango}
          </button>
        ))}
      </div>
      
      {/* GRÁFICO (con listeners de mouse para interacción) */}
      <Grafico 
        data={datosFinancieros} 
        onMouseMove={handleActualizarIndicadores} 
        onMouseLeave={handleActualizarIndicadores}
      /> 
      
      {/* STORYTELLING DE DATOS / EXPLICACIÓN DEL PROYECTO (Punto 2) */}
      <div className="storytelling-section">
          <h2>Análisis del Rendimiento y Contexto del Proyecto</h2>
          <p>
            Esta visualización interactiva se centra en el rendimiento simulado de **{ACTIVO_NOMBRE} ({ACTIVO_SIMBOLO})**. 
            Las cifras expuestas (Precio y Volumen) demuestran la **capacidad de la aplicación para manejar datos dinámicos** utilizando el **Estado de React (useState)** para la inyección de datos y el **Hook useEffect** para asegurar la estabilidad 
            del gráfico al cambiar de rango de tiempo (1M, 3M, 6M).
          </p>
          <p>
            **El valor:** La interactividad avanzada, donde los indicadores clave (**Precio Visualizado** y **Volumen Visualizado**) 
            se actualizan en tiempo real al pasar el cursor sobre el gráfico, es una característica de UX de primer nivel que 
            convierte el análisis estático en una herramienta de exploración. Esto valida el dominio de **librerías avanzadas** (Recharts) 
            y el **Responsive Design** para adaptarse perfectamente a cualquier dispositivo.
          </p>
      </div>
      
    </div>
  )
}

export default App
