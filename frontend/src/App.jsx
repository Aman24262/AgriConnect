import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-700">AgriConnect</p>
      <h1 className="mb-4 text-4xl font-bold text-slate-900">Smart Farmer-Buyer Marketplace</h1>
      <p className="mb-8 text-lg text-slate-600">Project foundation is ready. Marketplace features will be added in later phases.</p>
      <Link className="rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800" to="/about">About this setup</Link>
    </main>
  );
}

function About() {
  return <main className="mx-auto max-w-2xl px-6 py-16"><h1 className="mb-4 text-3xl font-bold">Phase 1 setup</h1><p className="text-slate-600">The frontend is connected to React Router and Tailwind CSS. No business features are implemented yet.</p><Link className="mt-6 inline-block text-green-700 underline" to="/">Return home</Link></main>;
}

export default function App() {
  return <BrowserRouter><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /></Routes></BrowserRouter>;
}
