import TrackList from './TrackList.jsx';
import './AfishaCarousel.css';

export function AfishaCarousel({ days, currentIndex, onChange, groupInfo }) {
  const prev = days[currentIndex - 1];
  const current = days[currentIndex];
  const next = days[currentIndex + 1];

  const logo = current?.logo || groupInfo?.logo;
  const photoLeft = current?.photoLeft || groupInfo?.photoLeft;
  const photoRight = current?.photoRight || groupInfo?.photoRight;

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
          <div className="afisha-card side prev" style={{ opacity: 0.35 }}>
            <span className="date">{prev.date}</span>
          </div>
        )}

        <div className="afisha-card center">
          {/* Логотип группы */}
          <div className="logo-placeholder">
            {logo ? <img src={logo} alt="Логотип группы" /> : 'LOGO'}
          </div>

          <div className="photos-row">
            <div className="photo-placeholder">
              {photoLeft ? <img src={photoLeft} alt="Фото группы 1" /> : 'Фото 1'}
            </div>

            <div className="center-info">
              <h2>{current.date}</h2>
              <p className="time">{current.time}</p>
              <p className="age-limit">{current.ageLimit}</p>
              <TrackList tracks={current.tracks} />
              <button className="buy-btn">Купить билет</button>
            </div>

            <div className="photo-placeholder">
              {photoRight ? <img src={photoRight} alt="Фото группы 2" /> : 'Фото 2'}
            </div>
          </div>
        </div>

        {next && (
          <div className="afisha-card side next" style={{ opacity: 0.35 }}>
            <span className="date">{next.date}</span>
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
