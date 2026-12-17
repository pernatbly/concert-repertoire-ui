import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AfishaCarousel } from '../components/AfishaCarousel.jsx';
import GroupInfo from '../components/GroupInfo.jsx';
import { DEFAULT_AFISHA, DEFAULT_GROUP_INFO } from '../data/mockAfisha.js';
import { fetchAfisha, fetchGroupInfo } from '../services/api.js';
import './HomePage.css';

export default function HomePage() {
  const [days, setDays] = useState(DEFAULT_AFISHA);
  const [groupInfo, setGroupInfo] = useState(DEFAULT_GROUP_INFO);
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAfisha()
      .then((data) => {
        if (Array.isArray(data) && data.length) setDays(data);
      })
      .catch((e) => {
        console.warn('Не удалось загрузить афишу с сервера, используются локальные данные:', e);
        setDays(DEFAULT_AFISHA);
      });

    fetchGroupInfo()
      .then((data) => {
        if (data) setGroupInfo((prev) => ({ ...prev, ...data }));
      })
      .catch((e) => {
        console.warn('Не удалось загрузить информацию с сервера:', e);
        setGroupInfo(DEFAULT_GROUP_INFO);
      });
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
