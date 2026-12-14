import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Flower2, X } from 'lucide-react'
import './App.css'

const bouquets = [
  { name: 'Тюльпанное настроение', price: 'от 2 900 ₽', image: '/images/tulips.jpg', description: 'Белые тюльпаны и сезонная зелень' },
  { name: 'Яркий день', price: 'от 3 500 ₽', image: '/images/bouquet.jpg', description: 'Смешанный букет в сочных оттенках' },
  { name: 'Вечерний сад', price: 'от 4 200 ₽', image: '/images/purple-bouquet.jpg', description: 'Авторская композиция с розами и ирисами' },
]

function OrderDialog({ bouquet, onClose }: { bouquet: string; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    if (name.length < 2 || phone.length < 6) {
      setError('Укажите имя и телефон, чтобы мы подготовили пример заявки.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <section className="order-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="dialog-close" onClick={onClose} aria-label="Закрыть окно"><X size={22} /></button>
        {sent ? (
          <div className="success-message">
            <Check size={34} aria-hidden="true" />
            <h2 id="dialog-title">Пример заявки готов</h2>
            <p>Это демонстрация сайта: данные никуда не отправлялись. В боевой версии здесь будет подтверждение заказа.</p>
            <button className="primary-action" onClick={onClose}>Понятно</button>
          </div>
        ) : (
          <>
            <h2 id="dialog-title">Подобрать букет</h2>
            <p>Вы выбрали: <strong>{bouquet}</strong>. Заполните поля для проверки формы.</p>
            <form onSubmit={submit} noValidate>
              <label>Имя<input name="name" autoFocus autoComplete="name" placeholder="Например, Андрей" /></label>
              <label>Телефон<input name="phone" autoComplete="tel" placeholder="Например, +7 900 000-00-00" /></label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="primary-action" type="submit">Проверить заявку</button>
            </form>
          </>
        )}
      </section>
    </div>
  )
}

function Enhanced({ onOrder }: { onOrder: (name: string) => void }) {
  return (
    <div className="enhanced-page">
      <header className="atelier-header">
        <a className="atelier-logo" href="#top"><Flower2 size={26} /> лепесток<span>цветочная мастерская</span></a>
        <nav aria-label="Основная навигация"><a href="#catalog">Букеты</a><a href="#about">Мастерская</a><a href="#contacts">Контакты</a></nav>
        <button onClick={() => onOrder('Нужна помощь с выбором')}>Обсудить букет</button>
      </header>
      <main id="top">
        <section className="atelier-hero">
          <div className="atelier-title"><p>Новокузнецк · доставка по городу</p><h1>Цветы.<br />Со смыслом.</h1><span>Не просто букет, а точный жест для конкретного человека.</span><button onClick={() => onOrder('Авторский букет')}>Создать мой букет</button></div>
          <figure className="atelier-hero-main"><img src="/images/purple-bouquet.jpg" alt="Живописная композиция из роз, тюльпанов и ирисов" /><figcaption>Композиция недели · «Вечерний сад»</figcaption></figure>
          <figure className="atelier-hero-small"><img src="/images/tulips.jpg" alt="Букет белых тюльпанов" /></figure>
        </section>
        <section className="atelier-catalog" id="catalog">
          <div className="atelier-section-heading"><h2>Три характера.<br />Один повод - ваш.</h2><p>Выберите основу, а детали и открытку соберём вместе.</p></div>
          <div className="atelier-bouquets">{bouquets.map((item, index) => <article className={`atelier-bouquet bouquet-${index + 1}`} key={item.name}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>{item.description}</p><span>{item.price}</span><button onClick={() => onOrder(item.name)}>Выбрать эту основу</button></div></article>)}</div>
        </section>
        <section className="atelier-about" id="about"><p>Наша работа начинается не с ленты и бумаги, а с вопроса: <strong>что вы хотите сказать этими цветами?</strong></p><div><span>30 минут на сборку</span><span>Фото перед доставкой</span><span>Открытка в подарок</span></div></section>
        <section className="atelier-review"><blockquote>«Мне не продали самый дорогой букет, а собрали именно тот, который подошёл маме. Это чувствовалось».<footer>Анна · заказ на день рождения</footer></blockquote></section>
      </main>
      <footer className="atelier-footer" id="contacts"><h2>Давайте соберём<br />что-то настоящее.</h2><div><p>Ежедневно с 9:00 до 20:00<br />Новокузнецк</p><button onClick={() => onOrder('Обратный звонок')}>Оставить пожелания</button></div></footer>
    </div>
  )
}

export default function App() {
  const [order, setOrder] = useState<string | null>(null)
  return (
    <>
      <Enhanced onOrder={setOrder} />
      {order && <OrderDialog bouquet={order} onClose={() => setOrder(null)} />}
    </>
  )
}
