import React, { useState, useEffect, useMemo } from "react";

const Title = () => {
  const values = useMemo(() => ["0%", "-25%", "-50%", "-75%"], []);

  const [index, setIndex] = useState(0);
  const [translateValue, setTranslateValue] = useState(values[0]);


  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % values.length);
    }, 1500);

    return () => clearInterval(intervalId);
  }, [values]);

  useEffect(() => {
    setTranslateValue(values[index]);
  }, [index, values]);

  return (
    <div className="w-full max-w-[1004px] z-30 font-inter">
      <h1 className="text-3xl md:text-4xl lg:text-[56px] font-medium leading-tight text-black m-0">
        <span className="inline">
          La Voie Directe vers Votre Prochain Emploi -{" "}
        </span>
        <span className="inline-flex flex-col h-[1.2em] overflow-hidden align-bottom relative top-[0.15em]">
          <span
            className="flex flex-col transition-transform duration-500 ease-in-out"
            style={{ transform: `translateY(${translateValue})` }}
          >
            <span className="h-[1.2em] flex items-center font-extrabold text-[#f79b2d]">
              Explorez
            </span>
            <span className="h-[1.2em] flex items-center font-extrabold text-[#257693]">
              Trouvez
            </span>
            <span className="h-[1.2em] flex items-center font-extrabold text-[#e1cc13]">
              Connectez-vous
            </span>
            <span className="h-[1.2em] flex items-center font-extrabold text-[#a85c2f] whitespace-nowrap">
              Trouvez votre Succès !
            </span>
          </span>
        </span>
      </h1>
    </div>
  );
};

export default Title;