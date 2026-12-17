import './GroupInfo.css';

export default function GroupInfo({ groupInfo }) {
  const { gallery = [], links = [], description = '' } = groupInfo || {};

  return (
    <section className="bottom-section">
      <div className="group-photos">
        {gallery.map((src, i) => (
          <div key={i} className="photo-placeholder large">
            {src ? <img src={src} alt={`Фото группы ${i + 1}`} /> : `Фото группы ${i + 1}`}
          </div>
        ))}
      </div>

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
          <h3>О группе</h3>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
