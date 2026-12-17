import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AfishaCarousel } from '../components/AfishaCarousel.jsx';
import GroupInfo from '../components/GroupInfo.jsx';
import {
  generateWeekAfisha,
  AFISHA_STORAGE_KEY,
  loadGroupInfo,
} from '../data/mockAfisha.js';
import './HomePage.css';

function loadAfisha() {
  try {
    const raw = localStorage.getItem(AFISHA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 7) return parsed;
    }
  } catch {
    // ignore
  }
  return generateWeekAfisha();
}

export default function HomePage() {
  const [days, setDays] = useState(loadAfisha);
  const [groupInfo, setGroupInfo] = useState(loadGroupInfo);
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => {
      setDays(loadAfisha());
      setGroupInfo(loadGroupInfo());
    };
    window.addEventListener('storage', handler);
    window.addEventListener('afisha-updated', handler);
    window.addEventListener('group-info-updated', handler);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('afisha-updated', handler);
      window.removeEventListener('group-info-updated', handler);
    };
  }, []);

  const current = useMemo(() => days[index], [days, index]);

  return (
    <div className="home">
      <AfishaCarousel
        days={days}
        currentIndex={index}
        onChange={setIndex}
        groupInfo={groupInfo}
      />

      <div className="buy-cta">
        <button className="buy-btn" onClick={() => navigate('/ticket')}>
          Купить билет на {current?.date}
        </button>
      </div>

      <GroupInfo groupInfo={groupInfo} day={current} />
    </div>
  );
}
