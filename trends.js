// trends.js
// Module for detecting trending desk setup and IT gadget products in Thailand.

const TRENDING_PRODUCTS = [
  {
    keyword: "คีย์บอร์ดไร้สาย Mechanical Keyboard คุมโทน",
    category: "แต่งโต๊ะคอม & Gadget",
    suggestedProducts: [
      { name: "Keychron K2 V2 (Wireless)", price: "3,890 บาท", store: "Shopee/Lazada" },
      { name: "Royal Kludge RK61 (RGB)", price: "1,290 บาท", store: "Shopee" },
      { name: "Lofree Flow (Low Profile)", price: "4,990 บาท", store: "Lazada" }
    ],
    trendScore: 98,
    description: "คีย์บอร์ดกลไกไร้สายสำหรับแต่งโต๊ะคอมคุมโทน โดดเด่นทั้งดีไซน์และสัมผัสการพิมพ์งานที่ดีขึ้น"
  },
  {
    keyword: "โคมไฟแขวนหน้าจอคอม Screenbar จัดแสงถนอมสายตา",
    category: "ไฟตกแต่ง & สุขภาพ",
    suggestedProducts: [
      { name: "Xiaomi Mijia Screenbar", price: "1,290 บาท", store: "Shopee/Lazada" },
      { name: "Baseus Screen Hanging Light", price: "690 บาท", store: "Shopee" },
      { name: "BenQ ScreenBar Plus", price: "5,490 บาท", store: "Lazada" }
    ],
    trendScore: 95,
    description: "โคมไฟแขวนจอที่ช่วยเพิ่มแสงสว่างบนโต๊ะโดยไม่สะท้อนจอคอม ถนอมสายตาและช่วยจัดโต๊ะคอมให้ดูโปร"
  },
  {
    keyword: "แผ่นรองคีย์บอร์ด Felt Desk Mat สไตล์มินิมอล",
    category: "ของตกแต่งโต๊ะคอม",
    suggestedProducts: [
      { name: "แผ่นรองโต๊ะขนแกะ Felt Desk Mat", price: "290 บาท", store: "Shopee/Lazada" },
      { name: "แผ่นรองโต๊ะหนัง PU สองด้าน", price: "180 บาท", store: "Shopee" },
      { name: "Oakywood Felt Pad (พรีเมียม)", price: "1,890 บาท", store: "Lazada" }
    ],
    trendScore: 91,
    description: "แผ่นรองโต๊ะคอมขนาดใหญ่เปลี่ยนผิวโต๊ะธรรมดาให้ดูมีมิติ ป้องกันโต๊ะเป็นรอยและถ่ายรูปโต๊ะคอมสวยมาก"
  },
  {
    keyword: "ชั้นวางจอคอมพิวเตอร์ Monitor Riser ไม้แท้",
    category: "ของตกแต่งโต๊ะคอม",
    suggestedProducts: [
      { name: "ชั้นวางจอคอมไม้โอ๊คแท้", price: "1,290 บาท", store: "Shopee/Lazada" },
      { name: "ชั้นวางจอคอมไม้สนพร้อมลิ้นชัก", price: "590 บาท", store: "Shopee" },
      { name: "ชั้นวางจอคอมพลาสติก ABS พร้อมพอร์ต USB", price: "390 บาท", store: "Lazada" }
    ],
    trendScore: 88,
    description: "แท่นวางจอช่วยจัดระดับสายตา ป้องกันออฟฟิศซินโดรม และเพิ่มพื้นที่เก็บคีย์บอร์ดใต้จอคอม"
  },
  {
    keyword: "ขาตั้งจอคอมพิวเตอร์ Ergonomic Monitor Arm",
    category: "แต่งโต๊ะคอม & Gadget",
    suggestedProducts: [
      { name: "ขาตั้งจอคอม ERGOTEK Dual Arm", price: "1,590 บาท", store: "Shopee/Lazada" },
      { name: "Brateck Gas Spring Arm", price: "890 บาท", store: "Shopee" },
      { name: "Human Motion Pro (พรีเมียม)", price: "2,990 บาท", store: "Lazada" }
    ],
    trendScore: 93,
    description: "ขาตั้งจอระบบแก๊สสปริง ปรับหมุนจอได้อิสระ ช่วยเพิ่มพื้นที่ใช้สอยบนโต๊ะคอมให้โล่งสะอาดตา"
  },
  {
    keyword: "ไฟเส้นอัจฉริยะ RGB Ambient Light หลังจอคอม",
    category: "ไฟตกแต่ง & สุขภาพ",
    suggestedProducts: [
      { name: "Yeelight LED Lightstrip Pro", price: "1,190 บาท", store: "Shopee/Lazada" },
      { name: "Govee RGBIC Gaming Light", price: "2,490 บาท", store: "Lazada" },
      { name: "ไฟเส้น RGB USB แบบประหยัด", price: "120 บาท", store: "Shopee" }
    ],
    trendScore: 89,
    description: "สร้างบรรยากาศห้องทำงานหรือห้องเล่นเกมด้วยไฟหลังจอที่เปลี่ยนสีตามคอนเทนต์บนหน้าจอ"
  }
];

function getTrendingProducts() {
  return TRENDING_PRODUCTS.sort((a, b) => b.trendScore - a.trendScore);
}

function getRandomTrend() {
  const index = Math.floor(Math.random() * TRENDING_PRODUCTS.length);
  return TRENDING_PRODUCTS[index];
}

module.exports = {
  getTrendingProducts,
  getRandomTrend
};
