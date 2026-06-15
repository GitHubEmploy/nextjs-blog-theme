import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import Link from 'next/link'
import styles from '../../styles/Home.module.css'

export async function getStaticPaths() {
  const postsDir = path.join(process.cwd(), 'posts')
  const filenames = fs.readdirSync(postsDir)

  const paths = filenames.map((filename) => ({
    params: { slug: filename.replace(/\.md$/, '') },
  }))

  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), 'posts', `${params.slug}.md`)
  const fileContents = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark().use(html).process(content)
  const contentHtml = processedContent.toString()

  return {
    props: {
      slug: params.slug,
      title: data.title,
      date: data.date,
      contentHtml,
    },
  }
}

export default function Post({ slug, title, date, contentHtml }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/">← Back to Home</Link>
        <h1>{title}</h1>
        <time>{date}</time>
      </header>

      <main className={styles.main}>
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </main>
    </div>
  )
}
