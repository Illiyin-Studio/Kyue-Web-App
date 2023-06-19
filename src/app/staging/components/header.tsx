import React from 'react'
import styles from './header.module.scss'

const Header = () => {
  return (
    <header>
      <div className={styles.useOnlyCamelCase}>
        <div>test</div>
        {/* .nestedClass will be applied only for element inside the parent .useOnlyCamelCase*/}
        <div className={styles.nestedClass}>test</div>
      </div>
    </header>
  )
}

export default Header