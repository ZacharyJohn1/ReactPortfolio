export default function Contact({ profile }) {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p className="contact__lede">
          Email is the fastest way to reach me. I read everything and reply within a couple of days.
        </p>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact__links">
          {profile.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
