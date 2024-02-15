'use client'
import React from 'react'
import TermlyScriptWrapper from '../components/termly'
import styles from './page.module.scss'

const Page = () => {

  return (
    <>
      <div className={styles.container}>
        <h1>Container Example</h1>
        <div className={styles.box}>
          <TermlyScriptWrapper dataId={"c4f401c7-3147-43c8-a77f-fdccd21eeace"} />
        </div>
      </div>
    </>
  )
}

export default Page
