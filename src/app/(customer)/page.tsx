import styles from './page.module.scss'

export default function Home() {
  return (
    <>
      <section>
        <div className={styles.useOnlyCamelCase}>
          <div>test</div>
          {/* .nestedClass will be applied only for element inside the parent .useOnlyCamelCase*/}
          <div className={styles.nestedClass}>test</div>
        </div>
      </section>

      <section>
      </section>
    </>
  )
}
