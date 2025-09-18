import React, { useState, useEffect } from 'react';

const Age = () => {
  const [age, setAge] = useState();

  const tick = () => {
    const divisor = 1000 * 60 * 60 * 24 * 365.2421897; // ms in an average year
    const birthTime = new Date('2002-11-14T09:24:00');
    setAge(((Date.now() - birthTime) / divisor).toFixed(11));
  };

  useEffect(() => {
    const timer = setInterval(() => tick(), 25);
    return () => {
      clearInterval(timer);
    };
  }, []);
  return <>{age}</>;
};

const data = [
  {
    key: 'age',
    label: 'Edad',
    value: <Age />,
  },
  {
    key: 'location',
    label: 'Lugar de residencia',
    value: 'Quito, Ecuador',
  },
  {
    key: 'availability',
    label: 'Disponibilidad para trabajar',
    value: 'Inmediata',
  },
  {
    key: 'modality',
    label: 'Modalidad de trabajo',
    value: 'Presencial, Remoto o Híbrido',
  },
  {
    key: 'travel-availability',
    label: 'Disponibilidad para viajar por trabajo',
    value: 'Disponible',
  },
  {
    key: 'height',
    label: 'Altura',
    value: '1.74 cm',
  },
  {
    key: 'disability',
    label: 'Discapacidad',
    value: 'Ninguna',
  },
  {
    key: 'criminal-record',
    label: 'Antecedentes penales',
    value: 'Ninguno',
  },
  {
    key: 'debts',
    label: 'Deudas',
    value: 'Ninguna',
  },
];

export default data;
