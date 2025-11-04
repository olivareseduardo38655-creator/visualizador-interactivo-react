// src/Grafico.jsx

import React, { useEffect, useState } from 'react'; 
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// El componente recibe las props { data, onMouseMove, onMouseLeave }
const Grafico = ({ data, onMouseMove, onMouseLeave }) => { 
  
  const [chartKey, setChartKey] = useState(0);

  // Asegura que el gráfico se redibuje al cambiar el rango (estabilidad)
  useEffect(() => {
    setChartKey(prevKey => prevKey + 1);
  }, [data.length]); 

  if (!data || data.length === 0) {
    return <p style={{ textAlign: 'center', color: '#a0a0c0', marginTop: '50px' }}>Cargando datos del portafolio...</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart
        key={chartKey} 
        data={data} 
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        
        // AÑADIMOS LOS LISTENERS DE MOUSE PARA LA INTERACCIÓN DINÁMICA
        onMouseMove={onMouseMove} 
        onMouseLeave={onMouseLeave}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#455a7f" opacity={0.5} />
        <XAxis dataKey="name" stroke="#f0f0f0" />
        <YAxis stroke="#f0f0f0" />
        <Tooltip 
          contentStyle={{ backgroundColor: '#333', border: '1px solid #555', color: 'white' }} 
          formatter={(value) => [`$${value.toLocaleString()}`, 'Precio']} 
        />
        <Legend wrapperStyle={{ color: '#f0f0f0', paddingTop: '10px' }}/>
        
        {/* Gráfico de Línea principal: El Precio */}
        <Line 
          type="monotone" 
          dataKey="precio" 
          stroke="#94b8ff"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: '#007bff', stroke: 'white', strokeWidth: 2 }} 
          name="Precio de Cierre"
        />
        
        {/* Gráfico de Línea secundaria: El Volumen */}
        <Line 
          type="monotone" 
          dataKey="volumen" 
          stroke="#28a745" 
          strokeWidth={2}
          dot={false}
          name="Volumen Negociado"
        />
        
      </LineChart>
    </ResponsiveContainer>
  );
}

export default Grafico;
