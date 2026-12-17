import './TrackList.css';

export default function TrackList({ tracks = [] }) {
  if (!tracks.length) {
    return <p className="track-empty">Трек-лист пока пуст</p>;
  }

  return (
    <ol className="track-list">
      {tracks.map((track, index) => (
        <li key={`${track}-${index}`} className="track-item">
          <span className="track-number">{index + 1}</span>
          <span className="track-name">{track}</span>
        </li>
      ))}
    </ol>
  );
}