import PeliculaCard from "./PeliculaCard"

function Peliculas(){

    const listaPeliculas = [
        {
        id:1,
        titulo:"Interstellar",
        genero:"Ciencia ficción",
        sinopsis:"Un grupo de astronautas viaja a través de un agujero de gusano para salvar a la humanidad.",
        portada: "src/assets/interstellar.jpg"
        },
        {
        id:2,
        titulo:"Inception",
        genero:"Acción / Ciencia ficción",
        sinopsis:"Un ladrón roba secretos entrando en los sueños de las personas.",
        portada: "src/assets/inception.jpg"
        },
        {
        id:3,
        titulo:"The Dark Knight",
        genero:"Acción",
        sinopsis:"Batman enfrenta al Joker en Gotham City.",
        portada: "src/assets/darkKnight.jpg"
        }
    ]

    return(

        <section className="py-16 bg-gray-950 text-white">

        <h2 className="text-3xl text-center mb-10">
            Películas recomendadas
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

            {listaPeliculas.map(pelicula => (
            <PeliculaCard
                key={pelicula.id}
                pelicula={pelicula}
            />
            ))}

        </div>

        </section>
    )
}

export default Peliculas