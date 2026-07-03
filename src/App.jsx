import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// হোম পেজ কম্পোনেন্ট
const Home = () => (
  <div className="min-h-screen bg-black text-white p-6 md:p-12 flex flex-col items-center justify-center">
    <h1 className="text-4xl font-bold text-pink-500 mb-4">আমাদের ৬ মাসের উপাখ্যান</h1>
    <p className="text-gray-300 mb-10 text-center">এই ওয়েবসাইটটি আমার জমে থাকা সব অনুভূতির একটি সংকলন।</p>

    <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 shadow-xl w-full max-w-md text-center mb-10">
      <h2 className="text-2xl font-bold mb-4">স্মৃতির অ্যালবাম</h2>
      <p className="mb-6 text-gray-400">আমাদের একসাথে কাটানো সব মুহূর্তগুলো এক নজরে দেখে নাও:</p>
      <a 
        href="https://photos.app.goo.gl/tuDNgKD1ipCP8jJJ7" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg font-bold block transition"
      >
        আমাদের সব স্মৃতিগুলো দেখুন
      </a>
    </div>

    <div className="space-y-4 w-full max-w-md">
      <Link to="/love" className="block w-full border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white text-center py-3 rounded-lg font-bold transition">
        তুমি জানতে চাও আমি তোমাকে কতটা ভালোবাসি?
      </Link>
      <Link to="/gifts" className="block w-full border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white text-center py-3 rounded-lg font-bold transition">
        তুমি আমাকে এই ৬ মাসে কী দিয়েছ?
      </Link>
      <Link to="/farewell" className="block w-full border border-red-500 text-red-500 hover:bg-red-500 hover:text-white text-center py-3 rounded-lg font-bold transition">
        আমার শেষ কথা
      </Link>
    </div>
  </div>
);

// ভালোবাসার কথা পেজ
const LoveLetter = () => (
  <div className="min-h-screen bg-black text-white p-6 md:p-16 flex flex-col items-center">
    <div className="max-w-2xl text-center">
      <h1 className="text-3xl text-pink-500 mb-8 font-bold">তুমি জানতে চাও আমি তোমাকে কতটা ভালোবাসি?</h1>
      <p className="text-lg leading-relaxed text-gray-200 text-justify space-y-4">
        আমি খুব ইমোশনাল মেয়ে, অল্পতেই মানুষকে trust করি আবার ভেঙেও পড়ি। আমি তোমার থেকে কোনো কিছু hide করিনি, শুরুতেই সবটা বলেছি। এতদিনে আমি কেমন, সেটা নিশ্চয়ই একটু হলেও বুঝেছ! আমি আগে রিলেশনশিপ করেছি ঠিকই, কিন্তু তোমার মতো এত আপন কাউকেই করিনি। আমি নিজের সর্বস্ব দিয়ে তোমাকে ভালোবেসেছি, অনেক অনেক ভালোবাসি। 
        <br /><br />
        আমি যে দিন থেকে তোমাকে কবুল করে নিয়েছি, honestly বলছি আমি কোনো ছেলের দিকে তাকাইনি। তোমার সাথে বেয়াদবি করিনি, যদি রাগ করে তোমাকে হার্টও করে ফেলি, তাও মাফ চেয়ে নিয়েছি কারণ আমার ইগো আমার ভালোবাসা থেকে বড় না। আমি তোমার প্রতি কতটা অবসেসড জানো? তুমি যখন অফলাইন থাকো বা বিজি থাকো, আমি তোমার ইমেজগুলো দেখি everyday .অটোমেটিক আমি হ্যাপি হয়ে যাই, তোমাকে দেখলে আমার সমস্ত ক্লান্তি দূর হয়। তুমি যখন কলে কথা বলো, আমার ভিতর ভীষণ এক্সাইটমেন্ট কাজ করে, এতটা হ্যাপি হই যা এক্সপ্লেইন করতে পারব না। তুমি যখন আমাকে ভালোবেসে কিছু লেখো, আমার কাছে সবথেকে এক্সপেন্সিভ সেই মেসেজটা হয়, যার কোনো মূল্য হয় না। 
        <br /><br />
        তুমি আমাকে শুরুতে এতটাই ভালোবাসা, কেয়ার, টাইম দিয়েছ যে আমি পেতে পেতে খুব লোভী হয়ে গেছি। এসব পাওয়ার লোভটা এতটাই বেড়ে গেছে যে না পেলে খুব হার্ট ফিল হয়। তোমাকে হারানোর ভীষণ ভয় পাই, আমি তোমার সাথে কোনো মেয়েকে সহ্য করতে পারব না, পারি না। আমি যদি পারতাম তোমাকে তুলে এনে আমার সামনে বসিয়ে বেঁধে রেখে তোমাকে ২৪ hours দেখতাম। তোমাকে বেশিক্ষণ না পেলে প্যানিক করি, পারি না থাকতে, টেনশন কাজ করে। শুধু তুমি ঠিক আছো কি না জানার জন্য কন্টিনিউয়াস কল করতে থাকি। আমি তোমাকে এতটাই ভালোবেসেছি, যেই ভালোবাসা কখনো কাউকে দেওয়া সম্ভব না আমার পক্ষে। পাগলের মতো ভালোবাসি তোমাকে। পুরোপুরি সবটুকু তোমার।
      </p>
      <Link to="/" className="text-blue-400 underline mt-12 block font-bold">হোম পেজে ফিরে যান</Link>
    </div>
  </div>
);

