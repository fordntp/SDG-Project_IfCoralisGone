# ถ้าปะการังหายไป (If Coral Is Gone)

เว็บไซต์สื่อการเรียนรู้เรื่องความสำคัญของแนวปะการัง สาเหตุที่ปะการังถูกทำลาย และวิธีช่วยกันอนุรักษ์ ผ่านภาพวาดและมินิเกมแบบโต้ตอบ (โปรเจค SDG)

🌊 https://ifcoralisgone.netlify.app

## เนื้อหา

| หน้า | รายละเอียด |
|---|---|
| `index.html` | หน้าหลักสำหรับนักท่องเที่ยว: รู้จักปะการัง, ดำน้ำจำลอง 6 การตัดสินใจ, เช็คลิสต์ก่อนไปทะเล, คู่มือดูปะการัง |
| `story.html` | เว็บต้นฉบับ: เรื่องเล่าภาพวาดแบบเลื่อนชม |
| `game1.html` – `game8.html` | มินิเกม 8 เกม: อวน, ลอบ, ฉมวก, ระเบิดปลา, สมอเรือ, ขยะ, ตีนกบ, เก็บหอย |
| `quiz.html` | แบบทดสอบ 10 ข้อ |
| `touristConserve.html`, `fisherConserve.html` | ข้อปฏิบัติสำหรับนักท่องเที่ยว / ชาวประมงและนักเดินเรือ |

## โครงสร้างโค้ด

- `index.html` + `assets/site.css` + `assets/site.js`: หน้าหลัก ออกแบบสำหรับมือถือก่อน ไม่ใช้ไลบรารีและไม่ต้อง build
  - สีและขนาดกำหนดเป็นตัวแปร (token) ไว้ต้น `site.css`
  - ข้อมูลของเกมดำน้ำจำลองอยู่ใน `STEPS` ใน `site.js` (ข้อความ, ปะการังที่เสียหาย, สัตว์ที่ปรากฏ)
  - ภาพใน `assets/img/` ย่อขนาดแล้ว มีไฟล์ `-sm` สำหรับจอเล็ก (ใช้ผ่าน `srcset`)
- `styles.css`: สไตล์ของ `story.html`
- `game.css`, `game.js`: สไตล์และสคริปต์ที่ใช้ร่วมกันในเกมทั้ง 8
- `_headers`: การตั้งค่า cache สำหรับ Netlify

เป็นเว็บแบบ static ไม่ต้อง build: เปิดผ่านเว็บเซิร์ฟเวอร์ใดก็ได้ เช่น `python3 -m http.server`

## แหล่งอ้างอิงข้อมูล (ตรวจสอบเมื่อ ธ.ค. 2569)

| ข้อมูลในเว็บ | แหล่งอ้างอิง |
|---|---|
| แนวปะการังในไทยประมาณ 149,000 ไร่ (สำรวจปี 2564) | [กรมประชาสัมพันธ์](https://prd.go.th/main/article/aa5b81d2-9615-427f-9745-e9a86b8c1c85), [ชุดข้อมูล ทช.](https://gdcc.data.go.th/en/dataset/dmcr_1001_02) |
| โลกสูญเสียปะการัง ~14% ระหว่างปี 2552–2561 | [GCRMN Status of Coral Reefs of the World 2020 (UNEP)](https://www.unep.org/news-and-stories/press-release/rising-sea-surface-temperatures-driving-loss-14-percent-corals-2009) |
| ฟอกขาวปี 2553 ที่หมู่เกาะสุรินทร์ ฟื้นตัวราว 13 ปี | [เดลินิวส์](https://www.dailynews.co.th/news/6004267/) |
| ฟื้นตัวหลังฟอกขาวราว 10–15 ปี หากไม่ถูกรบกวนซ้ำ | [JCU](https://jcu.edu.au/news/releases/2019/february/how-long-does-it-take-coral-reefs-to-recover-from-bleaching), [Coral Reefs (2019)](https://link.springer.com/article/10.1007%2Fs00338-019-01831-7) |
| แนวปะการัง <1% ของพื้นทะเล แต่เป็นที่อยู่ของสัตว์ทะเล ≥25%; ผู้คน ~500 ล้านคนพึ่งพา | [UNEP](https://www.unep.org/coral-reefs), [NOAA](https://oceanservice.noaa.gov/education/tutorial_corals/coral07_importance.html) |
| Great Barrier Reef ยาว ~2,300 กม. มีแนวปะการัง ~2,900 แนว | [GBRMPA](https://www.gbrmpa.gov.au/learn/reef-facts) |
| สัตว์คล้ายปะการังปรากฏในยุคแคมเบรียน | [UCMP Berkeley](https://ucmp.berkeley.edu/cnidaria/anthozoafr.html) |
| ปะการังพิลลาร์สูงได้ถึง ~3 ม. | [Coralpedia](https://coralpedia.bio.warwick.ac.uk/en/corals/dendrogyra_cylindrus) |
| ปะการังวางไข่ 2–4 ชม. หลังพระอาทิตย์ตก ไม่กี่คืนหลังจันทร์เต็มดวง | [GBRMPA: Coral spawning](https://www.gbrmpa.gov.au/learn/coral-spawning-101) |
| ปะการังเห็ดมีก้านยึดเฉพาะตอนเล็ก แล้วหลุดออกมาอยู่อิสระ | [Coral Reefs (2011)](https://link.springer.com/doi/10.1007/s00338-011-0784-9) |

ข้อความที่ถูกเอาออกเพราะไม่ถูกต้องหรือหาแหล่งอ้างอิงไม่ได้: "ปะการังช่วยกักเก็บคาร์บอน" (การสร้างหินปูนของปะการังปล่อย CO₂ ออกมา: [UNESCO Ocean Literacy](https://oceanliteracy.unesco.org/news/ocean-misconceptions-carbon-sink)), "เกาะสุรินทร์เหนือปะการังตาย 99.9%", "ฟื้นฟู 25–30 ปี", ตัวเลขพื้นที่ 96,357 ไร่ (ข้อมูลเก่า)

ข้อความในรูปภาพ (`ข้อความ/t1–t20`) ยังไม่ได้ตรวจ เพราะแก้ไขต้องวาดรูปใหม่
