import React from 'react';
import './content.css';


function Content() {
return (
    <main className="content">
        <section className="content__hero">
            <h1 className="content__title">Добро пожаловать на наш сайт!</h1>
            <p className="content__subtitle">Мы создаём современные веб‑проекты и помогаем развивать digital‑продукты.</p>
        </section>


        <section className="content__features">
            <h2 className="content__features-title">Наши преимущества:</h2>
            <ul className="content__list">
                <li className="content__item"><a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">🚀 Быстрая разработка</a></li>
                <li className="content__item"><a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">🎨 Современный дизайн</a></li>
                <li className="content__item"><a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1">📱 Адаптивная верстка</a></li>
            </ul>
        </section>
    </main>
);
}


export default Content;