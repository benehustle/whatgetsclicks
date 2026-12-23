export const categories = [
  ['Job seekers & careers', 'jobs', 'job vacancies', 'careers', 'salary', 'salaries', 'internship', 'hiring near me'],
  ['Free / DIY / templates', 'diy', 'do it yourself', 'free download', 'free template', 'free templates'],
  ['Research & definitions', 'definition', 'meaning', 'wikipedia', 'what is', 'examples of'],
  ['Cheap / discount hunters', 'cheap', 'cheapest', 'discount code', 'coupon', 'promo code'],
  ['Competitors & reviews', 'reviews', 'review', 'alternatives to', 'versus', 'vs'],
  ['Education & students', 'course', 'courses', 'certification exam', 'student assignment', 'study notes']
]

// Each preset adds specialist queries in the same order as the categories.
type Preset = [string,string,string,string,string,string]
export const presets: Record<string,Preset> = {
  'Local Trades & Home Services': ['apprenticeship','repair tutorial','wiring diagram','cheap parts','contractor reviews','trade school'],
  'B2B & SaaS': ['graduate programme','open source','white paper','lifetime deal','software comparison','student licence'],
  'Ecommerce & Retail': ['retail vacancies','free samples','product manual','clearance sale','unboxing','student discount'],
  'Healthcare & Clinics': ['medical receptionist jobs','home remedies','symptom checker','discount voucher','doctor ratings','clinical placement'],
  'Legal & Professional Services': ['paralegal jobs','sample contract','case law','low cost advice','lawyer ratings','law school'],
  'Insurance & Financial': ['agent recruitment','policy template','glossary','discount insurance','broker ratings','licensing exam'],
  'Real Estate & Property': ['agent vacancies','tenancy template','property records','bargain homes','agent reviews','real estate course']
}
