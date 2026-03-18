import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-slate-50 selection:bg-brand-emerald-200">

      {/* 🚀 Navigation (Glassmorphism & Minimal) */}
      <header className="fixed top-0 z-50 w-full glass transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-emerald-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-brand-emerald-500/30">
              🌿
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-slate-900">อ่าวลึก เฟรช ฟาร์ม</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-brand-slate-600">
            <a href="#about" className="hover:text-brand-emerald-600 transition-colors py-2">ความเป็นมา</a>
            <a href="#products" className="hover:text-brand-emerald-600 transition-colors py-2">ฟาร์มของเรา</a>
            <a href="#partners" className="hover:text-brand-emerald-600 transition-colors py-2">สำหรับธุรกิจ</a>
            <Link href="/technology" className="hover:text-brand-emerald-600 transition-colors py-2">แผนธุรกิจ (Smart Farm)</Link>
          </nav>
          <a href="#contact" className="hidden md:flex px-6 py-2.5 bg-brand-slate-900 hover:bg-brand-slate-800 text-white rounded-full text-sm font-semibold transition-all shadow-md">
            ติดต่อเรา
          </a>
        </div>
      </header>

      <main className="flex-1 pt-20">

        {/* ✨ Hero Section: Huge Typography, Lots of Whitespace */}
        <section className="relative w-full pt-32 pb-40 overflow-hidden flex flex-col items-center text-center">
          <div className="container mx-auto px-6 relative z-10 max-w-5xl">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-brand-emerald-50 border border-brand-emerald-100 text-brand-emerald-700 text-sm font-medium mb-10 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-emerald-500"></span>
              </span>
              เก็บเกี่ยวสดใหม่ทุกเช้าจากกระบี่
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-brand-slate-900 mb-8 leading-[1.1]">
              สด สะอาด <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-500 to-teal-400">
                ส่งตรงจากฟาร์ม
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-brand-slate-600 max-w-2xl mx-auto mb-14 leading-relaxed font-light">
              สัมผัสความกรอบ อร่อย และปลอดภัย 100% กับผักสลัดไฮโดรโปนิกส์พรีเมียม ปลูกด้วยความใส่ใจในระบบปิด
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto px-12 py-5 bg-brand-emerald-500 hover:bg-brand-emerald-600 text-white rounded-full font-semibold text-lg transition-all shadow-xl shadow-brand-emerald-500/25 hover:shadow-brand-emerald-500/40 transform hover:-translate-y-1"
              >
                ดูสินค้าของเรา
              </a>
            </div>
          </div>

          {/* Abstract background blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full -z-10 opacity-40 pointer-events-none flex justify-center items-center">
            <div className="w-[30rem] h-[30rem] bg-brand-emerald-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 absolute left-0 top-0 animate-blob"></div>
            <div className="w-[30rem] h-[30rem] bg-teal-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 absolute right-0 bottom-0 animate-blob" style={{ animationDelay: '2s' }}></div>
          </div>
        </section>

        {/* 🍃 About Us: Minimal Cards floating on soft background */}
        <section id="about" className="py-32 bg-white relative">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mb-24">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6 tracking-tight">ปรัชญาของเรา</h2>
              <p className="text-brand-slate-600 text-xl font-light leading-relaxed">
                เราเชื่อว่าอาหารที่ดีเริ่มต้นจากวัตถุดิบที่ยอดเยี่ยม ฟาร์มของเราจึงมุ่งเน้นความยั่งยืน
                ความสะอาด และคุณภาพสูงสุดเพื่อผู้บริโภคในกระบี่
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { icon: "01", title: "ปลูกในระบบปิด", desc: "ควบคุมสภาพแวดล้อม ป้องกันแมลงศัตรูพืช 100% ไร้สารเคมีตกค้าง" },
                { icon: "02", title: "ตัดสดใหม่ทุกวัน", desc: "เก็บเกี่ยวผลผลิตตามออเดอร์ เพื่อให้คุณได้รับความสดและคุณค่าทางอาหารเต็มเปี่ยม" },
                { icon: "03", title: "ลด Food Miles", desc: "ฟาร์มตั้งอยู่ที่อ่าวลึกเหนือ เรามุ่งเป็นแหล่งอาหารท้องถิ่นที่ยั่งยืนของชาวกระบี่" },
              ].map((item, i) => (
                <div key={i} className="group p-12 rounded-[2.5rem] bg-brand-slate-50 hover:bg-white border border-transparent hover:border-brand-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-slate-200/50 hover:-translate-y-2">
                  <div className="text-brand-emerald-500 font-mono text-2xl font-bold mb-10 opacity-40 group-hover:opacity-100 transition-opacity">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-5">{item.title}</h3>
                  <p className="text-brand-slate-600 leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 🥗 Products: Clean Grid, focus on product */}
        <section id="products" className="py-32 bg-brand-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6 tracking-tight">ผักสลัดยอดนิยม</h2>
                <p className="text-brand-slate-600 text-xl font-light">ปลูกด้วยความพิถีพิถัน กรอบ อร่อย พร้อมส่งตรงถึงจานคุณ</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 text-center">
              {[
                { name: "กรีนโอ๊ค", en: "Green Oak", desc: "ใบหยิกสีเขียวอ่อน หวานกรอบ ทานง่าย", icon: "🌿" },
                { name: "เรดโอ๊ค", en: "Red Oak", desc: "ใบสีแดงอมม่วง รสชาติหวานนุ่ม สีสันน่าทาน", icon: "🥬" },
                { name: "คอส", en: "Cos", desc: "ใบเรียวยาว กรอบมาก เหมาะสำหรับซีซาร์สลัด", icon: "🥒" },
                { name: "บัตเตอร์เฮด", en: "Butterhead", desc: "ใบเรียงซ้อนกันคล้ายกุหลาบ นุ่ม", icon: "🥗" },
                { name: "ฟิลเลย์ ไอซ์เบิร์ก", en: "Frillice Iceberg", desc: "ใบหยิกฝอย กรอบมาก ฉ่ำน้ำ", icon: "🥦" }
              ].map((product, idx) => (
                <article key={idx} className="bg-white rounded-[2rem] p-10 hover:shadow-2xl hover:shadow-brand-slate-200/50 transition-all duration-500 group border border-transparent hover:border-brand-emerald-50">
                  <div className="text-6xl mb-8 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-sm">{product.icon}</div>
                  <h3 className="text-xl font-bold text-brand-slate-900 mb-2">{product.name}</h3>
                  <p className="text-xs font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">{product.en}</p>
                  <p className="text-brand-slate-500 font-light text-sm leading-relaxed">{product.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 🤝 B2B Partners: High contrast Dark Section */}
        <section id="partners" className="relative py-40 bg-brand-slate-900 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
            <div className="max-w-2xl text-center md:text-left flex-1">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight leading-[1.1]">
                สำหรับธุรกิจ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-400 to-teal-300">
                  Wholesale Partners
                </span>
              </h2>
              <p className="text-brand-slate-300 text-xl md:text-2xl mb-12 leading-relaxed font-light">
                ยกระดับเมนูอาหารของคุณด้วยผักสลัดสดใหม่จากฟาร์ม
                เรามีเรทราคาส่งพิเศษสำหรับร้านอาหาร คาเฟ่ และโรงแรมในจังหวัดกระบี่ พร้อมบริการจัดส่งสม่ำเสมอ
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-10 py-5 bg-brand-emerald-500 hover:bg-brand-emerald-400 text-white rounded-full font-semibold text-lg transition-colors shadow-lg shadow-brand-emerald-900/50"
              >
                ติดต่อขอรับราคาพิเศษ
              </a>
            </div>

            <div className="hidden md:flex flex-1 justify-end">
              <div className="w-72 h-72 bg-brand-emerald-900/40 rounded-full blur-3xl absolute right-20"></div>
              <div className="text-[200px] drop-shadow-2xl transform rotate-12 relative z-10">🥗</div>
            </div>
          </div>
        </section>

      </main>

      {/* 📍 Minimal Footer */}
      <footer id="contact" className="bg-white pt-24 pb-12 border-t border-brand-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 bg-brand-emerald-50 text-brand-emerald-600 rounded-xl flex items-center justify-center text-xl">🌿</div>
                <h3 className="text-3xl font-bold text-brand-slate-900 tracking-tight">อ่าวลึก เฟรช ฟาร์ม</h3>
              </div>
              <p className="text-brand-slate-500 max-w-sm leading-relaxed font-light mb-10 text-lg">
                ปลูกด้วยใจ ใส่ใจทุกขั้นตอน เพื่อมื้ออาหารที่สมบูรณ์แบบของคุณ
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-brand-slate-50 flex items-center justify-center text-brand-slate-600 hover:text-white hover:bg-[#1877F2] transition-all font-bold shadow-sm" title="Facebook">FB</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-brand-slate-50 flex items-center justify-center text-brand-slate-600 hover:text-white hover:bg-[#E4405F] transition-all font-bold shadow-sm" title="Instagram">IG</a>
                <a href="https://line.me/R/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-brand-slate-50 flex items-center justify-center text-brand-slate-600 hover:text-white hover:bg-[#00B900] transition-all font-bold shadow-sm" title="LINE">LN</a>
              </div>
            </div>

            <div className="space-y-6 md:pl-10">
              <h4 className="text-sm font-bold text-brand-slate-900 uppercase tracking-widest mb-8">ข้อมูลการติดต่อ</h4>

              {/* Google Maps Pin Link */}
              <a href="https://maps.google.com/?q=อ่าวลึกเหนือ+อำเภออ่าวลึก+จังหวัดกระบี่" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 text-brand-slate-600 font-light group hover:text-brand-emerald-600 transition-colors cursor-pointer block">
                <span className="text-xl mt-0.5 text-brand-slate-400 group-hover:text-brand-emerald-500 transition-colors">📍</span>
                <span className="leading-relaxed underline decoration-transparent group-hover:decoration-brand-emerald-500 underline-offset-4 transition-all transition-colors duration-300">
                  ตำบลอ่าวลึกเหนือ อำเภออ่าวลึก <br /> จังหวัดกระบี่ 81110 (แผนที่)
                </span>
              </a>

              {/* Click-to-call Phone Link */}
              <a href="tel:0928938956" className="flex items-center gap-4 text-brand-slate-600 font-light group hover:text-brand-emerald-600 transition-colors cursor-pointer block">
                <span className="text-xl text-brand-slate-400 group-hover:text-brand-emerald-500 transition-colors">📞</span>
                <span className="underline decoration-transparent group-hover:decoration-brand-emerald-500 underline-offset-4 transition-all transition-colors duration-300">
                  092-893-8956 (โทรเลย)
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-slate-100 text-sm text-brand-slate-400 font-light">
            <p>© {new Date().getFullYear()} Ao Luek Fresh Farm. All rights reserved.</p>
            <p className="mt-4 md:mt-0 font-medium">Elevated by Design</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
