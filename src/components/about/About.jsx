import "./About.css"
import girl from "../../assets/girl.svg"
const About = () => {
    return (
        <section className="about">
            <div className="about__content">
                <h2 className="about__title">Acerca de mi</h2>
                <p className="about__paragraph">Soy estudiente de desarrollo de software</p>
                <p className="about__paragraph">Mis mayores fuertes siempre fueron la programación  </p>
                <p className="about__paragraph">Me gusta mucho programar en C++, Java, Python y estoy aprendiendo mas sobre React</p>
                <p className="about__paragraph">No soy muy habil en paginas web no es mi fuerte, pero lo podría realizar</p>

                <a href="https://github.com/Jorge444508" className="btn btn__light">Ver mi GitHub</a>
            </div>
            <figure className="about__figure">
                <img src={girl} alt="developer" />
            </figure>
        </section>
    )
}

export default About