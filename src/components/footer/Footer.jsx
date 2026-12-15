import "./Footer.css"
import imagen5 from "../../assets/mail.svg"
import iconos from "../../assets/Container.svg"
const Footer = () => {
    return (
        <footer className="footer">
            <div className="contacto">
                <h1>Contáctame</h1>
                <figure className="iconos">
                    <img src={iconos} />
                </figure>
                <p>Derechos reservados ©JorgeNavarrete</p>
            </div>
            <div>
                <figure className="Imagen">
                    <img src={imagen5} alt="developer" />
                </figure>
            </div>
        </footer>
    )
}

export default Footer