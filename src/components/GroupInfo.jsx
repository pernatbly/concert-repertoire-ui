import './GroupInfo.css';

export default function GroupInfo({ groupInfo, day }) {
  const { links = [], description = '' } = groupInfo || {};
  const gallery = day?.gallery || ['', '', ''];
  const dayTitle = day?.bandName || 'Группа';

  return (
    <section className="bottom-section">
      <h3 className="bottom-title">Фото площадки — {dayTitle}</h3>
      <div className="group-photos">
        {gallery.map((src, i) => (
          <div key={i} className="photo-placeholder large">
            {src ? <img src={src} alt={`${dayTitle} ${i + 1}`} /> : `Фото ${i + 1}`}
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
          <h3>О площадке</h3>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
