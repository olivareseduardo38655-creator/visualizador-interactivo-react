// src/IndicadorCard.jsx

import React from 'react';

// Recibe título, valor y el porcentaje de cambio (change)
const IndicadorCard = ({ titulo, valor, cambio }) => {
    
    // Determina el color (verde si positivo, rojo si negativo)
    const colorCambio = cambio >= 0 ? 'var(--color-positivo)' : 'var(--color-negativo)';

    return (
        <div className="indicador-card">
            <h3 className="titulo">{titulo}</h3>
            
            <p className="valor-principal">${valor.toLocaleString()}</p>
            
            {/* Aplica el color condicionalmente */}
            <p className="cambio-porcentaje" style={{ color: colorCambio }}>
                {cambio >= 0 ? '+' : ''}{cambio.toFixed(2)}%
            </p>
        </div>
    );
}

export default IndicadorCard;
