export default function HomePage() {
  return <section>
    <div>你已经登录进入test1页面</div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': 'https://example.com/home',
        name: '小满的博客',
      })
    }} />
  </section>;
}