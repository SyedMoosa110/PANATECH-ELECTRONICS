export type Item = { id:string; title:string; category:string; shortSpec:string; imageSlot:string; inquiryMessage:string; price:string; verified:boolean }
// Stock photos (Pexels). Apni photo lagane ke liye public/photos/ mein rakh kar path likhein.
const px=(id:number,slug='')=>`https://images.pexels.com/photos/${id}/${slug?slug+'.jpeg':`pexels-photo-${id}.jpeg`}?auto=compress&cs=tinysrgb&w=1400`
const inverter=px(17842843,'free-photo-of-a-man-maintaining-an-inverter')
const equipment=px(17842834,'free-photo-of-man-in-hard-hat-and-eyeglasses-working-with-electric-equipment')
export const PHOTOS: Record<string,string> = {
  hero:px(9875408), about:px(9875441), band:px(9875409),
  'energy-products':px(9875404), installation:px(9875448), maintenance:px(257736), engineering:equipment,
  solar:px(9875409), inverters:inverter, ups:px(442150), stabilizers:px(5767595), generator:px(10130749),
  'install-1':px(9875448), 'install-2':px(10130754), 'repair-1':px(257736), shop:inverter,
}

export const BRAND = {
  name: 'PANATECH ELECTRONICS', short: 'PANATECH', logo: '', // logo path
  heroLines: ['Panatech','Electronics'],
  tagline: 'Energy products, engineering, installation, maintenance, sales and service in Karachi.',
  about: 'Panatech Electronics/MRB works in energy products and engineering, with installation, maintenance, sales and service.',
}
export const CONTACT = {
  phone: '+92 300 2277566', whatsapp: '923002277566', // Confirm: is number par WhatsApp hai?
  email: 'epanatech@gmail.com',
  address: 'Buffer Zone, behind DC Office, Karachi, Pakistan',
  hours: '', // Page se nahi mile
  facebook: 'https://www.facebook.com/panatechelectronics/',
}
// Directory (Jamals) se: website par tab tak nahi dikhte jab tak confirm na hon
export const UNVERIFIED = { landline: '021-36972033', address: 'S-15 (ya Office #16), KDA Centre View Apartment, 15-A/1', websites: ['www.pantech.com.pk','www.panatech.pk'] }

export const waLink = (message:string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`

const item = (id:string,title:string,category:string,shortSpec:string,verified=true):Item => ({
  id,title,category,shortSpec,verified,imageSlot:id,price:'Price on Request',
  inquiryMessage:`Assalam o alaikum, mujhe ${title} ke bare mein quotation chahiye.` })

export const ITEMS: Item[] = [
  item('energy-products','Energy products','Sales','Ask for available models and specifications.'),
  item('installation','Installation','Services','Share your site details for a quotation.'),
  item('maintenance','Maintenance','Services','Tell us which equipment needs attention.'),
  item('engineering','Engineering','Services','Discuss your energy project requirements.'),
  item('solar','Solar power equipment','Solar','Contact for current options.',false),
  item('inverters','Inverters','Power backup','Capacity and brand on inquiry.',false),
  item('ups','UPS','Power backup','Capacity and brand on inquiry.',false),
  item('stabilizers','Voltage stabilizers','Electrical','Rating on inquiry.',false),
  item('generator','Generator servicing and repair','Repair','Share the generator model and fault.',false),
]
export const STEPS = [
  ['Choose','Pick a product or service from the catalog.'],
  ['Message us','Open the ready-made WhatsApp inquiry.'],
  ['Get a quote','Ask about price and availability.'],
]
export const PROOF = [
  { id:'install-1', label:'Solar panel handling' },
  { id:'install-2', label:'Electrical line work' },
  { id:'repair-1', label:'Circuit breaker work' },
  { id:'shop', label:'Inverter maintenance' },
]