// প্রাপ্তি বা উপহারের পেজ
const Gifts = () => (
  <div className="min-h-screen bg-black text-white p-10 flex flex-col items-center justify-center">
    <h1 className="text-3xl text-purple-500 mb-6 font-bold text-center">তুমি আমাকে এই ৬ মাসে কী দিয়েছ?</h1>
    <p className="text-lg leading-relaxed text-gray-200 text-justify space-y-4">
        জানো তুমি আমাকে কী দিয়েছ? শুরুতে যতটা ভালোবাসা দিয়েছ, তার থেকে অনেক বেশি আঘাত দিয়েছ, অবহেলা করেছ। কখনো কথা দিয়ে আঘাত করেছ, কখনো সময় না দিয়ে, কখনো অবহেলা দিয়ে। শুরুতে তুমি বলেছিলে আমাকে কষ্ট দেবে, আবার খুব ভালোও বাসবে; বলেছিলে তুমি মারবে না, কিন্তু কথা দিয়ে আঘাত করবে। সেসব যে এভাবে দেবে, তা বুঝতে সময় লেগে গেল।
        <br /><br />
        আচ্ছা, আমার কোন ভুলের শাস্তি দিলে আমাকে? আমি কি তোমাকে কখনো ছোট করেছি? তোমাকে কখনো বাজে কথা শুনিয়েছি? এমন কোনো দিন গেছে তোমাকে প্রায়োরিটি দিইনি? কখনো অপমান করেছি? কারো সাথে কম্পেয়ার করেছি? তোমাকে চিট করেছি? কিসের শাস্তি আমাকে রোজ দিয়েছ? আমি জানি আমি বেশি কথা বলি, দুষ্টুমি করি, একটু অলস ফাকিবাজি করি—এসব কি আমার অপরাধ? তোমাকে লাইফ পার্টনারের সাথে নিজের বেস্ট ফ্রেন্ড ভাবি বলেই তো সবটা তোমার সাথেই করি।
        <br /><br />
        তোমার অবহেলা আমাকে কত কষ্ট দিয়েছে দিনের পর দিন, তুমি জানো না। এভরি নাইট ওয়েট করি তোমার ভয়েস শোনার জন্য, পরে কেঁদে ঘুমিয়ে পড়ি। তোমাকে দেখার জন্য কত যে ছটফট করেছি, পিক চেয়েছি—সেজন্য তুমি বুঝলে না। প্রত্যেক স্পেশাল ডে-তে কান্না করে ঘুমাইছি, তুমি ছিলে বিজি। সেদিন পায়েলের সাথে যখন বললে রিলেশনশিপ রাখা সম্ভব না, তোমার সাথে কথা বলার জন্য ছটফট করেছি, পা জড়িয়ে ধরেছি যেন একটু কথা বলো। একটা গলা কাটা মুরগি যেমন ছটফট করে, সেভাবেই করেছি; না খেয়ে কত বেলা ছিলাম। ঠিকমতো ঘুমাইনি পর্যন্ত। তুমি আমাকে তিলে তিলে শেষ করলে।
    </p>
    <Link to="/" className="text-blue-400 underline mt-8 block">হোম পেজে ফিরে যান</Link>
  </div>
);

