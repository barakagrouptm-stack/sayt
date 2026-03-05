import React from 'react';
import { useParams, Link } from 'react-router-dom';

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

const randomDoc = `\
Польза этого продукта огромна!\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, urna eu tincidunt consectetur, nisi nisl aliquam nunc, eget aliquam massa nisl quis neque.\n\n- Богат витаминами\n- Улучшает иммунитет\n- Содержит антиоксиданты\n- Поддерживает здоровье сердца\n\nSed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.\n\nCurabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.`;

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  if (!product) return <div>Товар не найден</div>;
  return (
    <div style={{maxWidth: 900, margin: '40px auto', background: '#fff', borderRadius: 24, boxShadow: '0 8px 32px 0 rgba(31,38,135,0.10)', padding: '2.5rem'}}>
      <Link to="/" style={{textDecoration: 'none', color: '#4f8cff', fontWeight: 600, fontSize: 18}}>&larr; Назад к товарам</Link>
      <div style={{display: 'flex', gap: 32, alignItems: 'center', marginTop: 32}}>
        <img src={product.image} alt={product.name} style={{width: 260, height: 260, objectFit: 'cover', borderRadius: 20, boxShadow: '0 2px 12px #b6c6e0'}} />
        <div>
          <h1 style={{fontSize: '2.2rem', marginBottom: 12}}>{product.name}</h1>
          <p style={{fontSize: '1.2rem', color: '#3b4252', marginBottom: 24}}>{product.description}</p>
          <div style={{fontSize: '1.1rem', color: '#222', whiteSpace: 'pre-line', lineHeight: 1.7}}>{randomDoc}</div>
        </div>
      </div>
    </div>
  );
}
