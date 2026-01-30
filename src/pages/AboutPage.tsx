import './AboutPage.css'

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-content">
        <h1>О проекте</h1>
        
        <section className="about-section">
          <h2>Описание</h2>
          <p>
            Task Manager - это современное веб-приложение для управления задачами, 
            разработанное с использованием передовых технологий и лучших практик 
            фронтенд-разработки. Приложение демонстрирует профессиональный подход 
            к созданию React-приложений с TypeScript.
          </p>
        </section>

        <section className="about-section">
          <h2>Технологии</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>React 18</h3>
              <p>Библиотека для создания пользовательских интерфейсов</p>
            </div>
            <div className="tech-item">
              <h3>TypeScript</h3>
              <p>Типизированный JavaScript для надежности кода</p>
            </div>
            <div className="tech-item">
              <h3>React Router</h3>
              <p>Маршрутизация для одностраничных приложений</p>
            </div>
            <div className="tech-item">
              <h3>Context API</h3>
              <p>Управление глобальным состоянием приложения</p>
            </div>
            <div className="tech-item">
              <h3>Vite</h3>
              <p>Быстрый инструмент сборки для современной разработки</p>
            </div>
            <div className="tech-item">
              <h3>CSS3</h3>
              <p>Современные стили с градиентами и анимациями</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Функциональность</h2>
          <ul className="features-list">
            <li>✅ Создание, редактирование и удаление задач</li>
            <li>✅ Отметка задач как выполненных</li>
            <li>✅ Приоритеты задач (низкий, средний, высокий)</li>
            <li>✅ Категории задач</li>
            <li>✅ Фильтрация по статусу и приоритету</li>
            <li>✅ Поиск задач</li>
            <li>✅ Детальный просмотр задачи</li>
            <li>✅ Адаптивный дизайн</li>
            <li>✅ Современный и интуитивный UI</li>
            <li>✅ Обработка ошибок и состояний загрузки</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Архитектура</h2>
          <p>
            Приложение построено с использованием компонентного подхода. 
            Состояние управляется через Context API, что обеспечивает 
            централизованное управление данными. Роутинг реализован с помощью 
            React Router для навигации между страницами.
          </p>
          <div className="architecture-info">
            <div className="arch-item">
              <strong>Компоненты:</strong> Переиспользуемые UI-компоненты
            </div>
            <div className="arch-item">
              <strong>Страницы:</strong> Основные экраны приложения
            </div>
            <div className="arch-item">
              <strong>Контекст:</strong> Глобальное управление состоянием
            </div>
            <div className="arch-item">
              <strong>Сервисы:</strong> Логика работы с данными
            </div>
            <div className="arch-item">
              <strong>Типы:</strong> TypeScript интерфейсы и типы
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Разработка</h2>
          <p>
            Проект создан в рамках Advanced Frontend Assignment 5 и демонстрирует 
            владение современными технологиями фронтенд-разработки, понимание 
            принципов чистой архитектуры и умение создавать качественные 
            пользовательские интерфейсы.
          </p>
        </section>
      </div>
    </div>
  )
}

export default AboutPage

