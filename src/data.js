// Names, sizes and prices as listed on katdarefoods.in on 15 Dec 2026.
export const STORE = 'https://www.katdarefoods.in'
const p = (id, handle, mr, en, size, price, extra = {}) => ({ id, handle, mr, en, size, price, ...extra })

// First item sits in the centre bowl, the rest go round the ring.
export const DABBA = [
  p('a1', 'a-1-kanda-lasun-masala', 'ए-वन कांदा लसूण मसाला', 'A-1 Kanda Lasun Masala', '1 kg', 465,
    { short: ['कांदा लसूण', 'Kanda lasun'], powder: [176, 34, 18], bg: '#6B0A1A', ink: '#fff', use: ['रस्सा, उसळ आणि पिठल्यासाठी. एक चमचा पुरेसा.', 'For rassa, usal and pithla. One spoon is enough.'] }),
  p('halad', 'special-halad-powder', 'स्पेशल हळद पावडर', 'Special Turmeric Powder', '500 g', 318,
    { short: ['हळद', 'Turmeric'], powder: [236, 160, 8], bg: '#86194F', ink: '#fff', use: ['फोडणीपासून हळदीच्या दुधापर्यंत, रोजची.', 'From the tadka to haldi milk, every day.'] }),
  p('goda', 'goda-masala', 'गोडा मसाला', 'Goda Masala', '500 g', 298,
    { short: ['गोडा', 'Goda'], powder: [84, 48, 28], bg: '#FFBE0B', ink: '#3A0714', use: ['आमटी, भरली वांगी आणि मसालेभातासाठी.', 'For amti, stuffed brinjal and masale bhaat.'] }),
  p('misal', 'misal-masala', 'मिसळ मसाला', 'Misal Masala', '200 g', 160,
    { short: ['मिसळ', 'Misal'], powder: [204, 72, 20], bg: '#1D6B45', ink: '#fff', use: ['तर्रीदार मिसळ, रविवारी सकाळी.', 'Misal with a proper tarri, on a Sunday morning.'] }),
  p('metkut', 'metkut', 'मेतकूट', 'Metkut', '100 g', 55,
    { short: ['मेतकूट', 'Metkut'], powder: [222, 184, 98], bg: '#C4261D', ink: '#fff', use: ['गरम मऊ भात, तूप आणि मेतकूट.', 'Hot soft rice, ghee and metkut.'] }),
  p('karala', 'karala-chutney', 'कारळा चटणी', 'Niger Seed Chutney', '100 g', 50,
    { short: ['कारळा', 'Karala'], powder: [52, 48, 50], bg: '#1C4E94', ink: '#fff', use: ['भाकरी, तेल आणि कारळ्याची चटणी.', 'With bhakri and a little oil.'] }),
  p('garam', 'garam-masala', 'गरम मसाला', 'Garam Masala', '200 g', 165,
    { short: ['गरम', 'Garam'], powder: [128, 74, 34], bg: '#F08A24', ink: '#3A0714', use: ['शेवटी अर्धा चमचा, झाकण ठेवा.', 'Half a spoon at the end, then cover the pot.'] }),
]
export const SHELF = [
  p('mejwani', 'katdare-mejwani-combo-for-gifting', 'मेजवानी गिफ्ट कॉम्बो', 'Mejwani Gift Combo', '', 620, { big: 1 }),
  p('mango', 'mango-pickle', 'आंबा लोणचे', 'Mango Pickle', '500 g', 140),
  p('upwas', 'upwas-combo', 'उपवास कॉम्बो', 'Upwas Combo', '1350 g', 499, { big: 1 }),
  p('modak', 'modak-peeth', 'मोदक पीठ', 'Modak Flour', '500 g', 100),
  p('daily', 'daily-essential-combo', 'डेली इसेन्शियल कॉम्बो', 'Daily Essential Combo', '600 g', 299, { big: 1 }),
  p('lemon', 'lemon-pickle', 'लिंबू लोणचे', 'Lemon Pickle', '200 g', 68),
]
export const ALL = Object.fromEntries([...DABBA, ...SHELF].map(x => [x.id, x]))
// Live store offers
export const OFFERS = [
  { at: 199, mr: 'फ्री डिलिव्हरी', en: 'Free delivery' },
  { at: 2000, mr: '१०% सूट', en: '10% off' },
  { at: 4000, mr: '२०% सूट', en: '20% off' },
]
