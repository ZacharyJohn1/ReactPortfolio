export default function Header({ name, nav }) {
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="site-header__name" href="#top">
          {name}
        </a>
        <nav aria-label="Sections">
          <ul className="site-nav">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
