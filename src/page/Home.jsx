function Home() {
  return (
    <div className="container animate">

      <h1 className="fade-down">📚 Blog Educativo</h1>

      <p className="fade-up">
        Bienvenido a este espacio educativo donde descubrirás cómo aprenden las
        personas, cómo se desarrolla el conocimiento y cuáles son las estrategias
        que permiten construir una educación más inclusiva y significativa.
      </p>

      <img
        className="zoom"
        src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
        alt="Estudiantes aprendiendo en un ambiente educativo"
      />


      <h2 className="fade-up">🌟 Nuestro propósito</h2>

      <p className="fade-up">
        Este blog tiene como finalidad presentar información sobre tres áreas
        fundamentales de la educación actual:
      </p>


      <div className="cards">

        <div className="card card-1">
          <h3>🧠 Teorías del Desarrollo y Aprendizaje</h3>

          <p>
            Conoce las principales teorías que explican cómo las personas
            adquieren conocimientos, habilidades y experiencias durante las
            diferentes etapas de su vida.
          </p>
        </div>


        <div className="card card-2">
          <h3>♿ Educación Especial</h3>

          <p>
            Aprende sobre la importancia de la inclusión educativa, las
            adaptaciones y los apoyos necesarios para atender la diversidad.
          </p>
        </div>


        <div className="card card-3">
          <h3>🧠 Neuroeducación</h3>

          <p>
            Descubre cómo funciona el cerebro durante el aprendizaje y cómo la
            ciencia puede ayudar a mejorar la enseñanza.
          </p>
        </div>

      </div>


      <h2 className="fade-up">🎓 La importancia de educar</h2>

      <p className="fade-up">
        La educación permite desarrollar capacidades cognitivas, emocionales y
        sociales. Comprender cómo aprende cada estudiante ayuda a crear espacios
        donde todos puedan participar y alcanzar su máximo potencial.
      </p>


      <h2 className="fade-up">💡 Frase educativa</h2>

      <p className="fade-up">
        "Educar es brindar herramientas para que cada persona pueda descubrir
        sus capacidades y transformar su realidad."
      </p>
      <section className="autor fade-up">

        <h2>👤 Sobre el autor</h2>

        <p>
          Este blog fue creado por <strong>Samuel Gomez</strong> con el propósito
          de compartir información educativa sobre el desarrollo y aprendizaje,
          la inclusión educativa y la neuroeducación.
        </p>

        <p>
          Su objetivo es promover el conocimiento de estrategias educativas que
          ayuden a comprender las diferentes formas de aprender y la importancia
          de una educación accesible para todos.
        </p>

      </section>
    </div>
  );
}

export default Home;