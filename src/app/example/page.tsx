import styles from './page.module.scss'
import IconBox from '@/assets/images/icons/icon-box.svg'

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
        {/* How to use? */}
        {/* Update your svg file width and height to 100% and set the size on your style */}
        {/* Update the fill and stroke attributes on your svg file to "currentColor" so that we can apply color style into the svg */}
        {/* Add our default classname .svgr-icon and additionally you can add your custom style/classname */}
        {/* See the example below and hope that's understandable */}
        <IconBox className={`svgr-icon ${styles.boxIcon}`} />
      </section>
    </>
  )
}

export default Page