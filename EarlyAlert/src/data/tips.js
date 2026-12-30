import { SYMPTOM_BY_KEY } from './symptoms.js'

export const TIPS = [
  {
    group: 'emergency',
    title: 'Breathing & emergency',
    severity: 'emergency',
    symptoms: ['Breathing difficulty'],
    text: 'Get medical help now. Call 112.',
    bullets: [
      'Seek immediate medical attention at the nearest hospital.',
      'Call emergency services on 112.',
    ],
  },
  {
    group: 'fever',
    title: 'Fever, body pain & headache',
    severity: 'standard',
    symptoms: ['Fever', 'Body pain', 'Headache'],
    text: 'Rest and drink fluids. See a doctor if fever is high or lasts over 2 days. Use mosquito nets and remove standing water. Avoid aspirin and ibuprofen unless a doctor advises.',
    bullets: [
      'Rest and drink plenty of fluids.',
      'See a doctor if fever is high or lasts over 2 days.',
      'Use mosquito nets and remove standing water nearby.',
      'Avoid aspirin and ibuprofen unless a doctor advises.',
    ],
  },
  {
    group: 'respiratory',
    title: 'Cough, cold & sore throat',
    severity: 'standard',
    symptoms: ['Cough', 'Cold', 'Sore throat'],
    text: 'Cover coughs, wash hands, wear a mask around others, stay home if unwell.',
    bullets: [
      'Cover coughs and sneezes with a tissue or elbow.',
      'Wash hands often with soap and water.',
      'Wear a mask around others and stay home if unwell.',
    ],
  },
  {
    group: 'stomach',
    title: 'Vomiting & loose motions',
    severity: 'standard',
    symptoms: ['Vomiting', 'Loose motions'],
    text: 'Drink safe water and ORS. See a doctor if you cannot keep fluids down or see blood.',
    bullets: [
      'Drink safe, clean water and ORS regularly.',
      'See a doctor if you cannot keep fluids down or see blood.',
    ],
  },
  {
    group: 'skin',
    title: 'Rash & skin symptoms',
    severity: 'standard',
    symptoms: ['Rash'],
    text: 'Do not share towels. Get a rash checked, especially with fever.',
    bullets: [
      'Do not share towels or personal items.',
      'Get a rash checked by a doctor, especially with fever.',
    ],
  },
]

export const TIP_BY_GROUP = Object.fromEntries(
  TIPS.map((tip) => [tip.group, tip]),
)

export function getTipsForTopSymptoms(symptomEntries, limit = 3) {
  const seen = new Set()
  const matched = []

  for (const [key] of symptomEntries.slice(0, limit)) {
    const symptom = SYMPTOM_BY_KEY[key]
    if (!symptom || seen.has(symptom.tipGroup)) continue
    const tip = TIP_BY_GROUP[symptom.tipGroup]
    if (tip) {
      seen.add(symptom.tipGroup)
      matched.push(tip)
    }
  }

  return matched
}
