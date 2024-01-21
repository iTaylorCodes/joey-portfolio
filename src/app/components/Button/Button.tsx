'use client'
import styles from './Button.module.scss'

interface PropTypes {
  buttonText: string
  onClick?: () => void
}

const Button = ({ buttonText, onClick = () => {} }: PropTypes) => {
  return (
    <button onClick={() => onClick()} className={styles.btn}>
      {buttonText}
    </button>
  )
}

export default Button
