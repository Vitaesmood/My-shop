import { Card, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'

export type Product = { // это домик для значений, но не делится ими, поэтому обращаемся через product 
   id: string // string через это принимает любые значения
   title: string
   imageUrl: string
   description: string
   price: number
}

type Props = {
  product: Product
  onAddToCart?:(product: Product) => void //это опциональная функция, знак ? значит не обязательно, а возвращает void (пустоту), то есть если товара нет, то ничего не выведется и не будет ошибки
}

export default function ProductCard({product, onAddToCart}: Props) {
  return( // <motion.div> библиотека для анимации
    <motion.div whileHover={{scale:1.02}}> 
        <Card className="h-100">
           <Card.Img variant='top' src={product.imageUrl} alt={product.title}/>
           <Card.Body className='d-flex flex-column'>
            <Card.Title>{product.title}</Card.Title>
            <Card.Text className='text-muted'>{product.description}</Card.Text>
            <div className='mt-auto d-flex justify-content-between align-items-center'>
                <strong>РУБ.{product.price.toFixed(2)}</strong>
                <Button variant='primary' onClick={() => onAddToCart?.(product)}>
                  Add to cart
                </Button>
            </div>
           </Card.Body>
        </Card>
    </motion.div>
  )
}