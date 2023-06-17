import styles from './page.module.scss'

const Page = () => {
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

export default Page