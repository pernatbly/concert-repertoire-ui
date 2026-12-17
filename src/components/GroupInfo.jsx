import './GroupInfo.css';

export default function GroupInfo() {
  return (
    <section className="bottom-section">
      <div className="group-photos">
        <div className="photo-placeholder large">Фото группы 1</div>
        <div className="photo-placeholder large">Фото группы 2</div>
        <div className="photo-placeholder large">Фото группы 3</div>
      </div>

      <div className="bottom-columns">
        <div className="links-section">
          <h3>Полезные ссылки</h3>
          <ul>
            <li><a href="#" target="_blank" rel="noreferrer">VK</a></li>
            <li><a href="#" target="_blank" rel="noreferrer">Telegram</a></li>
            <li><a href="#" target="_blank" rel="noreferrer">YouTube</a></li>
            <li><a href="#" target="_blank" rel="noreferrer">Spotify</a></li>
          </ul>
        </div>

        <div className="description">
          <h3>О группе</h3>
          <p>
            Музыкальный коллектив, исполняющий авторские композиции в жанре
            инди-рок. В репертуаре — как проверенные хиты, так и новые
            экспериментальные треки. Каждый концерт — уникальное шоу с живым
            звуком и световыми эффектами.
          </p>
        </div>
      </div>
    </section>
  );
}