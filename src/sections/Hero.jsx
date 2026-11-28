export default function Hero({ profile }) {
  const github = profile.links.find((link) => link.label === 'GitHub');

  return (
    <section className="hero wrap" id="top">
      <div className="hero__text">
        <h1>{profile.headline}</h1>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a className="button button--solid" href={`mailto:${profile.email}`}>
            Email me
          </a>
          {github && (
            <a className="button" href={github.href} target="_blank" rel="noreferrer">
              See my GitHub
            </a>
          )}
        </div>
      </div>

      {/* The portrait is captioned like a broadcast lower third. */}
      <figure className="onair">
        <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="960" height="1044" />
        <figcaption className="lower-third">
          <span className="lower-third__name">{profile.name}</span>
          <span className="lower-third__role">{profile.role}</span>
        </figcaption>
      </figure>
    </section>
  );
}
