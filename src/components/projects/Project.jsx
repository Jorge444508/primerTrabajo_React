import "./Project.css"
import imagen1 from "../../assets/web4.png"
import imagen2 from "../../assets/web5.png"
import imagen3 from "../../assets/web6.png"

function Project() {
    return (
        <section className="project">
            <h2>PROYECTOS</h2>
            <div className="cards__projects">
                <div className="card__pro">
                    <figure className="project__img">
                        <img src={imagen1} alt="developer" />
                    </figure>
                    <h3>Electrostation</h3>
                    <p>Proyecto para mirar los puestos de carga en Quito</p>
                    <div className="botones__normales">
                        <button className="boton1">Repositorio</button>
                        <button className="boton1">Demo</button>
                    </div>
                </div>

                <div className="card__pro">
                    <figure className="project__img">
                        <img src={imagen2} alt="developer" />
                    </figure>
                    <h3>Electrostation</h3>
                    <p>Mis abilidades y virtudes mas destacadas</p>
                    <div className="botones__normales">
                        <button className="boton1">Repositorio</button>
                        <button className="boton1">Demo</button>
                    </div>
                </div>

                <div className="card__pro">
                    <figure className="project__img">
                        <img src={imagen3} alt="developer" />
                    </figure>
                    <h3>Electrostation</h3>
                    <p>Mis abilidades y virtudes mas destacadas</p>
                    <div className="botones__normales">
                        <button className="boton1">Repositorio</button>
                        <button className="boton1">Demo</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Project