'use client';
import { onCLS, onINP, onLCP } from 'web-vitals'
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        onCLS(console.log)
        onINP(console.log)
        onLCP(console.log)
      }
    })
    setTimeout(() => {
      const box = document.getElementById('box');
      const child = document.createElement('div');
      child.style.width = '100px';
      child.style.height = '100px';
      child.style.backgroundColor = 'red';
      box?.insertBefore(child, box.firstChild);
    }, 1000);
  }, [])

  const handleClick = () => {
    const startTime = Date.now();
    while (Date.now() - startTime < 1000) {
      // 空循环，持续占用主线程 1s
    }
    console.log('点击了');
  };

  return (
    <div>
      <button onClick={handleClick}>点击</button>
      <div id="box" />
      <h1> Home</h1>
    </div >
  );
}