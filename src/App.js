
import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import BiasOpsLanding from './components/BiasOpsLanding';
export default function App() { 
  return (
    <>
      <BiasOpsLanding />
      <Analytics />
    </>
  );
}
