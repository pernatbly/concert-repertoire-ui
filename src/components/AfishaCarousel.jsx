import TrackList from './TrackList.jsx';
import './AfishaCarousel.css';

export function AfishaCarousel({ days, currentIndex, onChange, groupInfo }) {
  const prev = days[currentIndex - 1];
  const current = days[currentIndex];
  const next = days[currentIndex + 1];

  // Логотип: сначала индивидуальный для дня, потом общий из настроек группы
  const logo = current?.logo || groupInfo?.logo;

  const photoLeft = current?.photoLeft || groupInfo?.photoLeft;
  const photoRight = current?.photoRight || groupInfo?.photoRight;

  return (
    <div className="carousel-container">
      <button
        className="carousel-arrow left"
        onClick={() => onChange(currentIndex - 1)}
        disabled={!prev}
        aria-label="Предыдущий день"
      >
        ←
      </button>

      <div className="carousel-track">
        {prev && (
          <div className="afisha-card side prev">
            <div className="side-photo">
              {prev.photoLeft ? (
                <img src={prev.photoLeft} alt={prev.bandName || 'Группа'} />
              ) : (
                <span>{prev.bandName || 'Группа'}</span>
              )}
            </div>
            <span className="side-date">{prev.date}</span>
          </div>
        )}

        <div className="afisha-card center">
          {/* Логотип группы — рендерится либо картинка, либо текст LOGO */}
          <div className="logo-placeholder">
            {logo ? (
              <img
                src={logo}
                alt="Логотип группы"
                onError={(e) => {
                  console.error('Логотип не загрузился:', logo);
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              'LOGO'
            )}
          </div>

          <div className="photos-row">
            <div className="photo-placeholder">
              {photoLeft ? (
                <img src={photoLeft} alt="Фото группы 1" />
              ) : (
                'Фото 1'
              )}
            </div>

            <div className="center-info">
              <h2 className="date">{current.date}</h2>
              <p className="time">{current.time}</p>
              <p className="age-limit">{current.ageLimit}</p>
              <TrackList tracks={current.tracks} />
            </div>

            <div className="photo-placeholder">
              {photoRight ? (
                <img src={photoRight} alt="Фото группы 2" />
              ) : (
                'Фото 2'
              )}
            </div>
          </div>
        </div>

        {next && (
          <div className="afisha-card side next">
            <div className="side-photo">
              {next.photoLeft ? (
                <img src={next.photoLeft} alt={next.bandName || 'Группа'} />
              ) : (
                <span>{next.bandName || 'Группа'}</span>
              )}
            </div>
            <span className="side-date">{next.date}</span>
          </div>
        )}
      </div>

      <button
        className="carousel-arrow right"
        onClick={() => onChange(currentIndex + 1)}
        disabled={!next}
        aria-label="Следующий день"
      >
        →
      </button>
    </div>
  );
}
