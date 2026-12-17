import './GroupInfo.css';

export default function GroupInfo({ groupInfo }) {
  const { links = [], description = '' } = groupInfo || {};

  return (
    <section className="bottom-section">
      <div className="bottom-columns">
        <div className="links-section">
          <h3>Полезные ссылки</h3>
          <ul>
            {links.map((link, i) => (
              <li key={i}>
                <a href={link.url || '#'} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="description">
          <h3>О площадке</h3>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
