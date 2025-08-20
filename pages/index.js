import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hey there, I'm Kirby! It's nice to meet you. My favorite things to do are swimming and playing the drums. Swimming helps me relax, and drumming lets me be creative and just have fun. I'm a huge fan of music, and my favorite band is Eraserheads. Their songs always make me feel good. When it comes to food, nothing beats a hot bowl of sinigang. It's the best comfort food for me! In five years, I hope to be a software developer and a graphic designer. I want to build cool things that look good and work well. It's a goal I'm really excited about.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}