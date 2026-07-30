import "./Servicios.css";
import hero from "../assets/hero.png";

function Servicios() {

  const empresa = "TechSolutions";

  const descripcion =
    "Brindamos soluciones tecnológicas modernas para empresas y emprendedores.";

  return (
    <section className="servicios">

      <div className="texto">

        <h2>{empresa}</h2>

        <p>{descripcion}</p>

        <button>Conoce más</button>

      </div>

      <div className="imagen">

        <img src={hero} alt="Tecnología" />

      </div>

    </section>
  );
}

export default Servicios;