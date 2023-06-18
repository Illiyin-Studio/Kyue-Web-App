import Link from 'next/link'
import styles from './page.module.scss'

const Page = async () => {
  return (
    <div>Development in progress. Check the staging pages <Link href={'/staging'}>here</Link></div>
  )
}

export default Page