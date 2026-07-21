import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  'use cache'
  const data = await fetch('http://jsonplaceholder.typicode.com/posts/1')
    .then(res => res.json());
    console.log(data,'data')
  return {
    openGraph: {
      title: data.title,
    },
    twitter: {
      title: data.body
    }
  }
}

// export const metadata: Metadata = {
//   openGraph: {
//     title: 'Home',
//     type: 'website',
//     images: [{
//       url: 'xxxxxsadsad.com',
//       width: 1200,
//       height: 630,
//       alt: 'home',
//     }],
//     url: 'http://localhost:3000/home',
//   }
// }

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