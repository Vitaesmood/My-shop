import { Carousel } from 'react-bootstrap'
import './banner.css'

export default function Banner() {
  return (
    // Слайдер на всю высоту окна, без изменения размеров при перелистывании
    <div className="banner-full">
      <Carousel interval={4000} indicators controls fade>
      <Carousel.Item>
        <img
          className="d-block w-100 banner-img"
          src="https://um.mos.ru/_next/image/?url=https%3A%2F%2Fum.mos.ru%2Fcontent%2Fplace%2Fmedia%2F434%2F166d96e94ef7db.jpg&w=1920&q=75"
          alt="First slide"
          />
          <Carousel.Caption>
            <h3>Путешествуйте с нами</h3>
            <p>Ваши выходные могут быть такими!</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
          className="d-block w-100 banner-img"
          src="https://cdn.culture.ru/images/a95b2c46-77db-5224-a88b-1079b9f3c3b0"
          alt="Second slide"
        />
<Carousel.Caption>
            <h3>Выходные по новому</h3>
            <p>Посетите все самые интересные места</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  )
}