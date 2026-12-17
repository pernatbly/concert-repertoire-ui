import TrackList from './TrackList.jsx';
import './AfishaCarousel.css';

export function AfishaCarousel({ days, currentIndex, onChange, groupInfo }) {
  const prev = days[currentIndex - 1];
  const current = days[currentIndex];
  const next = days[currentIndex + 1];

  const logo = groupInfo?.logo;

  return (
    <div className="carousel-container">
      <button
        className="carousel-arrow left"
        onClick={() => onChange(currentIndex - 1)}
        disabled={!prev}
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
          <div className="logo-placeholder">
            {logo ? <img src={logo} alt="Логотип" /> : 'LOGO'}
          </div>

          <div className="photos-row">
            <div className="photo-placeholder">
              {current.photoLeft ? (
                <img src={current.photoLeft} alt="Фото группы" />
              ) : (
                'Фото 1'
              )}
            </div>

            <div className="center-info">
              <h2 className="date">{current.date}</h2>
              <p className="time">{current.time}</p>
              <p className="age-limit">{current.ageLimit}</p>
              <TrackList tracks={current.tracks} />
              {/* Кнопка «Купить билет» убрана — она есть ниже под каруселью */}
            </div>

            <div className="photo-placeholder">
              {current.photoRight ? (
                <img src={current.photoRight} alt="Фото группы" />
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
      >
        →
      </button>
    </div>
  );
}
