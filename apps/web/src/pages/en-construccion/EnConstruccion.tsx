import logo from '@/shared/assets/logo-btj.webp';
import estilos from './EnConstruccion.module.css';

export function EnConstruccion() {
  return (
    <main className={estilos.fondo}>
      <section className={estilos.panel}>
        <img
          className={estilos.logo}
          src={logo}
          width={640}
          height={640}
          alt="Logo de Bigger Than J"
        />
        <div className={estilos.pergamino}>
          <h1 className={estilos.titulo}>Estamos levantando la base</h1>
          <p className={estilos.texto}>
            Los aldeanos ya están juntando madera. Mientras construimos la web nueva, el clan sigue
            atendiendo en la de siempre.
          </p>
          <a className={estilos.boton} href="https://biggerthanj.netlify.app/">
            Ir a la web actual
          </a>
        </div>
      </section>
    </main>
  );
}
