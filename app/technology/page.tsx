import React from 'react';
import { Cpu, Cloud, Database, Layers, LineChart, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SmartFarmTechnologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-slate-50 selection:bg-brand-emerald-200 font-sans">
      
      {/* Navigation (Glassmorphism & Minimal) */}
      <header className="fixed top-0 z-50 w-full glass transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-emerald-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-brand-emerald-500/30 group-hover:bg-brand-emerald-600 transition-colors">
              🌿
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-slate-900 group-hover:text-brand-emerald-600 transition-colors">อ่าวลึก เฟรช ฟาร์ม</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white border border-brand-slate-200 hover:border-brand-emerald-300 hover:bg-brand-emerald-50 text-brand-slate-700 hover:text-brand-emerald-700 rounded-full text-sm font-semibold transition-all shadow-sm">
              <ArrowLeft size={16} />
              กลับสู่หน้าหลัก
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-20">
        {/* 1. Hero Header */}
        <section className="relative bg-brand-slate-900 text-white py-24 lg:py-36 overflow-hidden">
          {/* Abstract background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-brand-emerald-400 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-teal-400 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-slate-800 text-brand-emerald-300 text-sm font-medium tracking-wide mb-8 border border-brand-slate-700 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-emerald-500"></span>
              </span>
              SMART FARM DATA ARCHITECTURE
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight">
              ระบบจัดการข้อมูล <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-400 to-teal-300">ฟาร์มอัจฉริยะ</span>
            </h1>
            <p className="text-lg md:text-2xl text-brand-slate-300 leading-relaxed font-light">
              ระบบ Smart Farm ของเราไม่ได้มีแค่การตั้งเวลารดน้ำอัตโนมัติ แต่ขับเคลื่อนด้วย <strong className="text-white font-semibold">Data-Driven Farming</strong> โดยมีการเก็บข้อมูลสภาพแวดล้อมจริงจากหน้าฟาร์ม ส่งตรงขึ้นระบบ Cloud เพื่อวิเคราะห์และควบคุมคุณภาพผักสลัดทุกต้นให้ได้มาตรฐานสูงสุด
            </p>
          </div>
        </section>

        {/* 2. Architecture Flow */}
        <section className="py-32 bg-white relative">
          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6 tracking-tight">5 Phases of Data Architecture</h2>
              <p className="text-brand-slate-600 text-xl font-light max-w-3xl mx-auto leading-relaxed">
                โครงสร้างระบบข้อมูลที่ออกแบบมาเพื่อการควบคุมคุณภาพอย่างสมบูรณ์แบบตั้งแต่ฟาร์มจนถึงมือคุณ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Phase 1 */}
              <div className="bg-brand-slate-50 justify-between flex flex-col rounded-[2.5rem] p-10 border border-transparent hover:border-brand-emerald-100 shadow-lg shadow-brand-slate-200/50 hover:shadow-2xl hover:shadow-brand-slate-200/70 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-brand-slate-900 pointer-events-none">
                  <Cpu size={140} />
                </div>
                <div>
                  <div className="w-16 h-16 bg-white text-brand-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-brand-slate-100 group-hover:bg-brand-emerald-500 group-hover:text-white transition-colors duration-500">
                    <Cpu size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-3">Phase 1: IoT & Edge</h3>
                  <p className="text-sm font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">เก็บข้อมูลหน้าฟาร์ม</p>
                  <p className="text-brand-slate-600 text-base font-light leading-relaxed mb-8">
                    หัวใจหลักของการเก็บข้อมูลคือ Microcontroller ที่ติดตั้งไว้ที่โต๊ะปลูก ทำหน้าที่อ่านค่าจากเซ็นเซอร์ต่างๆ ตลอด 24 ชั่วโมง
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Sensors:</strong> pH Sensor, EC Sensor, Temp & Humidity, Water Level</span>
                  </li>
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Edge Processing:</strong> สคริปต์สั่งบอร์ดอ่านค่าทุกๆ 15 นาที แพ็กเป็น JSON ส่งขึ้น Cloud</span>
                  </li>
                </ul>
              </div>

              {/* Phase 2 */}
              <div className="bg-brand-slate-50 justify-between flex flex-col rounded-[2.5rem] p-10 border border-transparent hover:border-brand-emerald-100 shadow-lg shadow-brand-slate-200/50 hover:shadow-2xl hover:shadow-brand-slate-200/70 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-brand-slate-900 pointer-events-none">
                  <Cloud size={140} />
                </div>
                <div>
                  <div className="w-16 h-16 bg-white text-brand-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-brand-slate-100 group-hover:bg-brand-emerald-500 group-hover:text-white transition-colors duration-500">
                    <Cloud size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-3">Phase 2: Ingestion</h3>
                  <p className="text-sm font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">รับข้อมูลเข้าสู่ Cloud</p>
                  <p className="text-brand-slate-600 text-base font-light leading-relaxed mb-8">
                    เพื่อให้ระบบรองรับการขยายตัวและดูแลรักษาง่าย เราใช้บริการของ Google Cloud Platform (GCP)
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Endpoint:</strong> สร้าง REST API เล็กๆ นำไป Deploy บน Cloud Run คอยรับ Payload</span>
                  </li>
                </ul>
              </div>

              {/* Phase 3 */}
              <div className="bg-brand-slate-50 justify-between flex flex-col rounded-[2.5rem] p-10 border border-transparent hover:border-brand-emerald-100 shadow-lg shadow-brand-slate-200/50 hover:shadow-2xl hover:shadow-brand-slate-200/70 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-brand-slate-900 pointer-events-none">
                  <Database size={140} />
                </div>
                <div>
                  <div className="w-16 h-16 bg-white text-brand-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-brand-slate-100 group-hover:bg-brand-emerald-500 group-hover:text-white transition-colors duration-500">
                    <Database size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-3">Phase 3: Storage & DW</h3>
                  <p className="text-sm font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">การจัดเก็บข้อมูล</p>
                  <p className="text-brand-slate-600 text-base font-light leading-relaxed mb-8">
                    ข้อมูลดิบที่ได้มาจะต้องถูกเก็บอย่างเป็นระบบ รองรับการวิเคราะห์ Big Data ในอนาคต
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Op Database:</strong> ใช้ PostgreSQL เป็นฐานข้อมูลหลักสำหรับ Time-Series Records</span>
                  </li>
                </ul>
              </div>

              {/* Phase 4 */}
              <div className="bg-brand-slate-50 justify-between flex flex-col rounded-[2.5rem] p-10 border border-transparent hover:border-brand-emerald-100 shadow-lg shadow-brand-slate-200/50 hover:shadow-2xl hover:shadow-brand-slate-200/70 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group lg:col-start-1 lg:col-end-3 xl:col-auto">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-brand-slate-900 pointer-events-none">
                  <Layers size={140} />
                </div>
                <div>
                  <div className="w-16 h-16 bg-white text-brand-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-brand-slate-100 group-hover:bg-brand-emerald-500 group-hover:text-white transition-colors duration-500">
                    <Layers size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-3">Phase 4: Transformation</h3>
                  <p className="text-sm font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">การแปลงข้อมูล</p>
                  <p className="text-brand-slate-600 text-base font-light leading-relaxed mb-8">
                    ข้อมูลดิบที่ส่งมามหาศาลต้องถูกนำมาคลีนและจัดรูปแบบ
                  </p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">dbt (data build tool):</strong> ช่วยจัดการแปลงข้อมูล คลีน หาค่าเฉลี่ยรายชั่วโมง ติดตามอายุผัก</span>
                  </li>
                </ul>
              </div>

              {/* Phase 5 */}
              <div className="bg-brand-slate-50 justify-between flex flex-col rounded-[2.5rem] p-10 border border-transparent hover:border-brand-emerald-100 shadow-lg shadow-brand-slate-200/50 hover:shadow-2xl hover:shadow-brand-slate-200/70 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group lg:col-span-1 xl:col-auto xl:col-span-2 lg:col-end-4 xl:col-end-auto">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-brand-slate-900 pointer-events-none">
                  <LineChart size={140} />
                </div>
                <div>
                  <div className="w-16 h-16 bg-white text-brand-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-brand-slate-100 group-hover:bg-brand-emerald-500 group-hover:text-white transition-colors duration-500">
                    <LineChart size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-slate-900 mb-3">Phase 5: Presentation</h3>
                  <p className="text-sm font-bold text-brand-emerald-500 uppercase tracking-widest mb-5">แสดงผล & การแจ้งเตือน</p>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Dashboard:</strong> ดึงข้อมูลที่ผ่าน dbt มาแสดงผลวิเคราะห์การเติบโต</span>
                  </li>
                  <li className="flex items-start text-sm text-brand-slate-600 font-light">
                    <div className="min-w-2 h-2 rounded-full bg-brand-emerald-400 mt-1.5 mr-3 shadow-sm shadow-brand-emerald-400/50"></div>
                    <span><strong className="font-semibold text-brand-slate-900">Alert System:</strong> ยิง Notification เข้า LINE แจ้งเตือนอุณหภูมิหรือค่า EC ผิดปกติแบบ Real-time</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. B2B Benefits */}
        <section className="py-32 bg-brand-slate-900 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-emerald-900/20 to-transparent"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-brand-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="container mx-auto px-6 max-w-6xl relative z-10">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/3">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-[1.1]">ประโยชน์ที่ลูกค้า <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-400 to-teal-300">B2B</span> จะได้รับ</h2>
                <div className="w-20 h-1.5 bg-brand-emerald-500 rounded-full mb-8"></div>
                <p className="text-brand-slate-300 text-xl font-light leading-relaxed">
                  ยกระดับความเชื่อมั่นทางธุรกิจด้วยข้อมูลที่แม่นยำและการควบคุมคุณภาพที่ตรวจสอบได้อย่างโปร่งใส
                </p>
              </div>
              
              <div className="md:w-2/3 grid gap-8 md:grid-cols-2">
                <div className="bg-brand-slate-800/50 backdrop-blur-md border border-brand-slate-700/50 p-8 rounded-[2rem] hover:bg-brand-slate-800 hover:border-brand-slate-600 transition-all duration-300 group">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-brand-emerald-500/10 text-brand-emerald-400 group-hover:scale-110 group-hover:bg-brand-emerald-500 group-hover:text-white transition-all duration-300">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">1. คุณภาพคงที่</h4>
                  <p className="text-brand-slate-300 font-light leading-relaxed">
                    ควบคุมค่า pH และ EC ด้วย Data ทำให้ผักทุกรอบรสชาติเหมือนเดิม กรอบ ไม่ขม วางใจได้ในทุกออเดอร์
                  </p>
                </div>
                
                <div className="bg-brand-slate-800/50 backdrop-blur-md border border-brand-slate-700/50 p-8 rounded-[2rem] hover:bg-brand-slate-800 hover:border-brand-slate-600 transition-all duration-300 group">
                  <div className="mb-6 inline-flex p-4 rounded-xl bg-brand-emerald-500/10 text-brand-emerald-400 group-hover:scale-110 group-hover:bg-brand-emerald-500 group-hover:text-white transition-all duration-300">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">2. ตรวจสอบย้อนหลังได้</h4>
                  <p className="text-brand-slate-300 font-light leading-relaxed">
                    รู้ได้เลยว่าผักสลัดล็อตที่ส่งไป ปลูกในช่วงอุณหภูมิเท่าไหร่ และดูแลอย่างไร โปร่งใสทุกขั้นตอนการผลิต
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Call to Action (CTA) */}
        <section className="py-32 bg-brand-emerald-50">
          <div className="container mx-auto px-6 text-center max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-slate-900 mb-8 tracking-tight">สนใจเป็นพาร์ทเนอร์กับเรา?</h2>
            <p className="text-xl text-brand-slate-600 font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              ติดต่อเราวันนี้เพื่อรับข้อเสนอพิเศษและร่วมสร้างมาตรฐานใหม่ในวงการผักสลัดไฮโดรโปนิกส์ สำหรับธุรกิจของคุณ
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
              <Link href="/#contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-emerald-500 hover:bg-brand-emerald-600 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all shadow-xl shadow-brand-emerald-500/25 hover:shadow-brand-emerald-500/40 transform hover:-translate-y-1 group">
                ติดต่อฟาร์ม
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link href="/" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-brand-slate-50 text-brand-slate-900 border border-brand-slate-200 hover:border-brand-slate-300 px-10 py-5 rounded-full font-semibold text-lg transition-all shadow-sm group">
                <ArrowLeft className="group-hover:-translate-x-1 transition-transform text-brand-slate-400 group-hover:text-brand-emerald-500" size={20} />
                กลับสู่หน้าหลัก
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-white pt-16 pb-8 border-t border-brand-slate-100">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-8 bg-brand-emerald-50 text-brand-emerald-600 rounded-lg flex items-center justify-center">🌿</div>
            <h3 className="text-2xl font-bold text-brand-slate-900 tracking-tight">อ่าวลึก เฟรช ฟาร์ม</h3>
          </div>
          <p className="text-brand-slate-500 font-light mb-8 max-w-md mx-auto">ปลูกด้วยใจ ใส่ใจทุกขั้นตอน ขับเคลื่อนด้วยข้อมูลเพื่อให้ได้ผลผลิตที่ดีที่สุด</p>
          <div className="pt-8 border-t border-brand-slate-100 text-sm text-brand-slate-400 font-light flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Ao Luek Fresh Farm. All rights reserved.</p>
            <p className="font-medium">Elevated by Design</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
