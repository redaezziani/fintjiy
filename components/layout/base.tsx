import React from 'react';
import Head from 'next/head';
interface BaseProps {
  children?: React.ReactNode;
}

const Base = ({ children }: BaseProps) => {
  return (
    <main className="flex min-h-screen flex-col relative justify-start items-center gap-6 ">
      <Head>
        <title>FinTjiy - Your Gateway to Financial Technology</title>
        <meta name="description" content="FinTjiy Application" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {children}
    </main>
  );
};

export default Base;