// বিদায় পেজ
const Farewell = () => (
  <div className="min-h-screen bg-black text-white p-6 md:p-16 flex flex-col items-center">
    <div className="max-w-2xl text-center">
      <h1 className="text-3xl text-red-500 mb-8 font-bold">শেষ কথা</h1>
      <p className="text-lg leading-relaxed text-gray-200 text-justify space-y-4">
        প্রিয় জিসান, আমি আজ আমার করা প্রমিস ভাঙতে বাধ্য হচ্ছি। আমি বলেছিলাম আমি তোমাকে ছেড়ে যাব না, যা আমার পক্ষে রাখা আর সম্ভব হচ্ছে না। ভালোবাসা জিনিস থেকে আমার মন উঠে গেছে। আমি একটা সুন্দর বন্ডিং চেয়েছিলাম যেখানে শুধু একজন আরেকজনের প্রতি ভালোবাসা, যত্ন, লয়্যালটি, বিশ্বাস থাকবে। ঝগড়া হবে, অভিমান হবে কিন্তু কখনো কাউকে হার্ট করবে না, অবহেলা করবে না। আমি কখনো এসবের বেশি কিছু চাইনি তোমার থেকে। 
        <br /><br />
        আমার কাছে টাকা-পয়সা, গুড লুকিং, এক্সপেন্সিভ গিফট্‌সের থেকে সবার উপরে এমন একজন মানুষ যার কাছে আমি শান্তি পাবো, যার সাথে আমি মন খুলে কথা বলতে পারবো। আমার কাছে শান্তির জায়গাটা ছিলে তুমি—তোমার ভয়েস, তোমার মেসেজ, তোমার হাসি। যখন আমার ইমোশনের কোনো ভ্যালু আর রইল না, সেখানে থেকে কষ্ট সহ্য করার মানেই হয় না। তবে তুমি যতদিন পর্যন্ত আমাকে ইসলামিক রীতিতে না ছাড়ছো, ততদিন অব্দি আমার লাইফে কোনো পুরুষ এন্টার করবে না। তুমি তোমার কাজ নিয়ে বিজি থাকো, আর আমিও। তবে এবার থেকে আমাদের দুজনের পথ আলাদা। 
        <br /><br />
        আমি কখনো তোমার খারাপ চাইনি আর কখনো চাইবো না। তোমার থেকে আর কোনো কিছু চাওয়ার নেই, না চাইতে অনেক দিয়েছ 💔। এবার থেকে তুমি মুক্ত; কেউ তোমাকে বকবক করে পাগল বানাবে না, বারবার কল দিবে না। ভালো থেকো সবসময়। আমি যদি এই ৬ মাসে তোমাকে কোনোভাবে কষ্ট দিই, আমাকে মাফ করে দিও। এবার থেকে আমি নিজেকে প্রাধান্য দেবো, কারো কাছে নিজেকে ছোট করবো না। এটা বুঝেছি, আমি যদি নিজেকে নিজে মূল্যায়ন না করি, অন্যরা করবে না। 
        <br /><br />
        আমি আমার নিজের জায়গায় সবসময় অনেস্ট ছিলাম আর আছি। তাই তোমার যদি কখনো মনে হয় আমি তোমাকে চিট করতে পারি বা অন্য কারো সাথে জড়াতে পারি, ডিরেক্ট আস্ক করবে। সেজন্য তোমার কাছে আমাকে যা দিতে হয় দেবো—আইডির পাসওয়ার্ড তো তোমাকে আগেই দিয়েছি। জাস্ট একটা রিকোয়েস্ট, কখনো কারো কাছে এটা বলো না যে আমি তোমাকে ঠকিয়েছি বা আমি খারাপ। আর একটা সাজেশন দিই তোমাকে: লাইফে কখনো এমন কাউকে অযথা আঘাত দিও না যে কোনো কারণ ছাড়াই তোমাকে ভালোবাসে। বেস্ট অফ লাক, রাগী স্যার। আল্লাহ হাফেজ।
      </p>
      <Link to="/" className="text-blue-400 underline mt-12 block font-bold">হোম পেজে ফিরে যান</Link>
    </div>
  </div>
);
// ফুটার কম্পোনেন্ট
const Footer = () => (
  <footer className="w-full py-8 mt-12 border-t border-gray-800 text-center text-gray-500">
    <p className="text-lg font-semibold text-pink-500">Happy 6th Month Anniversary!</p>
    <p className="text-sm mt-2 italic">Always be happy.</p>
    <p className="text-xs mt-4">© 2026 Naina's Feelings</p>
  </footer>
);
// মেইন অ্যাপ স্ট্রাকচার
export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/love" element={<LoveLetter />} />
            <Route path="/gifts" element={<Gifts />} />
            <Route path="/farewell" element={<Farewell />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}