import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'
import styles from '../styles/Home.module.css'

export async function getStaticProps() {
  const postsDir = path.join(process.cwd(), 'posts')
  const filenames = fs.readdirSync(postsDir)

  const posts = filenames.map((filename) => {
    const filePath = path.join(postsDir, filename)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data } = matter(fileContents)

    return {
      slug: filename.replace(/\.md$/, ''),
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
    }
  })

  return {
    props: {
      posts: posts.sort((a, b) => new Date(b.date) - new Date(a.date)),
    },
  }
}

export default function Home({ posts }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>My Blog</h1>
        <p>A blog built with Next.js and Markdown</p>
      </header>

      <main className={styles.main}>
        {posts.map((post) => (
          <article key={post.slug} className={styles.card}>
            <Link href={`/posts/${post.slug}`}>
              <h2>{post.title}</h2>
            </Link>
            <time>{post.date}</time>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </main>
    </div>
  )
}
