import React, { useState, useEffect } from "react";

function Timer() {
  const [tempo, setTempo] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempo((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return <h2>Tempo: {tempo} segundos</h2>;
}

export default Timer;
