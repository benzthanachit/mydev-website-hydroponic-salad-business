# คู่มือการ Deploy เว็บไซต์บน Google Cloud Run

โปรเจกต์นี้ใช้ **Next.js** และสร้าง **Dockerfile** ไว้รองรับการทำงานแบบ Standalone (Production-ready) เรียบร้อยแล้ว ซึ่งสามารถนำไป Deploy บน **Google Cloud Run** ได้อย่างง่ายดาย

---

## 📋 ข้อกำหนดเบื้องต้น (Prerequisites)

1. สมัครใช้งานและสร้างบัญชี [Google Cloud Platform (GCP)](https://console.cloud.google.com/)
2. สร้าง Project บน GCP
3. เปิดใช้งาน API ที่จำเป็น (Billing Account ต้องเปิดใช้งานแล้ว)
   - **Cloud Run API**
   - **Cloud Build API**
   - **Artifact Registry API** (หรือ Container Registry)
4. ติดตั้งเครื่องมือ [Google Cloud CLI (gcloud)](https://cloud.google.com/sdk/docs/install) ลงในคอมพิวเตอร์ของคุณ

---

## 🚀 ขั้นตอนการ Deploy

### 1. ล็อกอินเข้าสู่ GCP และเลือก Project

เปิด Terminal (หรือ Command Prompt) ในโฟลเดอร์โปรเจกต์ (ที่มี `Dockerfile`) แล้วรันคำสั่งล็อกอิน:

```bash
# ล็อกอิน
gcloud auth login

# เลือก Project ที่สร้างไว้ (เปลี่ยน PROJECT_ID เป็นชื่อ Project ของคุณ)
gcloud config set project [PROJECT_ID]
```

### 2. (Optional) ระบุตัวแปรสภาพแวดล้อมทางฝั่ง Client (Next.js)

หากโปรเจกต์คุณมีการใช้ Environment Variables ที่นำหน้าด้วย `NEXT_PUBLIC_...` ซึ่งจำเป็นต้องใช้ในการ **Build** เพื่อให้โค้ดฝั่ง Client (Browser) อ่านค่าได้ คุณต้องส่งตัวแปรรูปแบบนี้เข้าไปในขั้นตอน Build Docker Image ด้วย

> **ข้อควรระวังสำคัญ:** สำหรับ Next.js ตัวแปร `NEXT_PUBLIC_*` ต้องถูก "ฝัง" ลงในโค้ด (Baked in) ตั้งแต่จังหวะรันคำสั่ง `next build`

หากต้องการให้ตัวแปร `NEXT_PUBLIC_...` ฝังเข้าไป คุณต้องแน่ใจว่าได้ระบุ `build-arg` หรือแก้ไขที่ Cloud Run deploy (ดูเพิ่มเติมในขั้นตอนที่ 3)

### 3. Build & Deploy ไปที่ Cloud Run (คำสั่งเดียว)

Google Cloud มีคำสั่งลัดที่จัดการให้ทั้งการ Build Docker Image (ผ่าน Cloud Build), นำไปเก็บใน Container Registry, และ Deploy ขึ้น Cloud Run อัตโนมัติ:

```bash
gcloud run deploy mydev-website \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --port 8080
```

**คำอธิบายพารามิเตอร์:**
- `mydev-website`: ชื่อ Service ของ Cloud Run (เปลี่ยนได้ตามต้องการ)
- `--source .`: บอกให้ Cloud Run ใช้ซอร์สโค้ดและ `Dockerfile` ภายในโฟลเดอร์ปัจจุบันไป Build
- `--region asia-southeast1`: เลือก Region (แนะนำให้เลือกใกล้กับกลุ่มผู้ใช้งาน เช่น Singapore: `asia-southeast1` หรือ Bangkok)
- `--allow-unauthenticated`: อนุญาตให้ทุกคนเข้าถึงเว็บไซต์ได้โดยไม่ต้องล็อกอิน (Public Access)
- `--port 8080`: สอดคล้องกับพอร์ต `8080` ที่กำหนดเปิด (EXPOSE) ไว้ใน `Dockerfile`

**(หากมี Environment Variables ตอน Build/Run)**

หากมีตัวแปร `NEXT_PUBLIC_API_URL` ที่ต้องใช้ตอน Build ให้เพิ่มพารามิเตอร์ `--set-build-env-vars` และหากมีตัวแปรความลับสำหรับฝั่ง Server ให้ใช้ `--set-env-vars`:

```bash
gcloud run deploy mydev-website \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-build-env-vars="NEXT_PUBLIC_API_URL=https://api.example.com" \
  --set-env-vars="DATABASE_URL=postgres://...,SECRET_KEY=12345"
```

---

## 🔄 การอัปเดตเว็บไซต์ (Redeploy)

เมื่อคุณแก้ไขโค้ดโปรเจกต์เสร็จสิ้นและต้องการอัปเดตเวอร์ชันใหม่ ให้รันคำสั่ง **Deploy เดิม (ในขั้นตอนที่ 3)** อีกครั้ง Cloud Run จะจัดการสร้าง Image ใหม่และเปลี่ยนทราฟฟิกไปยังเวอร์ชันใหม่ให้โดยไม่มีสายหลุด (Zero-downtime)

---

## 🛠️ โครงสร้าง Dockerfile ที่รองรับ (ตรวจสอบความพร้อม)

โปรเจกต์นี้มี `Dockerfile` ที่ยอดเยี่ยมสำหรับการทำ Next.js แบบ **Standalone Built** ซึ่งรองรับ Cloud Run ได้ดีมาก (เบาและเร็ว)
จุดสังเกตสำคัญใน `Dockerfile` ที่เตรียมไว้คือ:

1. เป็น **Multi-stage build** (`base`, `deps`, `builder`, `runner`) ทำให้ Image สุดท้ายมีขนาดเล็ก
2. มีคำสั่ง `ENV PORT 8080` และ `EXPOSE 8080` (Cloud Run แนะนำให้รอรับ Request ที่ Port 8080 เป็นค่าเริ่มต้น)
3. รันด้วย User ที่ไม่ใช่ Root (`USER nextjs`) เพื่อความปลอดภัยสูง
4. รองรับรูปแบบ `next build` แบบ [Standalone](https://nextjs.org/docs/advanced-features/output-file-tracing) (ต้องตรวจสอบให้แน่ใจว่าในไฟล์ `next.config.ts` เปิดการใช้งาน `output: 'standalone'` ไว้)

```typescript
// ตัวอย่างใน next.config.ts ต้องตั้งค่าดังนี้
const nextConfig = {
  output: 'standalone',
  // การตั้งค่าอื่นๆ...
};

export default nextConfig;
```

---

## 🌐 การผูกโดเมนส่วนตัว (Custom Domain)

หลังจาก Deploy สำเร็จ Cloud Run จะให้ URL เริ่มต้นแบบยาว ๆ (เช่น `https://mydev-website-xxx-as.a.run.app`) เมื่อคุณต้องการเปิดใช้งานอย่างเป็นทางการ สามารถทำได้ผ่านหน้า Console ของ Cloud Run:

1. เข้าหน้า [Cloud Run Console](https://console.cloud.google.com/run) เลือก Service ของคุณ
2. ไปที่แถบ **Integrations**
3. เลือก **Add Integration** > **Custom Domains**
4. ทำตามขั้นตอนเพื่อชี้ DNS (โดยปกติจะเป็นการสร้าง A Records/AAAA Records หรือไปผูกใน Cloud DNS หากใช้ร่วมกับ Google Domains/Cloudflare)
