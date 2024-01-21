'use client'
import styles from './PrototypeButton.module.scss'

interface PropTypes {
  buttonText: string
  onClick?: () => void
}

const PrototypeButton = ({ buttonText, onClick = () => {} }: PropTypes) => {
  return (
    <button onClick={() => onClick()} className={styles.btn}>
      {buttonText}
    </button>
  )
}

export default PrototypeButton
