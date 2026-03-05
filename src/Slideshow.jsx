import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Slideshow.css';

const products = [
  {
    id: 1,
    name: 'Премиум Яблоко',
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80',
    description: 'Сочное яблоко высшего сорта. Богатый вкус и аромат.'
  },
  {
    id: 2,
    name: 'Органический Банан',
    image: 'https://images.unsplash.com/photo-1574226516831-e1dff420e8e9?auto=format&fit=crop&w=400&q=80',
    description: 'Спелый банан, выращенный без химии. Идеален для перекуса.'
  },
  {
    id: 3,
    name: 'Экзотический Манго',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    description: 'Манго с насыщенным вкусом, привезённое с лучших плантаций.'
  },
  {
    id: 4,
    name: 'Груша Конференц',
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
    description: 'Сладкая и сочная груша для гурманов.'
  },
  {
    id: 5,
    name: 'Апельсин Сицилийский',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
    description: 'Яркий вкус и аромат солнечной Сицилии.'
  },
  {
    id: 6,
    name: 'Киви Золотой',
    image: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80',
    description: 'Экзотика с мягкой сладкой мякотью.'
  },
  {
    id: 7,
    name: 'Виноград Премиум',
    image: 'https://images.unsplash.com/photo-1506089676908-3592f7389d4d?auto=format&fit=crop&w=400&q=80',
    description: 'Крупные и сладкие ягоды для ценителей.'
  },
  {
    id: 8,
    name: 'Ананас Экстра',
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80',
    description: 'Сочный ананас с насыщенным вкусом.'
  },
  {
    id: 9,
    name: 'Лимон Органик',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3c8b?auto=format&fit=crop&w=400&q=80',
    description: 'Свежий лимон для напитков и блюд.'
  },
  {
    id: 10,
    name: 'Гранат Королевский',
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80',
    description: 'Гранат с насыщенным вкусом и полезными свойствами.'
  }
];

export default function Slideshow() {
  const [isSlow, setIsSlow] = React.useState(false);
  const [scroll, setScroll] = React.useState(0);
  const rowRef = React.useRef();
  const cardWidth = 220 + 0.025 * window.innerWidth; // ширина карточки + gap
  const speed = isSlow ? 0.18 : 0.5;
  const navigate = useNavigate();
  const loopProducts = [...products, ...products];

  React.useEffect(() => {
    let raf;
    const animate = () => {
          setScroll(prev => {
            let next = prev + speed;
            if (next >= products.length * cardWidth) {
              return 0;
            }
            return next;
          });
          raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
      }, [isSlow]);

      const handleMouseEnter = () => setIsSlow(true);
      const handleMouseLeave = () => setIsSlow(false);

  return (
    <div className="slideshow-container">
      <div
        className="slideshow-row"
        ref={rowRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `translateX(-${scroll}px)`,
          transition: isSlow ? 'none' : 'none',
        }}
      >
        {loopProducts.map((product, idx) => (
          <div
            className="slideshow-card"
            key={idx + '-' + product.id}
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="slideshow-image"
            />
            <div className="slideshow-caption">{product.name}</div>
          </div>
        ))}
      </div>

    </div>
  );
}

