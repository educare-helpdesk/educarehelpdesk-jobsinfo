import { BiseNoteSubject } from './biseNotesTypes';

export const BISE_NOTES_10TH_SCIENCE: BiseNoteSubject[] = [
  {
    id: '10th-physics',
    classLevel: '10th',
    subjectEn: 'Physics',
    subjectUr: 'طبیعیات',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 (Ch 10–18) · Short Q2 (Ch 10, 11, 12) · Short Q3 (Ch 13, 14, 15) · Short Q4 (Ch 16, 17, 18) · Long Q5 (Ch 10/11/12), Q6 (Ch 13/14/15), Q7 (Ch 16/17/18) — Attempt 2 of 3 Long Qs.',
    pairingSummaryUr: 'معروضی: 12 نمبر (باب 10 تا 18) · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات Q5 تا Q7 (کوئی سے 2 حل کریں)۔',
    chapters: [
      {
        id: '10-phy-ch10',
        chapterNo: 10,
        titleEn: 'Simple Harmonic Motion and Waves',
        titleUr: 'سمپل ہارمونک موشن اور ویوز',
        boardWeightage: '2 MCQs · 3 Short Qs · 1 Long / Numerical',
        summaryEn: 'SHM conditions, Mass-Spring system (T = 2π√(m/k)), Simple Pendulum (T = 2π√(l/g)), Damped oscillations, Mechanical vs Electromagnetic waves, Transverse vs Longitudinal waves, v = fλ, Ripple tank.',
        summaryUr: 'سمپل ہارمونک موشن، ماس سپرنگ سسٹم، سادہ پینڈولم کا ٹائم پیریڈ، ٹرانسورس و لونگی ٹیوڈنل ویوز اور مساوات v = fλ۔',
        definitions: [
          {
            termEn: 'Simple Harmonic Motion (SHM)',
            defEn: 'A to-and-fro oscillatory motion in which net restoring force is directly proportional to displacement from the mean position and always directed towards the mean position.',
            termUr: 'سمپل ہارمونک موشن',
            defUr: 'ایسی ارتعاشی حرکت جس میں ری سٹورنگ فورس یا ایکسلریشن وسطی پوزیشن سے ہٹاؤ کے راست متناسب اور ہمیشہ وسطی پوزیشن کی طرف ہو۔',
            formula: 'a ∝ -x  |  T(pendulum) = 2π√(l/g)  |  v = f · λ'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Transverse and Longitudinal Waves.',
            aEn: 'In transverse waves, medium particles vibrate perpendicular to wave propagation (e.g., water & light waves; crests/troughs). In longitudinal waves, particles vibrate parallel to propagation (e.g., sound waves; compressions/rarefactions).',
            qUr: 'ٹرانسورس اور لونگی ٹیوڈنل ویوز میں فرق واضح کریں۔',
            aUr: 'ٹرانسورس ویوز میں واسطے کے ذرات لہر کی سمت کے عموداً حرکت کرتے ہیں (جیسے پانی کی لہریں)؛ لونگی ٹیوڈنل میں ذرات متوازی حرکت کرتے ہیں (جیسے آواز کی لہریں)۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Prove that the motion of a Simple Pendulum is Simple Harmonic Motion and state its time period formula.',
            aPointsEn: [
              'A bob of mass m suspended by an inextensible string of length l is displaced by small angle θ.',
              'Weight component mg cos θ balances tension T; restoring component mg sin θ pulls bob toward mean position.',
              'For small θ, sin θ ≈ θ = x/l, giving a = -(g/l)x ⇒ a ∝ -x (SHM condition proved).',
              'Time Period T = 2π √(l / g) — depends on length l and g, independent of mass.'
            ],
            qUr: 'ثابت کریں کہ سادہ پینڈولم کی حرکت سمپل ہارمونک موشن ہے اور اس کے ٹائم پیریڈ کا فارمولا لکھیں۔',
            aPointsUr: [
              'سادہ پینڈولم کو زاویہ θ تک ہٹانے پر وزن کا جزو mg sinθ ری سٹورنگ فورس کا کام کرتا ہے۔',
              'چھوٹے زاویے کے لیے a = -(g/l)x یعنی a ∝ -x ثابت ہوتا ہے۔',
              'ٹائم پیریڈ T = 2π√(l/g) ہے جو لمبائی پر منحصر اور کمیت سے آزاد ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Which quantity does NOT change when a wave enters from one medium to another?',
            optionsEn: ['Speed', 'Wavelength', 'Frequency', 'Amplitude'],
            qUr: 'جب کوئی لہر ایک میڈیم سے دوسرے میں داخل ہو تو کون سی مقدار نہیں بدلتی؟',
            optionsUr: ['سپیڈ', 'ویو لینتھ', 'فریکوئنسی', 'ایمپلی ٹیوڈ'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '10-phy-ch11',
        chapterNo: 11,
        titleEn: 'Sound',
        titleUr: 'آواز (ساؤنڈ)',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Numerical',
        summaryEn: 'Production & longitudinal nature of sound, loudness/pitch/quality, intensity & decibel level L - L₀ = 10 log(I/I₀), reflection/echo (min distance 17 m), speed of sound, audible range (20 Hz–20 kHz), ultrasound (SONAR).',
        summaryUr: 'آواز کی خصوصیات (لاؤڈنس، پچ، کوالٹی)، ڈیسی بل سکیل، گونج (ایکو)، قابلِ سماعت حد اور الٹراساؤنڈ۔',
        definitions: [
          {
            termEn: 'Sound Intensity Level (Decibel Scale)',
            defEn: 'Logarithmic comparison of sound intensity I against threshold of hearing I₀ = 10⁻¹² W/m².',
            termUr: 'ساؤنڈ انٹینسٹی لیول (ڈیسی بل)',
            defUr: 'آواز کی شدت I اور انسانی کان کی کم از کم قابلِ سماعت شدت I₀ کے درمیان لو گارتھمک موازنہ۔',
            formula: 'β = 10 log (I / I₀) dB   |   I₀ = 10⁻¹² W·m⁻²'
          }
        ],
        shortQuestions: [
          {
            qEn: 'What is the audible frequency range for the human ear and what is Ultrasound?',
            aEn: 'Human audible range is 20 Hz to 20,000 Hz. Sound waves with frequency higher than 20,000 Hz are called Ultrasound (used in medical imaging & SONAR).',
            qUr: 'انسان کے لیے آواز کی قابلِ سماعت حد کیا ہے اور الٹراساؤنڈ کسے کہتے ہیں؟',
            aUr: 'انسانی کان 20 Hz سے 20,000 Hz تک کی آواز سن سکتا ہے۔ 20,000 Hz سے زیادہ فریکوئنسی کی آواز کو الٹراساؤنڈ کہتے ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Loudness, Pitch, and Quality of Sound with the factors they depend upon.',
            aPointsEn: [
              'Loudness: Distinguishes faint from loud sound; depends on amplitude of vibrating body, area of vibrating body, and distance from listener.',
              'Pitch: Distinguishes shrill from grave sound; depends directly on frequency (women/children have higher pitch).',
              'Quality (Timbre): Distinguishes two sounds of same loudness and pitch based on waveform (e.g., flute vs piano).'
            ],
            qUr: 'آواز کی تین خصوصیات: لاؤڈنس، پچ اور کوالٹی اور ان پر اثر انداز عوامل بیان کریں۔',
            aPointsUr: [
              'لاؤڈنس: بلند اور دھیمی آواز میں فرق؛ جسم کے ایمپلی ٹیوڈ، رقبے اور فاصلے پر منحصر ہے۔',
              'پچ: باریک اور بھاری آواز میں فرق؛ فریکوئنسی پر منحصر ہے۔',
              'کوالٹی: ایک جیسی لاؤڈنس اور پچ والی دو مختلف آوازوں (جیسے بانسری اور پیانو) میں فرق، ویو فارم پر منحصر۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'The minimum distance required to hear a clear echo at 25°C (v = 346 m/s) is approx:',
            optionsEn: ['10 m', '17 m', '34 m', '50 m'],
            qUr: 'واضح گونج (Echo) سننے کے لیے کم از کم فاصلہ کتنا ہونا چاہیے؟',
            optionsUr: ['10 میٹر', '17 میٹر', '34 میٹر', '50 میٹر'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-phy-ch12',
        chapterNo: 12,
        titleEn: 'Geometrical Optics',
        titleUr: 'جیومیٹریکل آپٹکس',
        boardWeightage: '2 MCQs · 3 Short Qs · 1 Long / Mirror-Lens Numerical',
        summaryEn: 'Reflection & spherical mirrors (1/f = 1/p + 1/q), Snell’s Law (n = sin i / sin r), Total Internal Reflection & optical fibres, thin lenses & power P = 1/f (Dioptre), compound microscope, telescope, human eye defects (Myopia, Hypermetropia).',
        summaryUr: 'روشنی کا انعکاس و انعطاف، سنیل کا قانون، ٹوٹل انٹرنل ریفلیکشن، لینز فارمولا، مائیکروسکوپ، دوربین اور بصری نقائص۔',
        definitions: [
          {
            termEn: 'Mirror/Lens Formula & Snell’s Law',
            defEn: 'Snell’s law relates angles of incidence and refraction to refractive index n. Lens power is reciprocal of focal length in metres.',
            termUr: 'مرر/لینز فارمولا اور سنیل کا قانون',
            defUr: 'انعطافِ نور کا سنیل قانون اور مرر/لینز کی فوکل لینتھ کا تعلق۔',
            formula: '1/f = 1/p + 1/q   |   n = sin i / sin r   |   P = 1 / f(m)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'State the two conditions for Total Internal Reflection.',
            aEn: '1) Light ray must travel from an optically denser medium to a rarer medium. 2) Angle of incidence i must be greater than the critical angle c (i > c).',
            qUr: 'ٹوٹل انٹرنل ریفلیکشن کی دو شرائط لکھیں۔',
            aUr: '1) روشنی کی شعاع کثیف میڈیم سے لطیف میڈیم میں داخل ہو رہی ہو۔ 2) زاویہ وقوع (i) کریٹیکل زاویہ (c) سے بڑا ہو۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Myopia (Near-sightedness) and Hypermetropia (Far-sightedness) and their correction.',
            aPointsEn: [
              'Myopia (Short-sightedness): Distant objects look blurred because image forms IN FRONT of the retina (eyeball too elongated). Corrected using a diverging Concave Lens.',
              'Hypermetropia (Long-sightedness): Near objects look blurred because image forms BEHIND the retina (eyeball too short). Corrected using a converging Convex Lens.'
            ],
            qUr: 'قریب نظری (Myopia) اور بعید نظری (Hypermetropia) کے نقائص اور ان کا علاج بیان کریں۔',
            aPointsUr: [
              'قریب نظری: دور کی اشیاء دھندلی نظر آتی ہیں کیونکہ امیج ریٹینا سے آگے بنتا ہے؛ علاج مقعر (Concave) لینز سے ہوتا ہے۔',
              'بعید نظری: نزدیک کی اشیاء دھندلی نظر آتی ہیں کیونکہ امیج ریٹینا کے پیچھے بنتا ہے؛ علاج محدب (Convex) لینز سے ہوتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'The critical angle for a beam of light passing from glass (n=1.5) to air is:',
            optionsEn: ['30°', '42°', '49°', '90°'],
            qUr: 'شیشے سے ہوا میں داخل ہوتے وقت روشنی کا کریٹیکل زاویہ ہے:',
            optionsUr: ['30°', '42°', '49°', '90°'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-phy-ch13-15',
        chapterNo: 13,
        titleEn: 'Electrostatics, Current Electricity & Electromagnetism (Ch 13–15)',
        titleUr: 'الیکٹروسٹیٹکس، کرنٹ الیکٹرسٹی اور الیکٹرومیگنیٹزم (باب 13 تا 15)',
        boardWeightage: '4 MCQs · 6 Short Qs · 1 Long / Circuit Numerical',
        summaryEn: 'Coulomb’s Law (F = kq₁q₂/r²), Capacitors (series/parallel), Ohm’s Law (V = IR), Joule’s Law (W = I²Rt), Series vs Parallel resistors, DC Motor, Faraday’s Law, Lenz’s Law, AC Generator, Transformer (Vs/Vp = Ns/Np).',
        summaryUr: 'کولمب کا قانون، کپیسیٹرز، اوہم کا قانون، جول کا قانون، سیریز و متوازی سرکٹ، ڈی سی موٹر، فیراڈے کا قانون اور ٹرانسفارمر۔',
        definitions: [
          {
            termEn: 'Coulomb’s Law, Ohm’s Law & Transformer Equation',
            defEn: 'Core electricity and electromagnetism formulas for 10th BISE Sargodha.',
            termUr: 'کولمب کا قانون، اوہم کا قانون اور ٹرانسفارمر مساوات',
            defUr: 'الیکٹروسٹیٹکس، کرنٹ اور ٹرانسفارمر کے اہم فارمولے۔',
            formula: 'F = k q₁q₂ / r²  |  V = I·R  |  P = V·I = I²R  |  Vs/Vp = Ns/Np'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Ohmic and Non-Ohmic conductors.',
            aEn: 'Ohmic conductors obey Ohm’s Law strictly with a straight-line V–I graph (e.g., copper wire). Non-Ohmic conductors have curved V–I graphs (e.g., filament bulb, semiconductor diode).',
            qUr: 'اوہمک اور نان اوہمک کنڈکٹرز میں فرق لکھیں۔',
            aUr: 'اوہمک کنڈکٹرز میں V-I گراف سیدھی خطِ مستقیم ہوتا ہے (کاپر)؛ نان اوہمک میں گراف سیدھا نہیں ہوتا (فلامنٹ بلب، ڈائیوڈ)۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'State Ohm’s Law and derive equivalent resistance for Resistors in Series & Parallel.',
            aPointsEn: [
              'Ohm’s Law: Current I through a metallic conductor is directly proportional to potential difference V across its ends provided temperature remains constant (V = IR).',
              'Series Combination: Same current flows through each resistor; V = V₁ + V₂ + V₃ ⇒ Re = R₁ + R₂ + R₃.',
              'Parallel Combination: Same voltage across each branch; I = I₁ + I₂ + I₃ ⇒ 1/Re = 1/R₁ + 1/R₂ + 1/R₃.'
            ],
            qUr: 'اوہم کا قانون بیان کریں اور سیریز و پیرالل مزاحمتوں کی مساوی مزاحمت اخذ کریں۔',
            aPointsUr: [
              'اوہم کا قانون: مستقل درجہ حرارت پر کرنٹ I پوٹینشل ڈفرنس V کے راست متناسب ہوتا ہے (V = IR)۔',
              'سیریز جوڑ: کرنٹ یکساں رہتا ہے، مساوی مزاحمت Re = R₁ + R₂ + R₃۔',
              'پیرالل جوڑ: وولٹیج یکساں رہتا ہے، 1/Re = 1/R₁ + 1/R₂ + 1/R₃۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'A step-up transformer has:',
            optionsEn: ['Ns < Np', 'Ns > Np', 'Ns = Np', 'Vs < Vp'],
            qUr: 'سٹیپ اپ ٹرانسفارمر میں:',
            optionsUr: ['Ns < Np', 'Ns > Np', 'Ns = Np', 'Vs < Vp'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-phy-ch16-18',
        chapterNo: 16,
        titleEn: 'Basic Electronics, ICT & Nuclear Physics (Ch 16–18)',
        titleUr: 'بنیادی الیکٹرانکس، آئی سی ٹی اور ایٹمی و نیوکلیئر طبیعیات (باب 16 تا 18)',
        boardWeightage: '4 MCQs · 6 Short Qs · 1 Long Q',
        summaryEn: 'Thermionic emission, CRO, Analogue vs Digital electronics, Logic Gates (AND, OR, NOT, NAND, NOR), ICT components & optical fibres, Radioactivity (α, β, γ), Half-life, Nuclear Fission & Fusion.',
        summaryUr: 'تھرمونک ایمیشن، سی آر او، لاجک گیٹس، آئی سی ٹی، ریڈیو ایکٹیوٹی (الفا، بیٹا، گیما)، ہاف لائف، فشن اور فیوژن۔',
        definitions: [
          {
            termEn: 'Half-Life & Logic Gates',
            defEn: 'Half-life (T½) is the time during which half of the unstable radioactive nuclei decay. Logic gates implement Boolean logic in digital circuits (NAND = NOT+AND).',
            termUr: 'ہاف لائف اور لاجک گیٹس',
            defUr: 'ہاف لائف وہ وقت ہے جس میں کسی تابکار عنصر کے آدھے ایٹم ٹوٹ جاتے ہیں۔ لاجک گیٹس ڈیجیٹل سرکٹس بناتے ہیں۔',
            formula: 'Remaining Atoms: N = N₀ × (1/2)ᵗ'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Compare Alpha (α), Beta (β), and Gamma (γ) radiations.',
            aEn: 'α: Helium nuclei (+2 charge, highest ionization, lowest penetration). β: Fast electrons (-1 charge, moderate). γ: High-energy photons (0 charge, lowest ionization, highest penetration).',
            qUr: 'الفا، بیٹا اور گیما شعاعوں کا موازنہ کریں۔',
            aUr: 'الفا پر +2 چارج اور سب سے زیادہ آئیونائزیشن طاقت؛ بیٹا پر -1 چارج؛ گیما غیر باردار اور سب سے زیادہ نفوذ پذیر شعاعیں ہیں۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Nuclear Fission and Nuclear Fusion with examples.',
            aPointsEn: [
              'Nuclear Fission: Splitting of a heavy nucleus (²³⁵U) upon absorbing a slow neutron into lighter nuclei (Ba + Kr + 3n) + huge energy (~200 MeV).',
              'Nuclear Fusion: Combining of light nuclei (²H + ³H → ⁴He + n + energy) at extremely high temperature inside the Sun/stars.'
            ],
            qUr: 'نیوکلیئر فشن اور نیوکلیئر فیوژن ری ایکشنز کی وضاحت کریں۔',
            aPointsUr: [
              'نیوکلیئر فشن: یورینیم-235 جیسے بھاری نیوکلیس کا نیوٹران جذب کر کے ہلکے نیوکلیائی میں ٹوٹنا اور توانائی کا اخراج۔',
              'نیوکلیئر فیوژن: ہلکے نیوکلیائی (ہائیڈروجن) کا شدید حرارت پر مل کر ہیلیم بنانا اور بے پناہ توانائی خارج کرنا۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Output of a NAND gate is 0 when:',
            optionsEn: ['Both inputs are 0', 'Both inputs are 1', 'Any input is 0', 'One input is 1'],
            qUr: 'NAND گیٹ کا آؤٹ پٹ 0 کب ہوتا ہے؟',
            optionsUr: ['دونوں ان پٹس 0 ہوں', 'دونوں ان پٹس 1 ہوں', 'کوئی ایک ان پٹ 0 ہو', 'صرف ایک ان پٹ 1 ہو'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '10th-chemistry',
    classLevel: '10th',
    subjectEn: 'Chemistry',
    subjectUr: 'کیمیا',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 (Ch 9–16) · Short Q2 (Ch 9, 10, 11) · Short Q3 (Ch 12, 13, 14) · Short Q4 (Ch 15, 16) · Long Q5 (Ch 9 & 10), Q6 (Ch 12 & 13), Q7 (Ch 15 & 16).',
    pairingSummaryUr: 'معروضی: 12 نمبر (باب 9 تا 16) · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات Q5 تا Q7 (کوئی سے 2 حل کریں)۔',
    chapters: [
      {
        id: '10-chem-ch9-10',
        chapterNo: 9,
        titleEn: 'Chemical Equilibrium & Acids, Bases and Salts (Ch 9–10)',
        titleUr: 'کیمیائی توازن اور تیزاب، اساس اور نمکیات (باب 9 تا 10)',
        boardWeightage: '3 MCQs · 5 Short Qs · 1 Long Q',
        summaryEn: 'Reversible reactions, Law of Mass Action & Kc, Arrhenius/Bronsted-Lowry/Lewis concepts, pH scale (pH = -log[H⁺]), neutralization, normal/acidic/basic salts.',
        summaryUr: 'ریورسیبل ری ایکشن، لا آف ماس ایکشن اور Kc، آرہینیئس، برونسٹڈ لوری و لیوس نظریات، pH سکیل اور سالٹس۔',
        definitions: [
          {
            termEn: 'Law of Mass Action & pH Scale',
            defEn: 'Rate at which a substance reacts is directly proportional to its active mass (molar concentration), giving Kc = [Products]/[Reactants]. pH = -log[H⁺]; pH + pOH = 14.',
            termUr: 'لا آف ماس ایکشن اور pH سکیل',
            defUr: 'تعامل کی رفتار عامل اشیاء کے ایکٹو ماس کے راست متناسب ہوتی ہے۔ pH + pOH = 14 (نارمل پانی pH = 7)۔',
            formula: 'Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)   |   pH = -log₁₀[H⁺]'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Bronsted-Lowry Acid and Base with an example.',
            aEn: 'Acid is a proton (H⁺) donor (e.g., HCl), while Base is a proton (H⁺) acceptor (e.g., NH₃, H₂O in HCl+H₂O ⇌ H₃O⁺ + Cl⁻).',
            qUr: 'برونسٹڈ لوری کے مطابق تیزاب اور اساس کی مثال سے تعریف کریں۔',
            aUr: 'تیزاب وہ شے ہے جو پروٹان (H⁺) عطا کرے (HCl)، اور اساس وہ شے ہے جو پروٹان قبول کرے (NH₃)۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'State the Lewis Concept of Acids and Bases with examples (BF₃ + NH₃).',
            aPointsEn: [
              'Lewis Acid: Electron pair acceptor (electron-deficient molecules or cations like BF₃, AlCl₃, H⁺).',
              'Lewis Base: Electron pair donor (species with lone pair like NH₃, H₂O, OH⁻, Cl⁻).',
              'Reaction: H₃N: + BF₃ → [H₃N → BF₃] (adduct connected by coordinate covalent bond).'
            ],
            qUr: 'لیوس کا تیزاب اور اساس کا نظریہ مثالوں سمیت بیان کریں۔',
            aPointsUr: [
              'لیوس ایسڈ: الیکٹران کا جوڑا قبول کرنے والی شے (BF₃, H⁺)۔',
              'لیوس بیس: الیکٹران کا جوڑا عطا کرنے والی شے (NH₃, OH⁻)۔',
              'امونیا اپنا لون پیئر BF₃ کو دے کر کوآرڈینیٹ کوویلنٹ بانڈ بناتی ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'What is the pH of a 0.001 M HCl solution?',
            optionsEn: ['1', '2', '3', '11'],
            qUr: '0.001 M HCl محلول کی pH کتنی ہو گی؟',
            optionsUr: ['1', '2', '3', '11'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '10-chem-ch11-12',
        chapterNo: 11,
        titleEn: 'Organic Chemistry & Hydrocarbons (Ch 11–12)',
        titleUr: 'نامیاتی کیمیا اور ہائیڈرو کاربنز (باب 11 تا 12)',
        boardWeightage: '3 MCQs · 5 Short Qs · 1 Long Q',
        summaryEn: 'Catenation, functional groups, homologous series, coal/petroleum/natural gas, Alkanes (CH₄), Alkenes (C₂H₄), Alkynes (C₂H₂), halogenation, Bayer’s test (KMnO₄).',
        summaryUr: 'کیٹینیشن، فنکشنل گروپس، ہومولوگس سیریز، الکینز، الکینز اور الکائنز کی تیاری اور کیمیائی خواص۔',
        definitions: [
          {
            termEn: 'General Formulas of Hydrocarbons',
            defEn: 'Saturated Alkanes have single C–C bonds; unsaturated Alkenes have C=C double bonds; Alkynes have C≡C triple bonds.',
            termUr: 'ہائیڈرو کاربنز کے عمومی فارمولے',
            defUr: 'سیچوریٹڈ اور ان سیچوریٹڈ ہائیڈرو کاربنز کی اقسام۔',
            formula: 'Alkanes: CₙH₂ₙ₊₂  |  Alkenes: CₙH₂ₙ  |  Alkynes: CₙH₂ₙ₋₂'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why are alkanes called Paraffins and alkenes called Olefins?',
            aEn: 'Alkanes are least reactive (Latin: parum = little, affinis = affinity). Alkenes form oily products with halogens (Latin: olefiant = oil forming).',
            qUr: 'الکینز کو پیرافنز اور الکینز کو اولیفنز کیوں کہا جاتا ہے؟',
            aUr: 'الکینز کیمیائی طور پر کم عمل کرنے والی ہیں اس لیے پیرافنز، جبکہ الکینز ہیلوجنز سے تیل نما مرکبات بناتی ہیں اس لیے اولیفنز کہلاتی ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe Preparation and Uses of Methane (CH₄) and Ethene (C₂H₄).',
            aPointsEn: [
              'Methane Prep: Hydrogenation of coal or decarboxylation of sodium acetate with soda-lime (CH₃COONa + NaOH → CH₄ + Na₂CO₃).',
              'Ethene Prep: Dehydration of ethanol using conc. H₂SO₄ at 180°C (CH₃CH₂OH → CH₂=CH₂ + H₂O).',
              'Uses: Methane as domestic fuel (CNG) & carbon black; Ethene for artificial ripening of fruits & manufacturing polythene plastic.'
            ],
            qUr: 'میتھین اور ایتھین کی تیاری کے طریقے اور استعمالات لکھیں۔',
            aPointsUr: [
              'میتھین کی تیاری: سوڈیم ایسیٹیٹ کو سوڈا لائم کے ساتھ گرم کر کے حاصل کی جاتی ہے۔',
              'ایتھین کی تیاری: ایتھانول کی ڈی ہائیڈریشن (گاڑھا H₂SO₄، 180°C) سے بنتی ہے۔',
              'استعمال: میتھین بطور ایندھن (CNG) اور ایتھین پھل پکانے و پولی تھین بنانے میں استعمال ہوتی ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Dehydration of alcohols can be carried out with:',
            optionsEn: ['NaOH', 'KOH', 'H₂SO₄', 'HCl'],
            qUr: 'الکوحلز کی ڈی ہائیڈریشن کس کے ساتھ کی جاتی ہے؟',
            optionsUr: ['NaOH', 'KOH', 'H₂SO₄', 'HCl'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '10-chem-ch13-16',
        chapterNo: 13,
        titleEn: 'Biochemistry, Atmosphere, Water & Chemical Industries (Ch 13–16)',
        titleUr: 'بائیوکیمسٹری، کرۂ ہوا، پانی اور کیمیائی صنعتیں (باب 13 تا 16)',
        boardWeightage: '6 MCQs · 8 Short Qs · 2 Long Qs',
        summaryEn: 'Carbohydrates, Proteins, Lipids, DNA vs RNA, Vitamins, Greenhouse Effect & Acid Rain, Ozone depletion, Temporary & Permanent water hardness (Clark’s / Washing Soda), Solvay Process & Urea manufacture.',
        summaryUr: 'کاربوہائیڈریٹس، پروٹینز، ڈی این اے، گرین ہاؤس ایفیکٹ، تیزابی بارش، پانی کا بھاری پن دور کرنا، سالوے پراسیس اور یوریا کھاد۔',
        definitions: [
          {
            termEn: 'Temporary vs Permanent Hardness of Water',
            defEn: 'Temporary hardness is due to Ca(HCO₃)₂ / Mg(HCO₃)₂ (removed by boiling or Clark’s method). Permanent hardness is due to CaSO₄ / MgCl₂ (removed by Na₂CO₃ washing soda or sodium zeolite).',
            termUr: 'پانی کا عارضی اور مستقل بھاری پن',
            defUr: 'عارضی بھاری پن بائی کاربونیٹس کی وجہ سے (ابالنے سے دور)، جبکہ مستقل بھاری پن سلفیٹس اور کلورائیڈز کی وجہ سے ہوتا ہے (واشنگ سوڈا سے دور)۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Write two effects of Acid Rain and two steps of Solvay Process.',
            aEn: 'Acid rain corrodes marble monuments (CaCO₃), damages crops, and acidifies lakes killing fish. Solvay Process uses NH₃, CO₂, and NaCl brine to produce NaHCO₃ which is calcined into Na₂CO₃.',
            qUr: 'تیزابی بارش کے دو نقصانات اور سالوے پراسیس کا بنیادی اصول لکھیں۔',
            aUr: 'تیزابی بارش سنگ مرمر کی عمارتوں اور فصلوں کو نقصان پہنچاتی ہے؛ سالوے پراسیس میں نمک، امونیا اور CO₂ سے سوڈا ایش تیار کیا جاتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the Manufacture of Urea Fertilizer with raw materials and chemical equations.',
            aPointsEn: [
              'Raw materials: Ammonia (NH₃ from Haber process) and Carbon Dioxide (CO₂).',
              'Step 1 (Ammonium Carbamate): 2NH₃ + CO₂ → NH₂COONH₄.',
              'Step 2 (Dehydration to Urea): NH₂COONH₄ → NH₂CONH₂ (Urea) + H₂O.',
              'Granulation: Molten urea is sprayed down a prilling tower to form solid granules (46.6% Nitrogen).'
            ],
            qUr: 'یوریا کھاد کی تیاری کے مراحل کیمیائی مساواتوں کے ساتھ بیان کریں۔',
            aPointsUr: [
              'خام مال: امونیا (NH₃) اور کاربن ڈائی آکسائیڈ (CO₂)۔',
              'پہلا مرحلہ: 2NH₃ + CO₂ → امونیم کاربامیٹ۔',
              'دوسرا مرحلہ: امونیم کاربامیٹ کی ڈی ہائیڈریشن سے یوریا (NH₂CONH₂) اور پانی بنتا ہے۔ یوریا میں 46.6% نائٹروجن ہوتی ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Percentage of Nitrogen in Urea fertilizer is:',
            optionsEn: ['36.6%', '46.6%', '56.6%', '66.6%'],
            qUr: 'یوریا کھاد میں نائٹروجن کی فیصد مقدار کتنی ہوتی ہے؟',
            optionsUr: ['36.6%', '46.6%', '56.6%', '66.6%'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '10th-biology',
    classLevel: '10th',
    subjectEn: 'Biology',
    subjectUr: 'حیاتیات',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 · Short Q2 (Ch 10, 11, 12) · Short Q3 (Ch 13, 14, 15) · Short Q4 (Ch 16, 17, 18) · Long Q5 (Ch 11 & 13), Q6 (Ch 12 & 14), Q7 (Ch 17 & 18).',
    pairingSummaryUr: 'معروضی: 12 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات Q5 تا Q7 (کوئی سے 2 حل کریں)۔',
    chapters: [
      {
        id: '10-bio-ch10-12',
        chapterNo: 10,
        titleEn: 'Gaseous Exchange, Homeostasis & Coordination (Ch 10–12)',
        titleUr: 'گیسوں کا تبادلہ، ہومیوسٹیسس اور کوآرڈینیشن و کنٹرول (باب 10 تا 12)',
        boardWeightage: '4 MCQs · 6 Short Qs · 1 Long Q (Nephron / Brain / Eye)',
        summaryEn: 'Stomata & lenticels, human lungs & alveoli, smoking hazards, kidney structure & nephron (ultrafiltration, reabsorption), hemodialysis, neuron structure, human brain lobes, eye & ear, endocrine glands (thyroid, pancreas, pituitary).',
        summaryUr: 'پودوں و انسان میں گیسوں کا تبادلہ، گردے اور نیفرون کی ساخت، ڈائیلاسز، نیورون، انسانی دماغ، آنکھ، کان اور اینڈوکرائن غدود۔',
        definitions: [
          {
            termEn: 'Nephron & Osmoregulation',
            defEn: 'Nephron is the structural and functional unit of the kidney (over 1 million per kidney). Osmoregulation is maintenance of water and salt balance in blood/tissues.',
            termUr: 'نیفرون اور اوسموریگولیشن',
            defUr: 'نیفرون گردے کی بنیادی ساختی و افعالی اکائی ہے۔ جسم میں پانی اور نمکیات کا توازن برقرار رکھنا اوسموریگولیشن کہلاتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Sympathetic and Parasympathetic nervous systems.',
            aEn: 'Sympathetic prepares the body for "fight or flight" emergencies (dilates pupils, speeds heartbeat). Parasympathetic restores calm "rest and digest" state (slows heartbeat, stimulates digestion).',
            qUr: 'سمپتھیٹک اور پیرا سمپتھیٹک اعصابی نظام میں فرق لکھیں۔',
            aUr: 'سمپتھیٹک نظام ہنگامی حالات (لڑو یا بھاگو) کے لیے جسم کو تیار کرتا ہے جبکہ پیرا سمپتھیٹک نظام جسم کو دوبارہ پرسکون حالت میں لاتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the Functioning of Kidney (3 Steps of Urine Formation in Nephron).',
            aPointsEn: [
              '1. Pressure Filtration (Glomerulus → Bowman’s Capsule): High blood pressure forces water, salts, glucose, and urea into Bowman’s capsule as glomerular filtrate.',
              '2. Selective Reabsorption (PCT, Loop of Henle, DCT): ~99% of useful water, glucose, and essential salts are reabsorbed back into peritubular capillaries.',
              '3. Tubular Secretion: Hydrogen, potassium, and creatinine ions are actively secreted from blood into the filtrate forming urine.'
            ],
            qUr: 'گردے (نیفرون) میں پیشاب بننے کے تین مراحل تفصیل سے بیان کریں۔',
            aPointsUr: [
              '1۔ پریشر فلٹریشن: گلومیرولس میں خون کے دباؤ سے پانی، نمکیات، گلوکوز اور یوریا بومینز کیپسول میں چھن جاتے ہیں۔',
              '2۔ انتخابی انجذاب (Selective Reabsorption): %99 مفید پانی، گلوکوز اور نمکیات دوبارہ خون میں جذب کر لیے جاتے ہیں۔',
              '3۔ ٹیوبولر سکریشن: فالتو آئنز ٹیوبولز میں خارج کر کے پیشاب کی صورت میں باہر نکال دیے جاتے ہیں۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Which hormone lowers blood glucose level?',
            optionsEn: ['Glucagon', 'Insulin', 'Thyroxine', 'Adrenaline'],
            qUr: 'کون سا ہارمون خون میں گلوکوز کی مقدار کو کم کرتا ہے؟',
            optionsUr: ['گلوکاگون', 'انسولین', 'تھائیروکسن', 'ایڈرینالین'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-bio-ch13-15',
        chapterNo: 13,
        titleEn: 'Support & Movement, Reproduction & Inheritance (Ch 13–15)',
        titleUr: 'سہارا اور حرکت، تولید اور وراثت (باب 13 تا 15)',
        boardWeightage: '4 MCQs · 6 Short Qs · 1 Long Q (Joints / Mendel Laws)',
        summaryEn: 'Human skeleton (206 bones), cartilage vs bone, joints & arthritis, binary fission/budding/vegetative propagation, seed germination, spermatogenesis/oogenesis, DNA replication, Mendel’s Law of Segregation & Independent Assortment.',
        summaryUr: 'انسانی ڈھانچہ، ہڈی اور کارٹلیج، جوڑوں کی اقسام، پودوں و جانوروں میں تولید، ڈی این اے اور مینڈل کے قوانینِ وراثت۔',
        definitions: [
          {
            termEn: 'Law of Segregation (Mendel)',
            defEn: 'Two alleles of a gene pair separate during gamete formation so each gamete receives only one allele, giving 3:1 phenotypic ratio in F2 monohybrid cross.',
            termUr: 'مینڈل کا قانونِ علیحدگی (لا آف سیگریگیشن)',
            defUr: 'گیمیٹس بنتے وقت جین کے دونوں ایلیلز ایک دوسرے سے الگ ہو جاتے ہیں اور F2 نسل میں 3:1 کا تناسب حاصل ہوتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Epigeal and Hypogeal germination.',
            aEn: 'In epigeal germination (beans, cotton), cotyledons are pushed above the soil by hypocotyl elongation. In hypogeal germination (maize, pea), cotyledons remain underground.',
            qUr: 'ایپی جیل اور ہائپوجیل روئیدگی میں فرق لکھیں۔',
            aUr: 'ایپی جیل روئیدگی میں دالیں زمین سے باہر نکل آتی ہیں (جیسے لوبیا) جبکہ ہائپوجیل میں دالیں زمین کے اندر رہتی ہیں (جیسے مکی، مٹر)۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe Hinge Joints and Ball-and-Socket Joints with examples.',
            aPointsEn: [
              'Hinge Joint: Allows movement in one plane only (back and forth like a door hinge); examples: elbow and knee joints.',
              'Ball-and-Socket Joint: Allows movement in all directions (circular motion); examples: shoulder and hip joints.'
            ],
            qUr: 'ہنج جوائنٹ اور بال اینڈ ساکٹ جوائنٹ کی مثالوں کے ساتھ وضاحت کریں۔',
            aPointsUr: [
              'ہنج جوائنٹ: صرف ایک سمت میں آگے پیچھے حرکت کی اجازت دیتا ہے، مثلاً کہنی اور گھٹنے کے جوڑ۔',
              'بال اینڈ ساکٹ جوائنٹ: ہر سمت میں گول گھومنے کی حرکت دیتا ہے، مثلاً کندھے اور کولہے کے جوڑ۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Total number of bones in an adult human skeleton is:',
            optionsEn: ['180', '206', '250', '300'],
            qUr: 'بالغ انسانی ڈھانچے میں ہڈیوں کی کُل تعداد کتنی ہوتی ہے؟',
            optionsUr: ['180', '206', '250', '300'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-bio-ch16-18',
        chapterNo: 16,
        titleEn: 'Ecology, Biotechnology & Pharmacology (Ch 16–18)',
        titleUr: 'انسان اور ماحول، بائیو ٹیکنالوجی اور فارماکالوجی (باب 16 تا 18)',
        boardWeightage: '4 MCQs · 6 Short Qs · 1 Long Q',
        summaryEn: 'Ecosystem food chains/pyramids, Carbon & Nitrogen cycles, symbiosis (mutualism, commensalism, parasitism), fermentation, genetic engineering (recombinant DNA / insulin), medicinal drugs, antibiotics & vaccines.',
        summaryUr: 'ماحولیاتی نظام، نائٹروجن سائیکل، فرمنٹیشن، جینیاتی انجینئرنگ (انسولین)، اینٹی بائیوٹکس اور ویکسینز۔',
        definitions: [
          {
            termEn: 'Genetic Engineering & Vaccines',
            defEn: 'Genetic engineering modifies an organism’s DNA using restriction enzymes and plasmid vectors (e.g., E. coli making human insulin). Vaccines contain weakened/dead pathogens that stimulate memory immunity.',
            termUr: 'جینیاتی انجینئرنگ اور ویکسین',
            defUr: 'ڈی این اے میں تبدیلی کر کے مفید مصنوعات (جیسے بیکٹیریا سے انسولین) بنانا جینیاتی انجینئرنگ ہے؛ ویکسین مدافعتی نظام کو متحرک کرتی ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Bactericidal and Bacteriostatic antibiotics.',
            aEn: 'Bactericidal antibiotics directly kill bacteria (e.g., Cephalosporins), while Bacteriostatic antibiotics stop bacterial growth/reproduction (e.g., Tetracyclines).',
            qUr: 'بیکٹیریوسائیڈل اور بیکٹیریوسٹیٹک اینٹی بائیوٹکس میں فرق بیان کریں۔',
            aUr: 'بیکٹیریوسائیڈل دوائیں بیکٹیریا کو براہِ راست ہلاک کرتی ہیں جبکہ بیکٹیریوسٹیٹک بیکٹیریا کی نشوونما کو روکتی ہیں۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the basic steps of Genetic Engineering (Recombinant DNA Technology).',
            aPointsEn: [
              '1. Isolation of gene of interest (e.g., human insulin gene) using restriction endonucleases.',
              '2. Insertion of the gene into a vector (bacterial plasmid) using DNA ligase to form Recombinant DNA.',
              '3. Transfer of recombinant plasmid into host bacteria (E. coli).',
              '4. Growth of GMO bacteria in fermenter and extraction of pure protein product (Insulin).'
            ],
            qUr: 'جینیاتی انجینئرنگ (ری کمبیننٹ ڈی این اے ٹیکنالوجی) کے بنیادی مراحل بیان کریں۔',
            aPointsUr: [
              '1۔ ریسٹرکشن اینزائم کی مدد سے مطلوبہ جین (جیسے انسولین جین) الگ کرنا۔',
              '2۔ ڈی این اے لائی گیز کی مدد سے جین کو بیکٹیریل پلازمڈ (ویکٹر) میں جوڑنا۔',
              '3۔ ری کمبیننٹ پلازمڈ کو میزبان بیکٹیریا میں داخل کرنا اور فرمنٹر میں افزائش سے خالص انسولین حاصل کرنا۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Which enzyme acts as "molecular scissors" to cut DNA at specific sites?',
            optionsEn: ['DNA Ligase', 'Restriction Endonuclease', 'Amylase', 'Polymerase'],
            qUr: 'ڈی این اے کو مخصوص مقامات سے کاٹنے کے لیے کون سا اینزائم استعمال ہوتا ہے؟',
            optionsUr: ['ڈی این اے لائی گیز', 'ریسٹرکشن اینڈونیوکلیئز', 'امائی لیز', 'پولیمریز'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '10th-math',
    classLevel: '10th',
    subjectEn: 'Mathematics (Science)',
    subjectUr: 'ریاضی (سائنس)',
    stream: 'Science',
    totalMarks: 75,
    objectiveMarks: 15,
    subjectiveMarks: 60,
    pairingSummaryEn: 'MCQs: 15 · Short Q2 (Ch 1–3) · Short Q3 (Ch 4–6) · Short Q4 (Ch 7–13) · Long Q5–Q8 (Attempt 2 from Ch 1–7) + Compulsory Circle Theorem Q9 (Ch 9 or Ch 12, 8 marks).',
    pairingSummaryUr: 'معروضی: 15 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات (باب 1 تا 7 میں سے 2) + دائرے کا لازمی مسئلہ (باب 9 یا 12 سے 8 نمبر)۔',
    chapters: [
      {
        id: '10-math-ch1-2',
        chapterNo: 1,
        titleEn: 'Quadratic Equations & Theory of Quadratic Equations (Ch 1–2)',
        titleUr: 'دو درجی مساواتیں اور دو درجی مساواتوں کا نظریہ (باب 1 تا 2)',
        boardWeightage: '4 MCQs · 5 Short Qs · 2 Long Parts',
        summaryEn: 'Standard form ax²+bx+c=0, Factorization, Completing Square, Quadratic Formula x = (-b ± √(b²-4ac))/(2a), Discriminant Δ = b²-4ac, Cube roots of unity (1, ω, ω²), Sum & product of roots, Synthetic Division.',
        summaryUr: 'دو درجی مساوات کے حل کے تین طریقے، دو درجی فارمولا، فرق کنندہ (Δ = b² - 4ac)، اکائی کے جذر المکعب، روٹس کا مجموعہ و حاصل ضرب اور ترکیبی تقسیم۔',
        definitions: [
          {
            termEn: 'Quadratic Formula, Discriminant & Roots Formulas',
            defEn: 'Core formulas for Class 10 Chapters 1 and 2.',
            termUr: 'دو درجی فارمولا، فرق کنندہ اور روٹس کے کلیات',
            defUr: 'دو درجی مساوات حل کرنے اور روٹس کی نوعیت جانچنے کے اہم فارمولے۔',
            formula: 'x = (-b ± √(b²-4ac))/2a | Δ=b²-4ac | α+β=-b/a, αβ=c/a | 1+ω+ω²=0, ω³=1'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Without solving, find the sum and product of roots of 2x² + 3x - 7 = 0.',
            aEn: 'Here a = 2, b = 3, c = -7. Sum α+β = -b/a = -3/2. Product αβ = c/a = -7/2.',
            qUr: 'حل کیے بغیر 2x² + 3x - 7 = 0 کے روٹس کا مجموعہ اور حاصل ضرب معلوم کریں۔',
            aUr: 'مجموعہ α+β = -b/a = -3/2 اور حاصل ضرب αβ = c/a = -7/2۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Prove that x³ + y³ = (x + y)(x + ωy)(x + ω²y).',
            aPointsEn: [
              'Take R.H.S. = (x + y)[x² + xy(ω² + ω) + ω³y²].',
              'Use properties of cube roots of unity: ω + ω² = -1 and ω³ = 1.',
              'Substitute: (x + y)[x² - xy + y²] = x³ + y³ = L.H.S. (Proved).'
            ],
            qUr: 'ثابت کریں کہ x³ + y³ = (x + y)(x + ωy)(x + ω²y)۔',
            aPointsUr: [
              'دائیں طرف (x + ωy)(x + ω²y) کو ضرب دینے پر x² + xy(ω+ω²) + ω³y² حاصل ہوتا ہے۔',
              'ω + ω² = -1 اور ω³ = 1 درج کرنے سے (x + y)(x² - xy + y²) = x³ + y³ ثابت ہوا۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'If discriminant b² - 4ac < 0, the roots of the quadratic equation are:',
            optionsEn: ['Real & equal', 'Rational & unequal', 'Irrational', 'Imaginary / Complex'],
            qUr: 'اگر فرق کنندہ b² - 4ac < 0 ہو تو دو درجی مساوات کے روٹس ہوں گے:',
            optionsUr: ['حقیقی اور برابر', 'ناطق اور مختلف', 'غیر ناطق', 'غیر حقیقی / کمپلیکس'],
            correctIndex: 3
          }
        ]
      },
      {
        id: '10-math-ch3-7',
        chapterNo: 3,
        titleEn: 'Variations, Partial Fractions, Sets, Statistics & Trigonometry (Ch 3–7)',
        titleUr: 'تغیرات، جزوی کسور، سیٹس، بنیادی شماریات اور مثلثیات (باب 3 تا 7)',
        boardWeightage: '7 MCQs · 8 Short Qs · 2 Long Parts',
        summaryEn: 'Componendo-Dividendo theorem (Ch 3), Partial Fractions (Ch 4), Sets & De Morgan’s Laws (Ch 5), Mean/Median/Mode/Standard Deviation (Ch 6), Radian/Degree conversion & Trig Identities sin²θ + cos²θ = 1 (Ch 7).',
        summaryUr: 'مسئلہ ترکیب و تفصیل نسبت (باب 3)، جزوی کسور (باب 4)، ڈی مارگن کے قوانین (باب 5)، اوسط و معیاری انحراف (باب 6) اور مثلثیاتی مساواتیں (باب 7)۔',
        definitions: [
          {
            termEn: 'Trigonometric Identities & Conversion',
            defEn: 'Fundamental identities and variance/SD formulas for Chapters 6 & 7.',
            termUr: 'مثلثیاتی کلیات اور معیاری انحراف',
            defUr: 'باب 6 اور 7 کے بنیادی امتحانی فارمولے۔',
            formula: 'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 180° = π rad | l = rθ'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Prove that (1 - sin²θ)(1 + tan²θ) = 1.',
            aEn: '1 - sin²θ = cos²θ and 1 + tan²θ = sec²θ = 1/cos²θ. Multiplying: cos²θ × (1/cos²θ) = 1.',
            qUr: 'ثابت کریں: (1 - sin²θ)(1 + tan²θ) = 1۔',
            aUr: 'cos²θ × sec²θ = cos²θ × (1/cos²θ) = 1۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Resolve (7x - 9) / [(x + 1)(x - 3)] into Partial Fractions.',
            aPointsEn: [
              'Let (7x - 9)/[(x + 1)(x - 3)] = A/(x + 1) + B/(x - 3).',
              'Multiply through: 7x - 9 = A(x - 3) + B(x + 1).',
              'Put x = -1: -16 = -4A ⇒ A = 4. Put x = 3: 12 = 4B ⇒ B = 3.',
              'Answer: 4/(x + 1) + 3/(x - 3).'
            ],
            qUr: '(7x - 9) / [(x + 1)(x - 3)] کو جزوی کسور میں تحلیل کریں۔',
            aPointsUr: [
              '7x - 9 = A(x - 3) + B(x + 1)۔',
              'x = -1 درج کرنے پر A = 4 اور x = 3 درج کرنے پر B = 3۔ جواب: 4/(x+1) + 3/(x-3)۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'π/4 radians in degrees equals:',
            optionsEn: ['30°', '45°', '60°', '90°'],
            qUr: 'π/4 ریڈین ڈگریوں میں برابر ہے:',
            optionsUr: ['30°', '45°', '60°', '90°'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '10-math-ch8-13',
        chapterNo: 9,
        titleEn: 'Compulsory Circle Theorems & Practical Geometry (Ch 8–13)',
        titleUr: 'دائرے کے لازمی مسائل (باب 9 تا 12) اور عملی جیومیٹری (باب 13)',
        boardWeightage: '4 MCQs · 4 Short Qs · Compulsory 8-Mark Theorem (Ch 9 / 12)',
        summaryEn: 'BISE Sargodha 8-Mark Compulsory Circle Theorems (Ch 9 Chords of a Circle; Ch 12 Angle in a Segment of a Circle), Ch 10 Tangent Theorems, and Ch 13 Tangents/Circles constructions.',
        summaryUr: 'دائرے کے وتر اور مرکزی و محصور زاویوں کے لازمی 8 نمبر کے مسائل (باب 9 اور باب 12)، مماس کے مسائل اور عملی جیومیٹری۔',
        definitions: [
          {
            termEn: 'Theorem 9.1 & Theorem 12.1 Key Rule',
            defEn: 'Theorem 12.1: Measure of a central angle of a minor arc of a circle is double that of the angle subtended by the corresponding major arc.',
            termUr: 'دائرے کا مرکزی اور محصور زاویہ (مسئلہ 12.1)',
            defUr: 'کسی دائرے کے قوسِ صغیرہ کا مرکزی زاویہ اس کے متعلقہ قوسِ کبیرہ کے محصور زاویے کا دوگنا ہوتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Define Secant and Tangent to a circle.',
            aEn: 'A Secant is a straight line intersecting a circle at two distinct points. A Tangent is a straight line touching a circle at exactly one point (perpendicular to radius at contact).',
            qUr: 'قاطع خط (Secant) اور مماس (Tangent) کی تعریف کریں۔',
            aUr: 'جو خط دائرے کو دو مختلف نقاط پر قطع کرے وہ قاطع خط، اور جو خط دائرے کو صرف ایک نقطے پر چھوئے وہ مماس کہلاتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Theorem 9.3: Perpendicular from the centre of a circle on a chord bisects it.',
            aPointsEn: [
              'Given: AB is a chord of a circle with centre O, and OM ⊥ AB.',
              'To Prove: M is the midpoint of AB, i.e., mAM = mBM.',
              'Construction: Join O to A and O to B.',
              'Proof (Right ΔOAM ≅ ΔOBM): Hypotenuse OA ≅ OB (radii), ∠OMA ≅ ∠OMB = 90° (Given), OM ≅ OM (Common). By H.S. ≅ H.S., ΔOAM ≅ ΔOBM ⇒ AM ≅ BM.'
            ],
            qUr: 'مسئلہ 9.3: دائرے کے مرکز سے وتر پر گرایا گیا عمود اس وتر کی تنصیف کرتا ہے۔',
            aPointsUr: [
              'معلوم: O مرکز والے دائرے میں AB وتر ہے اور OM ⊥ AB۔',
              'مطلوب: mAM = mBM۔',
              'عمل: O کو A اور B سے ملائیں۔',
              'ثبوت: قائمہ مثلث OAM اور OBM میں وتر OA ≅ OB (رداس)، OM ≅ OM (مشترک) اور ∠OMA = ∠OMB = 90°۔ پس وتر ضلع موضوعہ سے مثلثیں متماثل ہیں، اس لیے mAM = mBM۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: 'The angle in a semi-circle is always a:',
            optionsEn: ['Acute angle', 'Right angle (90°)', 'Obtuse angle', 'Reflex angle'],
            qUr: 'نصف دائرے میں بننے والا محصور زاویہ ہمیشہ ہوتا ہے:',
            optionsUr: ['حادہ زاویہ', 'قائمہ زاویہ (90°)', 'منفرجہ زاویہ', 'معکوس زاویہ'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '10th-computer',
    classLevel: '10th',
    subjectEn: 'Computer Science',
    subjectUr: 'کمپیوٹر سائنس',
    stream: 'Science',
    totalMarks: 50,
    objectiveMarks: 10,
    subjectiveMarks: 40,
    practicalMarks: 25,
    pairingSummaryEn: 'MCQs: 10 · Short Q2 (Ch 1, 2) · Short Q3 (Ch 3, 4) · Short Q4 (Ch 5) · Long Qs: Attempt 2 of 3 (C Programs / Loops / Functions).',
    pairingSummaryUr: 'معروضی: 10 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات (C پروگرامز، لوپس اور فنکشنز میں سے 2 حل کریں)۔',
    chapters: [
      {
        id: '10-cs-ch1-5',
        chapterNo: 1,
        titleEn: 'C Programming, User Interaction, Conditions, Loops & Functions (Ch 1–5)',
        titleUr: 'سی پروگرامنگ، ان پٹ/آؤٹ پٹ، شرائط، لوپس اور فنکشنز (باب 1 تا 5)',
        boardWeightage: '10 MCQs · 12 Short Qs · 2 Long C Programs',
        summaryEn: 'Complete Class 10 C Language notes: Variables/Data types (int, float, char), printf() & scanf() format specifiers (%d, %f, %c), operators, if/else & switch, for/while/do-while loops, arrays, and user-defined functions.',
        summaryUr: 'دسویں کلاس سی لینگویج کے مکمل نوٹس: ڈیٹا ٹائپس، printf اور scanf، آپریٹرز، if-else، for اور while لوپس، ایرے اور فنکشنز۔',
        definitions: [
          {
            termEn: 'Format Specifiers in C (%d, %f, %c)',
            defEn: '%d for int (integer), %f for float (decimal), %c for char (single character); \\n for newline, \\t for tab escape sequences.',
            termUr: 'سی لینگویج میں فارمیٹ سپیسفائرز',
            defUr: 'صحیح عدد کے لیے %d، اعشاری کے لیے %f اور حرف کے لیے %c استعمال ہوتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between = (Assignment) and == (Equal-to Relational) operators in C.',
            aEn: '= assigns a value to a variable (e.g., x = 5). == compares two values for equality and returns 1 (true) or 0 (false) (e.g., if (x == 5)).',
            qUr: 'سی لینگویج میں = اور == آپریٹرز میں فرق لکھیں۔',
            aUr: '= ویری ایبل میں قیمت محفوظ کرنے (Assignment) کے لیے جبکہ == دو قیمتوں کا موازنہ کرنے (Relational) کے لیے استعمال ہوتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Write a C program using a for loop to print the multiplication table of a number entered by the user.',
            aPointsEn: [
              '#include <stdio.h>',
              'int main() { int n, i; printf("Enter number: "); scanf("%d", &n);',
              'for (i = 1; i <= 10; i++) { printf("%d x %d = %d\\n", n, i, n * i); }',
              'return 0; }'
            ],
            qUr: 'for لوپ کی مدد سے صارف کے دیے گئے عدد کا پہاڑہ (Table) پرنٹ کرنے کا C پروگرام لکھیں۔',
            aPointsUr: [
              'پہلے scanf("%d", &n) سے صارف سے عدد لیں، پھر for(i=1; i<=10; i++) لوپ چلا کر printf سے پہاڑہ پرنٹ کریں۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: 'Which function is used to take formatted input from the keyboard in C?',
            optionsEn: ['printf()', 'scanf()', 'getch()', 'main()'],
            qUr: 'C زبان میں کی بورڈ سے ان پٹ لینے کے لیے کون سا فنکشن استعمال ہوتا ہے؟',
            optionsUr: ['printf()', 'scanf()', 'getch()', 'main()'],
            correctIndex: 1
          }
        ]
      }
    ]
  }
];
