import { BiseNoteSubject } from './biseNotesTypes';

export const BISE_NOTES_9TH_SCIENCE: BiseNoteSubject[] = [
  {
    id: '9th-physics',
    classLevel: '9th',
    subjectEn: 'Physics',
    subjectUr: 'طبیعیات',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 (Ch 1–9) · Short Q2 (Ch 1, 2, 3) · Short Q3 (Ch 4, 5, 6) · Short Q4 (Ch 7, 8, 9) · Long Q5 (Ch 1/2/3), Q6 (Ch 4/5/6), Q7 (Ch 7/8/9) — Attempt 2 of 3 Long Qs.',
    pairingSummaryUr: 'معروضی: 12 نمبر (باب 1 تا 9) · مختصر سوالات Q2 (باب 1، 2، 3) · Q3 (باب 4، 5، 6) · Q4 (باب 7، 8، 9) · تفصیلی سوالات Q5 تا Q7 (کوئی سے 2 حل کریں)۔',
    chapters: [
      {
        id: '9-phy-ch1',
        chapterNo: 1,
        titleEn: 'Physical Quantities & Measurement',
        titleUr: 'طبیعی مقداریں اور پیمائش',
        boardWeightage: '1–2 MCQs · 3 Short Qs · Optional Long/Numerical',
        summaryEn: 'Covers SI base & derived quantities, prefixes, scientific notation, vernier callipers (least count 0.01 cm), screw gauge (least count 0.01 mm), physical balance, stopwatch, and significant figures.',
        summaryUr: 'اس باب میں بنیادی اور ماخوذ مقداریں، ایس آئی یونٹس، سابقے، سائنسی ترقیم، ورنیئر کیلیپرز، سکرو گیج اور اہم ہندسوں کی پیمائش شامل ہے۔',
        definitions: [
          {
            termEn: 'Base Quantities',
            defEn: 'The seven fundamental physical quantities on the basis of which other quantities are expressed: length, mass, time, electric current, temperature, intensity of light, and amount of substance.',
            termUr: 'بنیادی مقداریں',
            defUr: 'وہ سات بنیادی طبیعی مقداریں جن کی بنیاد پر دوسری مقداریں اخذ کی جاتی ہیں: لمبائی، کمیت، وقت، برقی رو، درجہ حرارت، روشنی کی شدت اور مادے کی مقدار۔',
            formula: '7 SI Base Units: m, kg, s, A, K, cd, mol'
          },
          {
            termEn: 'Least Count of Vernier Callipers',
            defEn: 'The minimum length that can be measured accurately with a vernier callipers is called its least count (0.1 mm or 0.01 cm).',
            termUr: 'ورنیئر کیلیپرز کا لیسٹ کاؤنٹ',
            defUr: 'ورنیئر کیلیپرز سے کم سے کم درست پیمائش کو اس کا لیسٹ کاؤنٹ یا ورنیئر کانسٹنٹ کہتے ہیں (0.01 سینٹی میٹر)۔',
            formula: 'L.C. = 1 mm / 10 = 0.1 mm = 0.01 cm'
          },
          {
            termEn: 'Significant Figures',
            defEn: 'All the accurately known digits and the first doubtful digit in an expression or measurement are called significant figures.',
            termUr: 'اہم ہندسے',
            defUr: 'کسی پیمائش میں تمام درست معلوم ہندسے اور پہلا مشکوک ہندسہ اہم ہندسے کہلاتے ہیں۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between base quantities and derived quantities with examples.',
            aEn: 'Base quantities are the minimum set of 7 independent physical quantities (e.g., length, mass, time). Derived quantities are expressed in terms of base quantities (e.g., speed = distance/time, area = length × width, force = mass × acceleration).',
            qUr: 'بنیادی مقداروں اور ماخوذ مقداروں میں مثالوں کے ساتھ فرق بیان کریں۔',
            aUr: 'بنیادی مقداریں وہ سات مقداریں ہیں جن سے دیگر مقداریں حاصل کی جاتی ہیں (مثلاً لمبائی، کمیت، وقت)۔ ماخوذ مقداریں بنیادی مقداروں کے ملاپ سے بنتی ہیں (مثلاً سپیڈ، رقبہ، فورس، حجم)۔',
            boardTag: 'BISE SGD Repeated'
          },
          {
            qEn: 'What is zero error and zero correction in a Screw Gauge?',
            aEn: 'If the zero of the circular scale does not coincide with the datum line on the main scale when the spindle touches the anvil, zero error exists. If circular scale zero is below the datum line, zero error is positive (correction is subtracted); if above, zero error is negative (correction is added).',
            qUr: 'سکرو گیج میں زیرو ایرر اور زیرو کریکشن سے کیا مراد ہے؟',
            aUr: 'جب سکرو گیج کے جبڑے بند ہوں اور سرکلر سکیل کا صفر مین سکیل کی خطِ حوالہ سے نہ ملے تو زیرو ایرر ہوتا ہے۔ اگر صفر خطِ حوالہ سے نیچے ہو تو پازیٹو اور اوپر ہو تو نیگیٹو زیرو ایرر ہوتا ہے۔'
          },
          {
            qEn: 'Express 0.000025 m and 380,000,000 m in scientific notation.',
            aEn: '0.000025 m = 2.5 × 10⁻⁵ m; 380,000,000 m = 3.8 × 10⁸ m.',
            qUr: '0.000025 m اور 380,000,000 m کو سائنسی ترقیم میں لکھیں۔',
            aUr: '0.000025 m = 2.5 × 10⁻⁵ m اور 380,000,000 m = 3.8 × 10⁸ m۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe the construction, least count, and working of a Micrometer Screw Gauge.',
            aPointsEn: [
              'Purpose: Used to measure very small thicknesses/diameters accurately up to 0.01 mm (0.001 cm).',
              'Main Parts: U-shaped metal frame, anvil, spindle, sleeve with main scale (mm), and thimble with circular scale (100 divisions).',
              'Pitch & Least Count: Pitch = distance moved by spindle in 1 complete rotation = 1 mm. L.C. = Pitch / No. of circular scale divisions = 1 mm / 100 = 0.01 mm.',
              'Measurement Formula: Total Reading = Main Scale Reading + (Circular Scale Coinciding Division × 0.01 mm) ± Zero Correction.'
            ],
            qUr: 'مائیکرومیٹر سکرو گیج کی ساخت، لیسٹ کاؤنٹ اور پیمائش کا طریقہ تفصیل سے بیان کریں۔',
            aPointsUr: [
              'مقصد: باریک تاروں کا قطر یا کاغذ کی موٹائی 0.01 ملی میٹر تک درست ناپنے کے لیے استعمال ہوتا ہے۔',
              'اہم حصے: U شکل کا فریم، اینول، سپنڈل، مین سکیل (سلیو) اور سرکلر سکیل (تھمبل جس پر 100 درجے ہوتے ہیں)۔',
              'پچ اور لیسٹ کاؤنٹ: ایک مکمل چکر میں طے کردہ فاصلہ 1 mm ہے، پس L.C. = 1 mm / 100 = 0.01 mm۔',
              'کُل پیمائش: مین سکیل ریڈنگ + (سرکلر سکیل ریڈنگ × 0.01 mm) ± زیرو کریکشن۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'The number of base units in SI system is:',
            optionsEn: ['3', '6', '7', '9'],
            qUr: 'انٹرنیشنل سسٹم آف یونٹس (SI) میں بنیادی یونٹس کی تعداد ہے:',
            optionsUr: ['3', '6', '7', '9'],
            correctIndex: 2,
            explanationEn: 'There are 7 SI base units: metre, kilogram, second, ampere, kelvin, candela, and mole.'
          },
          {
            qEn: 'Which instrument is most suitable to measure the internal diameter of a test tube?',
            optionsEn: ['Metre rule', 'Vernier Callipers', 'Screw Gauge', 'Measuring Tape'],
            qUr: 'ٹیسٹ ٹیوب کا اندرونی قطر معلوم کرنے کے لیے موزوں ترین آلہ کون سا ہے؟',
            optionsUr: ['میٹر راڈ', 'ورنیئر کیلیپرز', 'سکرو گیج', 'پیمائشی فیتہ'],
            correctIndex: 1
          },
          {
            qEn: 'The number of significant figures in 0.0270 g is:',
            optionsEn: ['2', '3', '4', '5'],
            qUr: '0.0270 گرام میں اہم ہندسوں کی تعداد کتنی ہے؟',
            optionsUr: ['2', '3', '4', '5'],
            correctIndex: 1,
            explanationEn: 'Leading zeros are not significant; trailing zero after decimal (0) is significant, so 2, 7, 0 = 3 significant figures.'
          }
        ]
      },
      {
        id: '9-phy-ch2',
        chapterNo: 2,
        titleEn: 'Kinematics',
        titleUr: 'حرکیات (کائنی میٹکس)',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long Derivation / Numerical',
        summaryEn: 'Types of motion (translatory, rotatory, vibratory), scalars & vectors, distance vs displacement, speed vs velocity, acceleration, distance-time & speed-time graphs, and the 3 equations of motion.',
        summaryUr: 'حرکت کی اقسام، سکیلر اور ویکٹر مقداریں، فاصلہ اور ڈسپلیسمنٹ، سپیڈ اور ولاسٹی، ایکسلریشن، گراف اور حرکت کی تینوں مساواتوں کا اخذ۔',
        definitions: [
          {
            termEn: 'Uniform Acceleration',
            defEn: 'A body has uniform acceleration if it has equal changes in velocity in equal intervals of time, however short the intervals may be.',
            termUr: 'یکساں ایکسلریشن',
            defUr: 'اگر وقت کے برابر وقفوں میں کسی جسم کی ولاسٹی میں یکساں تبدیلی واقع ہو تو اسے یکساں ایکسلریشن کہتے ہیں۔',
            formula: 'a = (vf - vi) / t  [Unit: m s⁻²]'
          },
          {
            termEn: 'Three Equations of Motion',
            defEn: 'Mathematical relations connecting initial velocity (vi), final velocity (vf), uniform acceleration (a), time (t), and distance (S).',
            termUr: 'حرکت کی تین مساواتیں',
            defUr: 'ابتدائی ولاسٹی، آخری ولاسٹی، ایکسلریشن، وقت اور فاصلے کے درمیان ریاضیاتی مساواتیں۔',
            formula: '1) vf = vi + at   2) S = vit + ½at²   3) 2aS = vf² - vi²'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between distance and displacement.',
            aEn: 'Distance is the total length of path between two points; it is a scalar quantity (S). Displacement is the shortest directed distance between two points; it is a vector quantity (d).',
            qUr: 'فاصلہ اور ڈسپلیسمنٹ میں فرق واضح کریں۔',
            aUr: 'دو نقاط کے درمیان راستے کی کُل لمبائی کو فاصلہ کہتے ہیں (یہ سکیلر مقدار ہے)۔ دو نقاط کے درمیان کم سے کم سمت والے فاصلے کو ڈسپلیسمنٹ کہتے ہیں (یہ ویکٹر مقدار ہے)۔',
            boardTag: 'BISE SGD Repeated'
          },
          {
            qEn: 'Can a body moving at a constant speed have acceleration?',
            aEn: 'Yes, if it moves along a curved or circular path, because its direction of velocity changes continuously even though magnitude (speed) stays constant.',
            qUr: 'کیا مستقل سپیڈ سے حرکت کرتے ہوئے جسم میں ایکسلریشن ہو سکتا ہے؟',
            aUr: 'جی ہاں! اگر جسم دائرے میں حرکت کرے تو سپیڈ یکساں رہنے کے باوجود ولاسٹی کی سمت مسلسل بدلتی ہے جس سے سنٹری پیٹل ایکسلریشن پیدا ہوتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Derive the Second Equation of Motion: S = vit + ½at² using speed-time graph.',
            aPointsEn: [
              'Consider a body moving with initial velocity vi at t = 0 and reaching final velocity vf in time t along a straight line AB on a speed-time graph.',
              'Total distance S covered equals the area under the speed-time line AB (trapezium OABD).',
              'Split trapezium OABD into rectangle OACD (width t, height vi) and triangle ABC (base t, height = vf - vi = at).',
              'Area of rectangle OACD = vi × t. Area of triangle ABC = ½ × base × height = ½ × t × (at) = ½at².',
              'Adding both areas: S = vit + ½at² (Proved).'
            ],
            qUr: 'سپیڈ ٹائم گراف کی مدد سے حرکت کی دوسری مساوات S = vit + ½at² اخذ کریں۔',
            aPointsUr: [
              'فرض کریں ایک جسم ابتدائی ولاسٹی vi سے یکساں ایکسلریشن a کے ساتھ وقت t میں آخری ولاسٹی vf حاصل کرتا ہے۔',
              'سپیڈ ٹائم گراف میں خط AB کے نیچے کا کُل رقبہ طے شدہ فاصلے S کے برابر ہوتا ہے۔',
              'مجموعی شکل OABD کو مستطیل OACD اور مثلث ABC میں تقسیم کریں۔',
              'مستطیل کا رقبہ = vi × t اور مثلث کا رقبہ = ½ × t × at = ½at²۔',
              'دونوں کو جمع کرنے سے: S = vit + ½at² ثابت ہوا۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Area under a speed-time graph represents:',
            optionsEn: ['Acceleration', 'Velocity', 'Distance', 'Force'],
            qUr: 'سپیڈ ٹائم گراف کے نیچے والا رقبہ کس کو ظاہر کرتا ہے؟',
            optionsUr: ['ایکسلریشن', 'ولاسٹی', 'فاصلہ', 'فورس'],
            correctIndex: 2
          },
          {
            qEn: 'A train is moving at a speed of 36 km/h. Its speed expressed in m/s is:',
            optionsEn: ['10 m/s', '20 m/s', '25 m/s', '30 m/s'],
            qUr: 'ایک ٹرین 36 km/h کی سپیڈ سے چل رہی ہے، m/s میں اس کی سپیڈ ہو گی:',
            optionsUr: ['10 m/s', '20 m/s', '25 m/s', '30 m/s'],
            correctIndex: 0,
            explanationEn: '36 × 1000 / 3600 = 10 m/s.'
          }
        ]
      },
      {
        id: '9-phy-ch3',
        chapterNo: 3,
        titleEn: 'Dynamics',
        titleUr: 'ڈائنامکس',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long / Numerical',
        summaryEn: 'Force, inertia, momentum, Newton’s 3 Laws of Motion, F = ma, mass vs weight, tension in a string (Atwood machine), law of conservation of momentum, friction and rolling friction, centripetal force.',
        summaryUr: 'فورس، انرشا، مومینٹم، نیوٹن کے حرکت کے تین قوانین، کمیت اور وزن میں فرق، مومینٹم کے بقاء کا قانون، رگڑ اور سنٹری پیٹل فورس۔',
        definitions: [
          {
            termEn: 'Newton’s Second Law of Motion',
            defEn: 'When a net force acts on a body, it produces acceleration in the body in the direction of the net force. The magnitude of acceleration is directly proportional to the net force and inversely proportional to the mass.',
            termUr: 'نیوٹن کا حرکت کا دوسرا قانون',
            defUr: 'جب کسی جسم پر نیٹ فورس عمل کرے تو اس میں فورس کی سمت میں ایکسلریشن پیدا ہوتا ہے جو فورس کے راست متناسب اور کمیت کے بالعکس متناسب ہوتا ہے۔',
            formula: 'F = ma   (1 N = 1 kg·m/s²)'
          },
          {
            termEn: 'Centripetal Force',
            defEn: 'The force that keeps a body moving in a circular path by continuously pulling it towards the center of the circle.',
            termUr: 'سنٹری پیٹل فورس',
            defUr: 'وہ فورس جو کسی جسم کو دائرے میں حرکت کرنے پر مجبور رکھتی ہے اور اس کا رخ دائرے کے مرکز کی طرف ہوتا ہے۔',
            formula: 'Fc = mv² / r'
          }
        ],
        shortQuestions: [
          {
            qEn: 'State the Law of Conservation of Momentum with its mathematical formula.',
            aEn: 'The total momentum of an isolated system of two or more interacting bodies always remains constant: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.',
            qUr: 'مومینٹم کے بقاء کا قانون مع مساوات بیان کریں۔',
            aUr: 'دو یا دو سے زیادہ اجسام کے ایک آئیسولیٹڈ سسٹم کا مجموعی مومینٹم ہمیشہ مستقل رہتا ہے: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂۔',
            boardTag: 'BISE SGD Repeated'
          },
          {
            qEn: 'Write two advantages and two disadvantages of friction.',
            aEn: 'Advantages: (1) Enables walking on the ground without slipping, (2) Allows brakes to stop vehicles. Disadvantages: (1) Causes wear and tear of machine parts, (2) Wastes useful mechanical energy as heat.',
            qUr: 'رگڑ (فرکشن) کے دو فائدے اور دو نقصانات لکھیں۔',
            aUr: 'فائدے: (1) زمین پر چلنا ممکن بناتی ہے، (2) گاڑیوں کی بریک لگانے میں مدد دیتی ہے۔ نقصانات: (1) مشینوں کے پرزے گھس جاتے ہیں، (2) توانائی حرارت کی شکل میں ضائع ہوتی ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'State and explain Newton’s Second Law of Motion and prove F = ma.',
            aPointsEn: [
              'Statement: Net force F produces acceleration a directly proportional to F (a ∝ F) and inversely proportional to mass m (a ∝ 1/m).',
              'Combining relations: a ∝ F/m  ⇒  F ∝ ma  ⇒  F = k·m·a.',
              'In SI units, k = 1 by defining 1 Newton as the force producing 1 m/s² acceleration in a 1 kg mass.',
              'Therefore F = ma, where unit of force is Newton (N).'
            ],
            qUr: 'نیوٹن کے حرکت کے دوسرے قانون کی وضاحت کریں اور F = ma ثابت کریں۔',
            aPointsUr: [
              'بیان: کسی جسم میں پیدا ہونے والا ایکسلریشن نیٹ فورس کے راست متناسب (a ∝ F) اور کمیت کے بالعکس متناسب (a ∝ 1/m) ہوتا ہے۔',
              'ملاپ سے: a ∝ F/m یعنی F = kma۔',
              'ایس آئی یونٹ میں ایک نیوٹن کی تعریف کے تحت مستقل مقدار k = 1 لی جاتی ہے۔',
              'پس F = ma حاصل ہوتا ہے اور فورس کا یونٹ نیوٹن (N) ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'The SI unit of momentum is:',
            optionsEn: ['kg·m/s²', 'N·s', 'N/m', 'kg/m'],
            qUr: 'مومینٹم کا ایس آئی یونٹ ہے:',
            optionsUr: ['kg·m/s²', 'N·s', 'N/m', 'kg/m'],
            correctIndex: 1
          },
          {
            qEn: 'Coefficient of friction μ between two surfaces equals:',
            optionsEn: ['Fs / R', 'R / Fs', 'Fs × R', 'm × g'],
            qUr: 'دو سطحوں کے درمیان کوفیشنٹ آف فرکشن μ برابر ہوتا ہے:',
            optionsUr: ['Fs / R', 'R / Fs', 'Fs × R', 'm × g'],
            correctIndex: 0
          }
        ]
      },
      {
        id: '9-phy-ch4',
        chapterNo: 4,
        titleEn: 'Turning Effect of Forces',
        titleUr: 'فورسز کے گھمانے کا اثر',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long / Numerical',
        summaryEn: 'Like/unlike parallel forces, addition of forces, resolution of forces into perpendicular components (Fx = F cosθ, Fy = F sinθ), torque/moment of force, centre of gravity, couple, and states of equilibrium.',
        summaryUr: 'متوازی فورسز، فورسز کی تحلیل، ٹارک (مومینٹ آف فورس)، سینٹر آف گریویٹی، کپل اور ایکولبریم کی شرائط و اقسام۔',
        definitions: [
          {
            termEn: 'Torque (Moment of a Force)',
            defEn: 'The turning effect of a force about an axis of rotation, equal to the product of force and moment arm.',
            termUr: 'ٹارک (فورس کا مومینٹ)',
            defUr: 'کسی فورس کے گھمانے کے اثر کو ٹارک کہتے ہیں، جو فورس اور مومینٹ آرم کے حاصل ضرب کے برابر ہوتا ہے۔',
            formula: 'τ = F × L   [Unit: N·m]'
          }
        ],
        shortQuestions: [
          {
            qEn: 'State the first and second conditions for equilibrium.',
            aEn: 'First condition: Sum of all forces acting on a body is zero (ΣF = 0, ΣFx = 0, ΣFy = 0). Second condition: Sum of all torques acting on a body is zero (Στ = 0).',
            qUr: 'ایکولبریم کی پہلی اور دوسری شرط بیان کریں۔',
            aUr: 'پہلی شرط: جسم پر عمل کرنے والی تمام فورسز کا مجموعہ صفر ہو (ΣF = 0)۔ دوسری شرط: جسم پر عمل کرنے والے تمام ٹارکس کا مجموعہ صفر ہو (Στ = 0)۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'How can a force F be resolved into its perpendicular components Fx and Fy? Derive formulas.',
            aPointsEn: [
              'Draw force vector OA of magnitude F making angle θ with the x-axis.',
              'Drop perpendicular AB from tip A onto the x-axis so OB = Fx (horizontal) and BA = Fy (vertical).',
              'In right-angled triangle OBA: cos θ = OB/OA = Fx/F  ⇒  Fx = F cos θ.',
              'Similarly sin θ = BA/OA = Fy/F  ⇒  Fy = F sin θ. Magnitude F = √(Fx² + Fy²) and θ = tan⁻¹(Fy/Fx).'
            ],
            qUr: 'کسی فورس F کو اس کے عمودی کمپونینٹس Fx اور Fy میں کیسے تحلیل کیا جاتا ہے؟ اخذ کریں۔',
            aPointsUr: [
              'ویکٹر OA کو x محور سے زاویہ θ پر بنائیں اور نقطہ A سے عمود AB گرائیں۔',
              'قائمہ مثلث OBA میں افقی جزو Fx = OB اور عمودی جزو Fy = BA ہے۔',
              'مثلث سے cos θ = Fx / F  ⇒  Fx = F cos θ۔',
              'اور sin θ = Fy / F  ⇒  Fy = F sin θ۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Two equal and opposite parallel forces acting along different lines form a:',
            optionsEn: ['Resultant', 'Torque', 'Couple', 'Equilibrium'],
            qUr: 'دو برابر مگر مخالف متوازی فورسز جو مختلف خطوط پر عمل کریں، بناتی ہیں:',
            optionsUr: ['رزلٹنٹ', 'ٹارک', 'کپل', 'ایکولبریم'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '9-phy-ch5',
        chapterNo: 5,
        titleEn: 'Gravitation',
        titleUr: 'گریوی ٹیشن',
        boardWeightage: '1 MCQ · 2–3 Short Qs · 1 Long Derivation',
        summaryEn: 'Newton’s Law of Universal Gravitation (F = G m₁m₂/r²), mass of Earth (Me = gR²/G), variation of g with altitude, artificial satellites and orbital speed.',
        summaryUr: 'نیوٹن کا گریوی ٹیشن کا قانون، زمین کی کمیت کا حساب، بلندی کے ساتھ g کی تبدیلی اور مصنوعی سیارچے۔',
        definitions: [
          {
            termEn: 'Law of Gravitation',
            defEn: 'Every body in the universe attracts every other body with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers.',
            termUr: 'گریوی ٹیشن کا قانون',
            defUr: 'کائنات میں ہر جسم دوسرے جسم کو ایک فورس سے کھینچتا ہے جو ان کی کمیتوں کے حاصل ضرب کے راست اور درمیانی فاصلے کے مربع کے بالعکس متناسب ہے۔',
            formula: 'F = G (m₁m₂) / d² ,  G = 6.673 × 10⁻¹¹ N·m²/kg²'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why does the value of g decrease with altitude?',
            aEn: 'Since gh = G·Me / (R + h)², as altitude h increases, the distance from Earth’s center increases, so gravitational acceleration g decreases.',
            qUr: 'بلندی پر جانے سے g کی قیمت کیوں کم ہوتی ہے؟',
            aUr: 'چونکہ gh = G·Me / (R + h)²، بلندی h بڑھنے سے زمین کے مرکز سے فاصلہ بڑھتا ہے اس لیے g کی قیمت کم ہو جاتی ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Calculate the Mass of the Earth (Me) using Newton’s Law of Gravitation.',
            aPointsEn: [
              'Gravitational force on an object of mass m on Earth’s surface (radius R) is F = G·m·Me / R².',
              'This force equals the weight of the object: F = W = m·g.',
              'Equating both: m·g = G·m·Me / R²  ⇒  Me = (g·R²) / G.',
              'Substituting g = 10 m/s², R = 6.4 × 10⁶ m, G = 6.673 × 10⁻¹¹ gives Me ≈ 6.0 × 10²⁴ kg.'
            ],
            qUr: 'نیوٹن کے گریوی ٹیشن کے قانون کی مدد سے زمین کی کمیت (Me) معلوم کریں۔',
            aPointsUr: [
              'زمین کی سطح پر کمیت m کے جسم پر کششِ ثقل کی فورس F = G·m·Me / R² ہے۔',
              'یہ فورس جسم کے وزن W = mg کے برابر ہوتی ہے، پس mg = G·m·Me / R²۔',
              'کمیت m کٹ جانے سے Me = gR² / G حاصل ہوتا ہے۔',
              'قیمتیں درج کرنے سے زمین کی کمیت Me ≈ 6.0 × 10²⁴ kg نکلتی ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Value of gravitational constant G in SI units is:',
            optionsEn: ['6.673 × 10⁻¹¹ N·m²/kg²', '9.8 m/s²', '6.4 × 10⁶ m', '6.0 × 10²⁴ kg'],
            qUr: 'گریوی ٹیشنل کانسٹنٹ G کی قیمت ایس آئی یونٹس میں ہے:',
            optionsUr: ['6.673 × 10⁻¹¹ N·m²/kg²', '9.8 m/s²', '6.4 × 10⁶ m', '6.0 × 10²⁴ kg'],
            correctIndex: 0
          }
        ]
      },
      {
        id: '9-phy-ch6',
        chapterNo: 6,
        titleEn: 'Work & Energy',
        titleUr: 'ورک اور انرجی',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long Derivation / Numerical',
        summaryEn: 'Work (W = FS cosθ), Joule, Kinetic Energy (½mv²), Potential Energy (mgh), forms of energy, E = mc², efficiency, and power (P = W/t).',
        summaryUr: 'ورک، جول، کائنیٹک انرجی، پوٹینشل انرجی، انرجی کی اقسام، مساوات E = mc²، ایفیشنسی اور پاور۔',
        definitions: [
          {
            termEn: 'Kinetic Energy & Potential Energy',
            defEn: 'Kinetic Energy (K.E. = ½mv²) is energy possessed by a body due to motion. Gravitational Potential Energy (P.E. = mgh) is energy possessed due to position in a gravitational field.',
            termUr: 'کائنیٹک انرجی اور پوٹینشل انرجی',
            defUr: 'حرکت کی وجہ سے موجود انرجی کو کائنیٹک انرجی (½mv²) اور بلندی یا پوزیشن کی وجہ سے موجود انرجی کو پوٹینشل انرجی (mgh) کہتے ہیں۔',
            formula: 'K.E. = ½mv²   |   P.E. = mgh   |   P = W / t'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Define Power and its SI unit Watt.',
            aEn: 'Power is the rate of doing work (P = W/t). One Watt is the power of a body if it does work at the rate of 1 Joule per second.',
            qUr: 'پاور اور اس کے ایس آئی یونٹ واٹ کی تعریف کریں۔',
            aUr: 'ورک کرنے کی شرح کو پاور کہتے ہیں (P = W/t)۔ اگر کوئی جسم فی سیکنڈ 1 جول ورک کرے تو اس کی پاور 1 واٹ کہلاتی ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Derive the formula for Kinetic Energy: K.E. = ½mv².',
            aPointsEn: [
              'Consider a body of mass m moving with velocity vi = v, brought to rest (vf = 0) by an opposing force F over distance S.',
              'Work done against force equals initial kinetic energy: K.E. = F × S.',
              'From F = ma, a = -F/m. Using 3rd equation 2aS = vf² - vi² ⇒ 2(-F/m)S = 0 - v².',
              'Simplifying gives FS = ½mv², therefore K.E. = ½mv².'
            ],
            qUr: 'کائنیٹک انرجی کا فارمولا K.E. = ½mv² اخذ کریں۔',
            aPointsUr: [
              'فرض کریں کمیت m کا جسم ولاسٹی v سے حرکت کر رہا ہے اور مخالف فورس F فاصلہ S طے کرنے پر اسے روک دیتی ہے۔',
              'کی گئی کائنیٹک انرجی برابر ہے مخالف ورک کے: K.E. = F × S۔',
              'تیسری مساوات 2aS = vf² - vi² میں vf = 0 اور a = -F/m درج کریں۔',
              'حل کرنے سے K.E. = ½mv² حاصل ہوتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Work done will be zero when the angle between force and displacement is:',
            optionsEn: ['0°', '45°', '60°', '90°'],
            qUr: 'ورک صفر ہو گا جب فورس اور ڈسپلیسمنٹ کے درمیان زاویہ ہو:',
            optionsUr: ['0°', '45°', '60°', '90°'],
            correctIndex: 3
          }
        ]
      },
      {
        id: '9-phy-ch7',
        chapterNo: 7,
        titleEn: 'Properties of Matter',
        titleUr: 'مادے کی خصوصیات',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long / Pascal / Hooke Law',
        summaryEn: 'Kinetic molecular model, density, pressure (P = F/A), atmospheric pressure, Pascal’s Law (hydraulic press), Archimedes Principle, upthrust, elasticity, stress, strain, Hooke’s Law, Young’s Modulus.',
        summaryUr: 'مادے کا کائنیٹک مالیکیولر ماڈل، کثافت، پریشر، پاسکل کا قانون، ارشمیدس کا اصول، لچک، سٹریس، سٹرین اور ہُک کا قانون۔',
        definitions: [
          {
            termEn: 'Pascal’s Law & Hooke’s Law',
            defEn: 'Pascal’s Law: Pressure applied at any point of an enclosed liquid is transmitted equally in all directions. Hooke’s Law: Within elastic limit, strain is directly proportional to stress.',
            termUr: 'پاسکل کا قانون اور ہُک کا قانون',
            defUr: 'پاسکل: بند مائع پر لگایا گیا دباؤ ہر سمت میں برابر منتقل ہوتا ہے۔ ہُک: لچک کی حد کے اندر سٹریس سٹرین کے راست متناسب ہوتا ہے۔',
            formula: 'P = ρgh   |   Y = Stress / Strain = (F·L₀) / (A·ΔL)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'State Archimedes Principle.',
            aEn: 'When an object is totally or partially immersed in a liquid, an upthrust acts on it equal to the weight of the liquid it displaces.',
            qUr: 'ارشمیدس کا اصول بیان کریں۔',
            aUr: 'جب کسی جسم کو کسی مائع میں مکمل یا جزوی طور پر ڈبویا جائے تو اس پر اوپر کی طرف ایک اچھال کی فورس عمل کرتی ہے جو ہٹائے گئے مائع کے وزن کے برابر ہوتی ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Pascal’s Law and its application in a Hydraulic Press.',
            aPointsEn: [
              'A hydraulic press consists of two cylinders of cross-sectional areas a (small) and A (large) connected together and filled with fluid.',
              'Force F₁ applied on the small piston creates pressure P = F₁ / a.',
              'By Pascal’s Law, the same pressure P acts on the large piston, lifting load F₂ = P × A = F₁ × (A / a).',
              'Since A > a, a small force lifts a very heavy load (cars/cotton bales).'
            ],
            qUr: 'پاسکل کا قانون بیان کریں اور ہائیڈرولک پریس کی کارکردگی واضح کریں۔',
            aPointsUr: [
              'ہائیڈرولک پریس دو سلنڈروں پر مشتمل ہوتا ہے جن کے رقبے a (چھوٹا) اور A (بڑا) ہوتے ہیں۔',
              'چھوٹے پسٹن پر فورس F₁ لگانے سے دباؤ P = F₁/a پیدا ہوتا ہے۔',
              'پاسکل کے قانون کے مطابق یہی دباؤ بڑے پسٹن پر لگتا ہے، پس F₂ = F₁ × (A/a)۔',
              'یوں کم فورس سے بھاری بوجھ اٹھایا جاتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'SI unit of Pressure is Pascal, which is equal to:',
            optionsEn: ['1 N/m', '1 N/m²', '1 N·m', '1 kg/m³'],
            qUr: 'پریشر کا ایس آئی یونٹ پاسکل برابر ہے:',
            optionsUr: ['1 N/m', '1 N/m²', '1 N·m', '1 kg/m³'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-phy-ch8',
        chapterNo: 8,
        titleEn: 'Thermal Properties of Matter',
        titleUr: 'مادے کی حرارتی خصوصیات',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Numerical / Long',
        summaryEn: 'Temperature & heat, thermometer scales (Celsius, Kelvin, Fahrenheit), specific heat capacity (Q = mcΔT), latent heat of fusion & vaporization, evaporation, linear & volume thermal expansion.',
        summaryUr: 'درجہ حرارت اور حرارت، تھرمامیٹر پیمانے، حرارتِ مخصوصہ، مخفی حرارت اور حرارتی پھیلاؤ۔',
        definitions: [
          {
            termEn: 'Specific Heat Capacity',
            defEn: 'Amount of heat required to raise the temperature of 1 kg mass of a substance through 1 K.',
            termUr: 'حرارتِ مخصوصہ',
            defUr: 'کسی مادے کے 1 کلوگرام ماس کا درجہ حرارت 1 کیلون بڑھانے کے لیے درکار حرارت کی مقدار۔',
            formula: 'c = Q / (m·ΔT)   [Unit: J·kg⁻¹·K⁻¹]  |  T(K) = C + 273'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why does evaporation cause cooling?',
            aEn: 'During evaporation, high-energy molecules escape from the liquid surface, lowering the average kinetic energy of the remaining molecules and thus lowering the temperature.',
            qUr: 'عملِ تبخیر سے ٹھنڈک کیوں پیدا ہوتی ہے؟',
            aUr: 'عملِ تبخیر میں زیادہ کائنیٹک انرجی والے مالیکیول سطح سے نکل جاتے ہیں، جس سے باقی مالیکیولز کی اوسط انرجی اور درجہ حرارت کم ہو جاتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Linear Thermal Expansion in solids and derive L = L₀(1 + αΔT).',
            aPointsEn: [
              'Consider a metal rod of original length L₀ at temperature T₀. When heated to T, its length increases by ΔL = L - L₀.',
              'Experimentally, ΔL ∝ L₀ and ΔL ∝ ΔT, therefore ΔL = α·L₀·ΔT.',
              'Here α is the coefficient of linear thermal expansion (unit: K⁻¹).',
              'Final length: L = L₀ + ΔL = L₀(1 + αΔT).'
            ],
            qUr: 'ٹھوس اشیاء میں طولی حرارتی پھیلاؤ کی وضاحت کریں اور مساوات اخذ کریں۔',
            aPointsUr: [
              'فرض کریں ایک دھاتی سلاخ کی ابتدائی لمبائی L₀ ہے۔ حرارت دینے پر لمبائی میں اضافہ ΔL ہوتا ہے۔',
              'تجربات سے ثابت ہے کہ ΔL ∝ L₀ اور ΔL ∝ ΔT، پس ΔL = α L₀ ΔT۔',
              'یہاں α طولی حرارتی پھیلاؤ کا کوفیشنٹ ہے جس کا یونٹ K⁻¹ ہے۔',
              'حتمی لمبائی L = L₀(1 + αΔT)۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Water has maximum density at:',
            optionsEn: ['0 °C', '4 °C', '37 °C', '100 °C'],
            qUr: 'پانی کی کثافت کس درجہ حرارت پر سب سے زیادہ ہوتی ہے؟',
            optionsUr: ['0 °C', '4 °C', '37 °C', '100 °C'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-phy-ch9',
        chapterNo: 9,
        titleEn: 'Transfer of Heat',
        titleUr: 'حرارت کا انتقال',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long Q',
        summaryEn: 'Conduction, thermal conductivity (Q/t = kA(T₁-T₂)/L), conductors vs insulators, convection, land & sea breezes, gliding, radiation, greenhouse effect, Leslie cube & thermos flask.',
        summaryUr: 'ایصالِ حرارت (کنڈکشن)، حملِ حرارت (کنویکشن)، اشعاعِ حرارت (ریڈی ایشن)، نسیمِ بری و بحری اور تھرماس فلاسک۔',
        definitions: [
          {
            termEn: 'Rate of Flow of Heat (Thermal Conductivity)',
            defEn: 'Amount of heat flowing through a solid per second is directly proportional to cross-sectional area A and temperature difference ΔT, and inversely proportional to length L.',
            termUr: 'حرارت کے بہاؤ کی شرح',
            defUr: 'کسی ٹھوس جسم میں فی سیکنڈ گزرنے والی حرارت اس کے رقبے اور درجہ حرارت کے فرق کے راست اور موٹائی کے بالعکس متناسب ہوتی ہے۔',
            formula: 'Q/t = k·A·(T₁ - T₂) / L'
          }
        ],
        shortQuestions: [
          {
            qEn: 'What causes Land Breeze and Sea Breeze?',
            aEn: 'During the day, land heats up faster than sea; warm air rises over land and cool air blows from sea to land (Sea Breeze). At night, land cools faster; warm air rises over sea and cool air blows from land to sea (Land Breeze).',
            qUr: 'نسیمِ بری اور نسیمِ بحری کیسے چلتی ہیں؟',
            aUr: 'دن کو خشکی جلدی گرم ہوتی ہے تو سمندر سے ٹھنڈی ہوا خشکی کی طرف چلتی ہے (نسیمِ بحری)۔ رات کو خشکی جلدی ٹھنڈی ہوتی ہے تو خشکی سے سمندر کی طرف ہوا چلتی ہے (نسیمِ بری)۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Compare Conduction, Convection, and Radiation of heat with applications.',
            aPointsEn: [
              'Conduction: Transfer of heat through solids via vibrating atoms and free electrons without actual movement of matter (e.g., metal spoon).',
              'Convection: Transfer of heat in fluids (liquids/gases) by actual movement of heated molecules (e.g., sea breeze, room heaters).',
              'Radiation: Transfer of heat via electromagnetic infrared waves requiring no medium (e.g., sunlight reaching Earth).',
              'Thermos flask minimizes all three using vacuum (stops conduction/convection) and silvered walls (stops radiation).'
            ],
            qUr: 'ایصال، حمل اور اشعاعِ حرارت کا موازنہ اور تھرماس فلاسک میں ان کی روک تھام بیان کریں۔',
            aPointsUr: [
              'ایصال (Conduction): ٹھوس اشیاء میں ایٹموں کے ارتعاش اور آزاد الیکٹرانز سے حرارت کی منتقلی۔',
              'حمل (Convection): مائعات اور گیسوں میں گرم مالیکیولز کی اصل حرکت سے حرارت کی منتقلی۔',
              'اشعاع (Radiation): بغیر کسی واسطے کے برقی مقناطیسی لہروں کے ذریعے حرارت کا سفر (مثلاً سورج کی گرمی)۔',
              'تھرماس فلاسک میں خلا ایصال و حمل کو اور چمکدار دیواریں اشعاع کو روکتی ہیں۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'In gases, heat is mainly transferred by:',
            optionsEn: ['Molecular collision', 'Conduction', 'Convection', 'Magnetism'],
            qUr: 'گیسوں میں حرارت بنیادی طور پر کس طریقے سے منتقل ہوتی ہے؟',
            optionsUr: ['مالیکیولز کے تصادم', 'ایصال', 'حمل (کنویکشن)', 'مقناطیسیت'],
            correctIndex: 2
          }
        ]
      }
    ]
  },
  {
    id: '9th-chemistry',
    classLevel: '9th',
    subjectEn: 'Chemistry',
    subjectUr: 'کیمیا',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 · Short Q2 (Ch 1, 2, 3) · Short Q3 (Ch 4, 5, 6) · Short Q4 (Ch 7, 8) · Long Q5 (Ch 1, 2), Q6 (Ch 4, 5), Q7 (Ch 6, 7/8).',
    pairingSummaryUr: 'معروضی: 12 نمبر · مختصر سوالات Q2 (باب 1،2،3) · Q3 (باب 4،5،6) · Q4 (باب 7،8) · تفصیلی سوالات Q5 تا Q7۔',
    chapters: [
      {
        id: '9-chem-ch1',
        chapterNo: 1,
        titleEn: 'Fundamentals of Chemistry',
        titleUr: 'کیمیا کے بنیادی اصول',
        boardWeightage: '2 MCQs · 3 Short Qs · 1 Long Q',
        summaryEn: 'Branches of chemistry, elements/compounds/mixtures, atomic number & mass number, empirical vs molecular formulas, mole, Avogadro’s number (6.02 × 10²³), and chemical calculations.',
        summaryUr: 'کیمیا کی شاخیں، عنصر، مرکب اور آمیزہ، ایٹمی نمبر و ماس نمبر، ایمپریکل و مالیکیولر فارمولا، مول اور ایوگیڈرو نمبر۔',
        definitions: [
          {
            termEn: 'Mole & Avogadro’s Number',
            defEn: 'A mole is the atomic mass, molecular mass, or formula mass of a substance expressed in grams. It contains 6.02 × 10²³ particles (Avogadro’s number NA).',
            termUr: 'مول اور ایوگیڈرو نمبر',
            defUr: 'کسی شے کا ایٹمی، مالیکیولر یا فارمولا ماس اگر گراموں میں ظاہر کیا جائے تو ایک مول کہلاتا ہے۔ اس میں 6.02 × 10²³ ذرات ہوتے ہیں۔',
            formula: 'n = Given Mass / Molar Mass   |   NA = 6.02 × 10²³'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Compound and Mixture (any 3 points).',
            aEn: '1) Compound is formed by chemical combination in fixed ratio by mass; mixture is simple physical mixing in any ratio. 2) Constituents lose their original properties in a compound, but retain them in a mixture. 3) Compound has sharp melting/boiling point; mixture does not.',
            qUr: 'مرکب (کمپاؤنڈ) اور آمیزے (مکسچر) میں تین فرق تحریر کریں۔',
            aUr: '1) مرکب کیمیائی عمل اور مقررہ تناسب سے بنتا ہے جبکہ آمیزہ طبعی ملاپ سے کسی بھی تناسب میں بنتا ہے۔ 2) مرکب میں اجزاء اپنی خصوصیات کھو دیتے ہیں، آمیزے میں برقرار رہتی ہیں۔ 3) مرکب کا نقطہ پگھلاؤ مقرر ہوتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          },
          {
            qEn: 'Calculate the number of moles in 9 g of water (H₂O).',
            aEn: 'Molar mass of H₂O = 2(1) + 16 = 18 g/mol. Number of moles = 9 / 18 = 0.5 moles.',
            qUr: '9 گرام پانی (H₂O) میں مولز کی تعداد معلوم کریں۔',
            aUr: 'پانی کا مولر ماس = 18 g/mol۔ مولز کی تعداد = 9 / 18 = 0.5 مول۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Define Empirical and Molecular Formula with examples and explain how they are related.',
            aPointsEn: [
              'Empirical Formula: Simplest whole-number ratio of atoms present in a compound (e.g., CH for benzene, CH₂O for glucose).',
              'Molecular Formula: Actual number of atoms of each element in a molecule (e.g., C₆H₆ for benzene, C₆H₁₂O₆ for glucose).',
              'Relation: Molecular Formula = n × (Empirical Formula), where n = Molecular Mass / Empirical Formula Mass.'
            ],
            qUr: 'ایمپریکل فارمولا اور مالیکیولر فارمولا کی مثالوں اور باہمی تعلق کے ساتھ وضاحت کریں۔',
            aPointsUr: [
              'ایمپریکل فارمولا: کسی کمپاؤنڈ میں ایٹموں کی سادہ ترین عددی نسبت کو ظاہر کرتا ہے (مثلاً گلوکوز کے لیے CH₂O)۔',
              'مالیکیولر فارمولا: کسی مالیکیول میں ایٹموں کی اصل تعداد کو ظاہر کرتا ہے (مثلاً گلوکوز کے لیے C₆H₁₂O₆)۔',
              'تعلق: مالیکیولر فارمولا = n × ایمپریکل فارمولا۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'The empirical formula of glucose (C₆H₁₂O₆) is:',
            optionsEn: ['C₆H₁₂O₆', 'CH₂O', 'CHO', 'C₂H₄O₂'],
            qUr: 'گلوکوز (C₆H₁₂O₆) کا ایمپریکل فارمولا ہے:',
            optionsUr: ['C₆H₁₂O₆', 'CH₂O', 'CHO', 'C₂H₄O₂'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-chem-ch2',
        chapterNo: 2,
        titleEn: 'Structure of Atoms',
        titleUr: 'ایٹم کی ساخت',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long (Rutherford / Bohr)',
        summaryEn: 'Rutherford’s atomic model & defects, Bohr’s atomic theory postulates, electronic configuration (K, L, M, N shells & s, p subshells), and isotopes of H, C, Cl, U with medical/industrial uses.',
        summaryUr: 'ردرفورڈ اور بوہر کے ایٹمی ماڈل، الیکٹرانک کنفیگریشن اور آئسوٹوپس کے استعمالات۔',
        definitions: [
          {
            termEn: 'Isotopes',
            defEn: 'Atoms of the same element that have the same atomic number (Z) but different mass numbers (A) due to different numbers of neutrons.',
            termUr: 'آئسوٹوپس',
            defUr: 'ایک ہی عنصر کے ایسے ایٹم جن کا ایٹمی نمبر (پروٹانز) یکساں مگر ماس نمبر (نیوٹرانز کی تعداد کے فرق سے) مختلف ہو۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Write electronic configuration of Chlorine (Z=17) and Sodium (Z=11).',
            aEn: 'Sodium (₁₁Na): 1s², 2s², 2p⁶, 3s¹ (Shells: 2, 8, 1). Chlorine (₁₇Cl): 1s², 2s², 2p⁶, 3s², 3p⁵ (Shells: 2, 8, 7).',
            qUr: 'سوڈیم (Z=11) اور کلورین (Z=17) کی الیکٹرانک کنفیگریشن لکھیں۔',
            aUr: 'سوڈیم: 1s², 2s², 2p⁶, 3s¹۔ کلورین: 1s², 2s², 2p⁶, 3s², 3p⁵۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'State the main postulates of Bohr’s Atomic Model.',
            aPointsEn: [
              'Hydrogen atom consists of a tiny nucleus and electrons revolve in fixed circular orbits.',
              'Each orbit has fixed energy (quantized), so orbits are called energy levels (K, L, M, N).',
              'As long as an electron stays in a particular orbit, it neither radiates nor absorbs energy.',
              'Energy ΔE = E₂ - E₁ = hν is absorbed/emitted only when an electron jumps between orbits.'
            ],
            qUr: 'بوہر کے ایٹمی ماڈل کے اہم مفروضات بیان کریں۔',
            aPointsUr: [
              'الیکٹران نیوکلیس کے گرد مقررہ گول مداروں (انرجی لیولز) میں گردش کرتے ہیں۔',
              'ہر مدار کی ایک خاص توانائی ہوتی ہے، جب تک الیکٹران اپنے مدار میں رہے توانائی خارج یا جذب نہیں کرتا۔',
              'توانائی صرف اس وقت خارج یا جذب ہوتی ہے جب الیکٹران ایک مدار سے دوسرے مدار میں چھلانگ لگاتا ہے (ΔE = hν)۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Which isotope is used for the treatment of cancer in the body?',
            optionsEn: ['C-14', 'Co-60', 'U-235', 'I-131 (goiter)'],
            qUr: 'کون سا آئسوٹوپ جسم کے کینسر کے علاج میں استعمال ہوتا ہے؟',
            optionsUr: ['کاربن-14', 'کوبالٹ-60', 'یورینیم-235', 'آئیوڈین-131 (گھینگا)'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-chem-ch3',
        chapterNo: 3,
        titleEn: 'Periodic Table & Periodicity of Properties',
        titleUr: 'دوری جدول اور خصوصیات کی دوریت',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs',
        summaryEn: 'Modern periodic law, groups & periods, s/p/d/f blocks, trends of atomic radius, shielding effect, ionization energy, electron affinity, and electronegativity.',
        summaryUr: 'جدید دوری قانون، گروپس اور پیریڈز، ایٹمی رداس، شیلڈنگ ایفیکٹ، آئیونائزیشن انرجی اور الیکٹرونیگیٹیوٹی کے رجحانات۔',
        definitions: [
          {
            termEn: 'Electronegativity',
            defEn: 'The ability of an atom to attract the shared pair of electrons towards itself in a molecule. Fluorine has the highest electronegativity (4.0).',
            termUr: 'الیکٹرونیگیٹیوٹی',
            defUr: 'کسی مالیکیول میں ایٹم کی اشتراکی الیکٹران کے جوڑے کو اپنی طرف کھینچنے کی صلاحیت۔ فلورین کی الیکٹرونیگیٹیوٹی سب سے زیادہ (4.0) ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why does atomic size decrease from left to right across a period?',
            aEn: 'Moving left to right in a period, electrons are added to the same valence shell while nuclear charge (protons) increases, pulling valence electrons closer.',
            qUr: 'ایک پیریڈ میں بائیں سے دائیں جانے پر ایٹمی سائز کیوں کم ہوتا ہے؟',
            aUr: 'پیریڈ میں بائیں سے دائیں شیلز کی تعداد یکساں رہتی ہے مگر نیوکلیس میں پروٹانز کی تعداد بڑھنے سے کشش بڑھ جاتی ہے، اس لیے سائز کم ہوتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Define Ionization Energy and explain its trend in periods and groups.',
            aPointsEn: [
              'Ionization Energy: Minimum energy required to remove the most loosely bound electron from an isolated gaseous atom.',
              'Across a Period (Left to Right): Increases because atomic size decreases and nuclear pull increases.',
              'Down a Group (Top to Bottom): Decreases because atomic size and shielding effect increase.'
            ],
            qUr: 'آئیونائزیشن انرجی کی تعریف کریں اور پیریڈز و گروپس میں اس کا رجحان بیان کریں۔',
            aPointsUr: [
              'تعریف: گیس حالت میں کسی آزاد ایٹم کے بیرونی شیل سے الیکٹران نکالنے کے لیے درکار کم سے کم توانائی۔',
              'پیریڈ میں رجحان: بائیں سے دائیں ایٹمی سائز کم ہونے کی وجہ سے آئیونائزیشن انرجی بڑھتی ہے۔',
              'گروپ میں رجحان: اوپر سے نیچے شیلڈنگ ایفیکٹ اور سائز بڑھنے سے کم ہوتی ہے۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Along a period, which one decreases?',
            optionsEn: ['Atomic radius', 'Ionization energy', 'Electron affinity', 'Electronegativity'],
            qUr: 'پیریڈ میں بائیں سے دائیں کون سی خصوصیت کم ہوتی ہے؟',
            optionsUr: ['ایٹمی رداس', 'آئیونائزیشن انرجی', 'الیکٹران ایفینیٹی', 'الیکٹرونیگیٹیوٹی'],
            correctIndex: 0
          }
        ]
      },
      {
        id: '9-chem-ch4',
        chapterNo: 4,
        titleEn: 'Structure of Molecules',
        titleUr: 'مالیکیولز کی ساخت',
        boardWeightage: '2 MCQs · 3 Short Qs · 1 Long Q',
        summaryEn: 'Octet/duplet rules, ionic bond (NaCl), covalent bonds (single, double, triple), coordinate covalent bond (NH₄⁺), metallic bond, hydrogen bonding, and properties of ionic vs covalent compounds.',
        summaryUr: 'آکٹٹ اور ڈوپلیٹ رول، آئیونک بانڈ، کوویلنٹ بانڈ کی اقسام، کوآرڈینیٹ کوویلنٹ بانڈ اور ہائیڈروجن بانڈنگ۔',
        definitions: [
          {
            termEn: 'Coordinate Covalent Bond',
            defEn: 'A type of covalent bonding in which the bond pair of electrons is donated by one bonded atom only (donor → acceptor), e.g. NH₄⁺.',
            termUr: 'کوآرڈینیٹ کوویلنٹ بانڈ',
            defUr: 'ایسا کوویلنٹ بانڈ جس میں الیکٹرانز کا اشتراکی جوڑا صرف ایک ایٹم (ڈونر) فراہم کرتا ہے، مثلاً NH₄⁺۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why does ice float on water?',
            aEn: 'Due to extensive hydrogen bonding in ice, water molecules arrange in an open hexagonal structure with empty spaces, making ice less dense (0.917 g/cm³) than liquid water (1.0 g/cm³).',
            qUr: 'برف پانی پر کیوں تیرتی ہے؟',
            aUr: 'برف میں ہائیڈروجن بانڈنگ کے باعث مالیکیولز کھلی ساخت میں ترتیب پاتے ہیں جس سے خالی جگہیں بچتی ہیں اور برف کی کثافت پانی سے کم ہو جاتی ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Ionic Bond formation with Sodium Chloride (NaCl) as an example.',
            aPointsEn: [
              'Ionic bond forms by complete transfer of valence electron(s) from a metal (low I.E.) to a non-metal (high E.A.).',
              'Na (2,8,1) loses 1 electron to form Na⁺ (2,8); Cl (2,8,7) gains 1 electron to form Cl⁻ (2,8,8).',
              'Opposite ions attract via strong electrostatic forces creating a stable NaCl crystal lattice.'
            ],
            qUr: 'سوڈیم کلورائیڈ (NaCl) کی مثال سے آئیونک بانڈ کی تشکیل واضح کریں۔',
            aPointsUr: [
              'آئیونک بانڈ ایک ایٹم سے دوسرے ایٹم میں الیکٹران کی مکمل منتقلی سے بنتا ہے۔',
              'سوڈیم ایک الیکٹران خارج کر کے Na⁺ اور کلورین ایک الیکٹران جذب کر کے Cl⁻ بنتا ہے۔',
              'مخالف چارجز کے درمیان مضبوط برقی کشش NaCl کرسٹل بناتی ہے۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'How many covalent bonds does Nitrogen (N₂) molecule have?',
            optionsEn: ['Single', 'Double', 'Triple', 'Ionic'],
            qUr: 'نائٹروجن (N₂) کے مالیکیول میں کس قسم کا کوویلنٹ بانڈ ہوتا ہے؟',
            optionsUr: ['سنگل', 'ڈبل', 'ٹرپل', 'آئیونک'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '9-chem-ch5',
        chapterNo: 5,
        titleEn: 'Physical States of Matter',
        titleUr: 'مادے کی طبعی حالتیں',
        boardWeightage: '1–2 MCQs · 2 Short Qs · 1 Long (Boyle / Charles Law)',
        summaryEn: 'Diffusion, effusion, pressure, Boyle’s Law (PV = k), Charles’s Law (V/T = k), Absolute Zero (-273.15°C), evaporation, vapour pressure, boiling point, and allotropy.',
        summaryUr: 'ڈفیوژن، بوائل کا قانون، چارلس کا قانون، ایبسولیوٹ زیرو، ویپر پریشر، نقطہ ابال اور ایلوٹروپی۔',
        definitions: [
          {
            termEn: 'Boyle’s Law & Charles’s Law',
            defEn: 'Boyle’s Law: Volume of a given mass of gas is inversely proportional to pressure at constant temperature (P₁V₁ = P₂V₂). Charles’s Law: Volume is directly proportional to Kelvin temperature at constant pressure (V₁/T₁ = V₂/T₂).',
            termUr: 'بوائل کا قانون اور چارلس کا قانون',
            defUr: 'بوائل: مستقل درجہ حرارت پر گیس کا حجم پریشر کے بالعکس متناسب ہوتا ہے۔ چارلس: مستقل پریشر پر گیس کا حجم کیلون درجہ حرارت کے راست متناسب ہوتا ہے۔',
            formula: 'P₁V₁ = P₂V₂   |   V₁ / T₁ = V₂ / T₂'
          }
        ],
        shortQuestions: [
          {
            qEn: 'What is Allotropy? Give two examples.',
            aEn: 'Existence of an element in more than one crystalline/physical forms in the same state is allotropy, e.g., Carbon (diamond, graphite, buckyballs) and Sulphur (rhombic, monoclinic).',
            qUr: 'ایلوٹروپی سے کیا مراد ہے؟ دو مثالیں دیں۔',
            aUr: 'ایک ہی عنصر کا ایک ہی طبعی حالت میں مختلف اشکال میں پایا جانا ایلوٹروپی کہلاتا ہے، مثلاً کاربن (ہیرا، گریفائٹ)۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'State and verify Boyle’s Law experimentally.',
            aPointsEn: [
              'Statement: At constant temperature, volume V of a fixed gas mass is inversely proportional to pressure P (PV = constant).',
              'Experimental Check: Take a gas in a cylinder with movable piston at constant T.',
              'Doubling pressure from 2 atm to 4 atm halves volume from 1 dm³ to 0.5 dm³; in all steps P×V remains constant.'
            ],
            qUr: 'بوائل کا قانون بیان کریں اور تجرباتی طور پر اس کی تصدیق کریں۔',
            aPointsUr: [
              'بیان: مستقل درجہ حرارت پر گیس کا حجم اس پر لگائے گئے پریشر کے بالعکس متناسب ہوتا ہے (PV = مستقل)۔',
              'تجربہ: سلنڈر میں پریشر دوگنا کرنے پر حجم آدھا ہو جاتا ہے، مگر P اور V کا حاصل ضرب ہمیشہ یکساں رہتا ہے۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Absolute zero temperature is equal to:',
            optionsEn: ['0 °C', '-273.15 °C', '-100 °C', '273 K'],
            qUr: 'ایبسولیوٹ زیرو درجہ حرارت برابر ہوتا ہے:',
            optionsUr: ['0 °C', '-273.15 °C', '-100 °C', '273 K'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-chem-ch6',
        chapterNo: 6,
        titleEn: 'Solutions',
        titleUr: 'محلولات (سلوشنز)',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long / Molarity Numerical',
        summaryEn: 'Saturated, unsaturated & supersaturated solutions, concentration units (% w/w, % v/v, Molarity M), dilution M₁V₁ = M₂V₂, solubility & temperature effect, colloids vs suspensions.',
        summaryUr: 'سیچوریٹڈ و سپر سیچوریٹڈ سلوشن، مولیریٹی (M)، ڈائلیوشن فارمولا، سولوبیلیٹی اور کولائیڈز۔',
        definitions: [
          {
            termEn: 'Molarity (M)',
            defEn: 'Number of moles of solute dissolved in 1 dm³ (1 litre) of solution.',
            termUr: 'مولیریٹی',
            defUr: 'کسی سولیوٹ کے مولز کی وہ تعداد جو 1 ڈیسی میٹر مکعب (1 لیٹر) سلوشن میں حل ہو۔',
            formula: 'M = (Mass of solute / Molar mass) × (1000 / Volume in cm³)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Solution, Colloid, and Suspension.',
            aEn: 'Solution has particles <1 nm (homogeneous, no Tyndall effect). Colloid has particles 1–1000 nm (shows Tyndall effect, e.g., milk). Suspension has particles >1000 nm (settle down, e.g., chalk in water).',
            qUr: 'سلوشن، کولائیڈ اور سسپینشن میں فرق بیان کریں۔',
            aUr: 'سلوشن کے ذرات نظر نہیں آتے اور نہ بیٹھتے ہیں؛ کولائیڈ روشنی کو بکھیرتے ہیں (ٹنڈل ایفیکٹ)؛ سسپینشن کے ذرات بڑے ہوتے ہیں اور نیچے بیٹھ جاتے ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the general principle of solubility: "Like dissolves like".',
            aPointsEn: [
              'Ionic and polar solutes dissolve in polar solvents (e.g., NaCl and sugar in water) due to ion-dipole / dipole-dipole interactions.',
              'Non-polar covalent solutes dissolve in non-polar solvents (e.g., grease, wax, naphthalene in benzene/petrol).',
              'Substances with dissimilar intermolecular forces (e.g., oil and water) do not mix.'
            ],
            qUr: 'حل پذیری کے اصول "Like dissolves like" کی وضاحت کریں۔',
            aPointsUr: [
              'آئیونک اور پولر سولیوٹس پولر سالوینٹس (پانی) میں حل ہوتے ہیں۔',
              'نان پولر سولیوٹس (گریس، موم) نان پولر سالوینٹس (پٹرول، بینزین) میں حل ہوتے ہیں۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Tyndall effect is shown by:',
            optionsEn: ['Sugar solution', 'Salt solution', 'Colloids (Starch/Milk)', 'Distilled water'],
            qUr: 'ٹنڈل ایفیکٹ کون ظاہر کرتا ہے؟',
            optionsUr: ['چینی کا محلول', 'نمک کا محلول', 'کولائیڈز (دودھ/نشاستہ)', 'خالص پانی'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '9-chem-ch7',
        chapterNo: 7,
        titleEn: 'Electrochemistry',
        titleUr: 'الیکٹروکیمسٹری',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long Q',
        summaryEn: 'Oxidation & reduction (OIL RIG), oxidation states, oxidizing/reducing agents, strong/weak electrolytes, electrolytic cell, Daniel cell, rusting of iron & prevention (galvanizing, electroplating).',
        summaryUr: 'آکسیڈیشن اور ریڈکشن، آکسیڈیشن نمبر، الیکٹرولائٹس، الیکٹرولائٹک اور گیلوانک سیل، لوہے کو زنگ لگنا اور اس سے بچاؤ۔',
        definitions: [
          {
            termEn: 'Oxidation & Reduction',
            defEn: 'Oxidation is loss of electrons (or addition of O / increase in oxidation state). Reduction is gain of electrons (or addition of H / decrease in oxidation state).',
            termUr: 'آکسیڈیشن اور ریڈکشن',
            defUr: 'الیکٹرانز کا اخراج آکسیڈیشن اور الیکٹرانز کا حصول ریڈکشن کہلاتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'How does galvanizing protect iron from rusting?',
            aEn: 'Galvanizing coats iron with a thin layer of Zinc. Even if scratched, Zinc is more reactive than iron and corrodes sacrificially to protect iron.',
            qUr: 'گیلوانائزنگ لوہے کو زنگ سے کیسے بچاتی ہے؟',
            aUr: 'لوہے پر زنک کی تہہ چڑھائی جاتی ہے۔ خراش آنے پر بھی زنک لوہے سے زیادہ عامل ہونے کی وجہ سے خود آکسائیڈ ہو کر لوہے کو محفوظ رکھتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the working and reactions of a Galvanic (Daniel) Cell.',
            aPointsEn: [
              'Consists of Zn electrode dipped in ZnSO₄ solution (Anode, negative) and Cu electrode dipped in CuSO₄ solution (Cathode, positive), connected by a salt bridge.',
              'At Anode (Oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻.',
              'At Cathode (Reduction): Cu²⁺(aq) + 2e⁻ → Cu(s).',
              'Electrons flow externally from Zn to Cu generating 1.1 V electrical current; salt bridge maintains electrical neutrality.'
            ],
            qUr: 'گیلوانک (ڈینیل) سیل کی ساخت اور کیمیائی تعاملات کی وضاحت کریں۔',
            aPointsUr: [
              'اینوڈ پر زنک کی آکسیڈیشن ہوتی ہے: Zn → Zn²⁺ + 2e⁻۔',
              'کیتھوڈ پر کاپر آئنز کی ریڈکشن ہوتی ہے: Cu²⁺ + 2e⁻ → Cu۔',
              'الیکٹران بیرونی تار سے زنک سے کاپر کی طرف بہتے ہیں اور سالٹ برج آئنز کا توازن برقرار رکھتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Oxidation number of Oxygen in peroxides (H₂O₂) is:',
            optionsEn: ['-2', '-1', '+1', '+2'],
            qUr: 'پرآکسائیڈز (H₂O₂) میں آکسیجن کا آکسیڈیشن نمبر ہوتا ہے:',
            optionsUr: ['-2', '-1', '+1', '+2'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-chem-ch8',
        chapterNo: 8,
        titleEn: 'Chemical Reactivity',
        titleUr: 'کیمیائی فعالیت (ری ایکٹیوٹی)',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs',
        summaryEn: 'Electropositive character of metals, Alkali vs Alkaline Earth metals, noble metals (Pt, Au, Ag), non-metals, halogens (F₂, Cl₂, Br₂, I₂) displacement reactions.',
        summaryUr: 'دھاتوں کی الیکٹروپازیٹو خصوصیات، الکلی اور الکلائن ارتھ میٹلز، نوبل میٹلز اور ہیلوجنز کی کیمیائی سرگرمی۔',
        definitions: [
          {
            termEn: 'Electropositivity (Metallic Character)',
            defEn: 'Tendency of metals to lose valence electrons and form positive ions (cations). Increases down a group and decreases across a period.',
            termUr: 'الیکٹروپازیٹیوٹی',
            defUr: 'دھاتوں کے ایٹموں کی ویلینس الیکٹران خارج کر کے پازیٹو آئن بنانے کی صلاحیت۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why is Platinum used for making jewellery and catalytic converters?',
            aEn: 'Platinum is inert/unreactive, corrosion-resistant, lustrous, and retains its shine without tarnishing.',
            qUr: 'پلاٹینم زیورات بنانے میں کیوں استعمال ہوتا ہے؟',
            aUr: 'پلاٹینم ایک نوبل میٹل ہے جو ہوا، پانی یا تیزاب سے آسانی سے تعامل نہیں کرتی اور اپنی چمک برقرار رکھتی ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Compare chemical reactivity of Alkali Metals (Group 1) and Alkaline Earth Metals (Group 2).',
            aPointsEn: [
              'Group 1 (Li, Na, K) have 1 valence electron (ns¹), form +1 ions, have lower I.E., and react vigorously with cold water.',
              'Group 2 (Be, Mg, Ca) have 2 valence electrons (ns²), form +2 ions, are harder, and react less vigorously.',
              'In both groups, metallic reactivity increases down the group as atomic size increases.'
            ],
            qUr: 'الکلی میٹلز اور الکلائن ارتھ میٹلز کی کیمیائی سرگرمی کا موازنہ کریں۔',
            aPointsUr: [
              'گروپ 1 کے عناصر ایک الیکٹران کھو کر +1 آئن بناتے ہیں اور پانی سے تیزی سے عمل کرتے ہیں۔',
              'گروپ 2 کے عناصر دو الیکٹران کھو کر +2 آئن بناتے ہیں اور نسبتاً سخت ہوتے ہیں۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Which metal burns with a golden yellow flame?',
            optionsEn: ['Potassium', 'Sodium', 'Calcium', 'Magnesium'],
            qUr: 'کون سی دھات سنہری پیلے شعلے کے ساتھ جلتی ہے؟',
            optionsUr: ['پوٹاشیم', 'سوڈیم', 'کیلشیم', 'میگنیشیم'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '9th-biology',
    classLevel: '9th',
    subjectEn: 'Biology',
    subjectUr: 'حیاتیات',
    stream: 'Science',
    totalMarks: 60,
    objectiveMarks: 12,
    subjectiveMarks: 48,
    practicalMarks: 15,
    pairingSummaryEn: 'MCQs: 12 · Short Q2 (Ch 1, 2, 3) · Short Q3 (Ch 4, 5, 6) · Short Q4 (Ch 7, 8, 9) · Long Q5 (Ch 1 & 4), Q6 (Ch 6 & 7), Q7 (Ch 8 & 9).',
    pairingSummaryUr: 'معروضی: 12 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات Q5 (باب 1 و 4)، Q6 (باب 6 و 7)، Q7 (باب 8 و 9)۔',
    chapters: [
      {
        id: '9-bio-ch1',
        chapterNo: 1,
        titleEn: 'Introduction to Biology',
        titleUr: 'حیاتیات کا تعارف',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long Q',
        summaryEn: 'Divisions & branches of biology, Muslim scientists (Jabir bin Hayan, Abdul Malik Asmai, Bu Ali Sina), levels of biological organization, unicellular vs colonial vs multicellular.',
        summaryUr: 'حیاتیات کی شاخیں، مسلم سائنسدانوں کی خدمات، حیاتیاتی تنظیم کے درجات اور خلوی تنظیم۔',
        definitions: [
          {
            termEn: 'Morphology vs Anatomy',
            defEn: 'Morphology is the study of external form and structure of living organisms, whereas Anatomy is the study of internal structures.',
            termUr: 'مارفالوجی اور اناٹومی',
            defUr: 'جانداروں کی بیرونی ساخت کا مطالعہ مارفالوجی جبکہ اندرونی ساخت کا مطالعہ اناٹومی کہلاتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Name two books written by Jabir bin Hayan and Bu Ali Sina.',
            aEn: 'Jabir bin Hayan wrote Al-Nabatat and Al-Haywan. Bu Ali Sina wrote Al-Qanun-fil-Tib (Canon of Medicine).',
            qUr: 'جابر بن حیان اور بو علی سینا کی دو مشہور کتابوں کے نام لکھیں۔',
            aUr: 'جابر بن حیان: النباتات اور الحیوان۔ بو علی سینا: القانون فی الطب۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the organ system, individual, population, and community levels of biological organization.',
            aPointsEn: [
              'Organ & Organ System: Different tissues form an organ (e.g., stomach); related organs form an organ system (digestive system).',
              'Organism Level: Different organ systems coordinate together to form an individual organism.',
              'Population: Group of organisms of the same species located at the same place at the same time.',
              'Community: Assemblage of different populations interacting with one another in the same environment.'
            ],
            qUr: 'حیاتیاتی تنظیم کے درجات: آرگن سسٹم، فرد، پاپولیشن اور کمیونٹی کی وضاحت کریں۔',
            aPointsUr: [
              'آرگن سسٹم: مختلف اعضاء مل کر ایک نظام بناتے ہیں (مثلاً نظامِ انہضام)۔',
              'جاندار (فرد): مختلف آرگن سسٹم مل کر ایک مکمل جاندار بناتے ہیں۔',
              'پاپولیشن: ایک ہی نوع کے جانداروں کا گروہ جو ایک وقت اور جگہ پر موجود ہو۔',
              'کمیونٹی: مختلف پاپولیشنز کا باہمی تعامل کرنے والا مجموعہ۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'The study of fossils is called:',
            optionsEn: ['Histology', 'Paleontology', 'Entomology', 'Immunology'],
            qUr: 'فوسلز کے مطالعہ کو کیا کہتے ہیں؟',
            optionsUr: ['ہسٹالوجی', 'پیلی اونٹالوجی', 'اینٹومالوجی', 'امیونالوجی'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch2',
        chapterNo: 2,
        titleEn: 'Solving a Biological Problem',
        titleUr: 'حیاتیاتی مسئلے کا حل',
        boardWeightage: '1 MCQ · 2 Short Qs',
        summaryEn: 'Biological method steps (observation, hypothesis, deduction, experimentation, theory/law), Malaria case study (Laveran, Ronald Ross), control group & quantitative data.',
        summaryUr: 'حیاتیاتی طریقۂ کار کے مراحل، ملیریا کی تحقیق کا مطالعہ، کنٹرول گروپ اور ڈیٹا آرگنائزیشن۔',
        definitions: [
          {
            termEn: 'Hypothesis & Deduction',
            defEn: 'Hypothesis is a tentative explanation of observations. Deduction is the logical consequence drawn from a hypothesis using "If... then" logic.',
            termUr: 'مفروضہ (ہائپوتھیسز) اور ڈیڈکشن',
            defUr: 'مشاہدات کی عارضی وضاحت مفروضہ کہلاتی ہے، اور اس سے اخذ کردہ منطقی نتیجہ ڈیڈکشن کہلاتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Theory and Scientific Law.',
            aEn: 'A theory is a hypothesis supported by repeated experiments (may be refined). A scientific law is an irrefutable, uniform fact of nature (e.g., Hardy-Weinberg Law).',
            qUr: 'تھیوری اور سائنسی قانون (لا) میں فرق لکھیں۔',
            aUr: 'تھیوری بار بار کے تجربات سے ثابت شدہ مفروضہ ہے جبکہ سائنسی قانون فطرت کی ایک اٹل اور ناقابلِ تردید حقیقت ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Summarize the steps of the Biological Method with reference to Malaria.',
            aPointsEn: [
              'Observation: Malaria was associated with marshy areas; Plasmodium found in patient blood (Laveran).',
              'Hypothesis: Plasmodium is the cause of malaria; mosquitoes transmit Plasmodium (A.F.A. King).',
              'Deduction & Experiment: Ronald Ross allowed female Anopheles/Culex mosquitoes to bite infected and healthy subjects and confirmed transmission.'
            ],
            qUr: 'ملیریا کی مثال سے حیاتیاتی طریقۂ کار کے مراحل بیان کریں۔',
            aPointsUr: [
              'مشاہدہ: ملیریا کے مریضوں کے خون میں پلازموڈیم کی موجودگی۔',
              'مفروضہ: پلازموڈیم ملیریا کا سبب ہے اور مادہ اینوفیلیز مچھر اسے منتقل کرتی ہے۔',
              'تجربہ: رونالڈ راس نے مچھروں پر تجربات کر کے اس کی تصدیق کی۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Which mosquito transmits Malaria in humans?',
            optionsEn: ['Culex', 'Female Anopheles', 'Aedes', 'Male Anopheles'],
            qUr: 'انسانوں میں ملیریا کون سا مچھر پھیلاتا ہے؟',
            optionsUr: ['کیولیکس', 'مادہ اینوفیلیز', 'ایڈیز', 'نر اینوفیلیز'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch3',
        chapterNo: 3,
        titleEn: 'Biodiversity',
        titleUr: 'بائیو ڈائیورسٹی',
        boardWeightage: '1–2 MCQs · 3 Short Qs',
        summaryEn: 'Taxonomic hierarchy, Five Kingdom Classification (Monera, Protista, Fungi, Plantae, Animalia), Binomial Nomenclature (Carolus Linnaeus), virus status, deforestation & conservation of endangered species.',
        summaryUr: 'درجہ بندی، پانچ کنگڈمز کا نظام، دو اسمی تسمیہ، وائرس کی حیثیت اور نایاب جانداروں کا تحفظ۔',
        definitions: [
          {
            termEn: 'Binomial Nomenclature',
            defEn: 'Method introduced by Carolus Linnaeus of giving scientific names consisting of two parts: Genus name (capitalized) and species name (lowercase), italicized.',
            termUr: 'دو اسمی تسمیہ',
            defUr: 'جانداروں کو دو حصوں پر مشتمل سائنسی نام دینے کا طریقہ (پہلا جینس اور دوسرا سپیشیز کا نام) مثلاً Homo sapiens۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why are viruses excluded from the Five Kingdom System?',
            aEn: 'Viruses are acellular (borderline between living and non-living); they lack cellular organelles and replicate only inside a host cell.',
            qUr: 'وائرس کو پانچ کنگڈم سسٹم میں کیوں شامل نہیں کیا جاتا؟',
            aUr: 'وائرس غیر خلوی (acellular) ہیں اور جانداروں و بے جان کے درمیان سرحد پر ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe the Five Kingdom Classification System proposed by Robert Whittaker.',
            aPointsEn: [
              'Monera: Prokaryotic unicellular organisms (Bacteria, Cyanobacteria).',
              'Protista: Eukaryotic unicellular/simple multicellular organisms (Amoeba, Algae).',
              'Fungi: Eukaryotic heterotrophic absorptive organisms with chitin cell walls (Mushrooms, Yeast).',
              'Plantae: Eukaryotic autotrophic multicellular organisms with cellulose cell walls.',
              'Animalia: Eukaryotic multicellular ingestive heterotrophs lacking cell walls.'
            ],
            qUr: 'رابرٹ وہٹیکر کے پانچ کنگڈم نظام کی خصوصیات بیان کریں۔',
            aPointsUr: [
              'مونیرا: پروکیریوٹک یک خلوی جاندار (بیکٹیریا)۔',
              'پروٹسٹا: یوکیریوٹک یک خلوی جاندار (امیبا، ایلجی)۔',
              'فنجائی: جذب کرنے والے ہیٹروٹروفز جن کی سیل وال کائٹن کی ہوتی ہے۔',
              'پلانٹی: خوراک خود بنانے والے کثیر خلوی پودے۔',
              'اینیمیلیا: سیل وال کے بغیر کثیر خلوی جانور۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'The scientific name of Onion is:',
            optionsEn: ['Pisum sativum', 'Allium cepa', 'Asterias rubens', 'Rana tigrina'],
            qUr: 'پیاز کا سائنسی نام ہے:',
            optionsUr: ['Pisum sativum', 'Allium cepa', 'Asterias rubens', 'Rana tigrina'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch4',
        chapterNo: 4,
        titleEn: 'Cells and Tissues',
        titleUr: 'خلیات اور بافتیں (ٹشوز)',
        boardWeightage: '2 MCQs · 3 Short Qs · 1 Long Q',
        summaryEn: 'Light vs electron microscopy, Fluid Mosaic Model, cell organelles (nucleus, mitochondria, plastids, ER, Golgi), prokaryotic vs eukaryotic cells, osmosis, active transport, plant & animal tissues.',
        summaryUr: 'مائیکروسکوپی، سیل ممبرین کا فلوئیڈ موزیک ماڈل، خلوی اعضاء، اوسموسس، ایکٹو ٹرانسپورٹ اور پودوں و جانوروں کے ٹشوز۔',
        definitions: [
          {
            termEn: 'Mitochondria & Plastids',
            defEn: 'Mitochondria are the powerhouse of the cell (site of aerobic respiration & ATP production). Chloroplasts carry out photosynthesis.',
            termUr: 'مائٹوکونڈریا اور پلاسٹڈز',
            defUr: 'مائٹوکونڈریا خلیے کا پاور ہاؤس ہیں جہاں ATP بنتی ہے؛ کلوروپلاسٹ ضیائی تالیف کا مرکز ہیں۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Write 3 differences between Prokaryotic and Eukaryotic cells.',
            aEn: '1) Prokaryotes lack a true membrane-bound nucleus; eukaryotes have a prominent nucleus. 2) Prokaryotes lack membrane-bound organelles (mitochondria, ER). 3) Prokaryotic ribosomes are 70S while eukaryotic are 80S.',
            qUr: 'پروکیریوٹک اور یوکیریوٹک خلیوں میں تین فرق لکھیں۔',
            aUr: '1) پروکیریوٹک میں واضح نیوکلیس نہیں ہوتا، یوکیریوٹک میں ہوتا ہے۔ 2) پروکیریوٹک میں جھلی والے اعضاء نہیں ہوتے۔ 3) پروکیریوٹک رائبوسومز چھوٹے (70S) ہوتے ہیں۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe Compound Plant Tissues: Xylem and Phloem.',
            aPointsEn: [
              'Xylem Tissue: Conducts water and dissolved minerals from roots to aerial parts; contains vessel elements and tracheids with thick lignified walls.',
              'Phloem Tissue: Transports organic food (sugars) from leaves to all plant parts; contains sieve tube elements and companion cells.'
            ],
            qUr: 'پودوں کے کمپاؤنڈ ٹشوز: زائلم اور فلوئم کی ساخت و افعال بیان کریں۔',
            aPointsUr: [
              'زائلم ٹشو: جڑوں سے پتوں تک پانی اور نمکیات کی ترسیل کرتا ہے (ویسل ایلیمنٹس اور ٹریکائڈز پر مشتمل)۔',
              'فلوئم ٹشو: پتوں سے تیار شدہ خوراک پودے کے تمام حصوں تک پہنچاتا ہے (سیو ٹیوب اور کمپینین سیلز)۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Which organelle is responsible for protein synthesis?',
            optionsEn: ['Golgi apparatus', 'Ribosome', 'Lysosome', 'Vacuole'],
            qUr: 'کون سا خلوی عضو پروٹین کی تیاری کا ذمہ دار ہے؟',
            optionsUr: ['گالجی باڈیز', 'رائبوسوم', 'لائسوسوم', 'ویکیول'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch5',
        chapterNo: 5,
        titleEn: 'Cell Cycle',
        titleUr: 'سیل سائیکل',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs',
        summaryEn: 'Interphase (G1, S, G2), Mitosis (Prophase, Metaphase, Anaphase, Telophase) & significance, Meiosis I & II (Crossing over, genetic variation), Apoptosis vs Necrosis.',
        summaryUr: 'انٹرفیز، مائٹوسس اور اس کے مراحل، می اوسس اور کراسنگ اوور، اپوپٹوسس اور نیکروسس۔',
        definitions: [
          {
            termEn: 'Crossing Over & Apoptosis',
            defEn: 'Crossing over is the exchange of chromosome segments between non-sister chromatids during Prophase I of meiosis. Apoptosis is programmed cell death.',
            termUr: 'کراسنگ اوور اور اپوپٹوسس',
            defUr: 'می اوسس کے پروفیز I میں کرومیٹڈز کے حصوں کا تبادلہ کراسنگ اوور ہے؛ خلیے کی منظم قدرتی موت اپوپٹوسس کہلاتی ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Mitosis and Meiosis.',
            aEn: 'Mitosis produces 2 identical diploid (2n) daughter cells in somatic cells for growth/repair. Meiosis produces 4 haploid (n) gametes in germ cells with genetic variation.',
            qUr: 'مائٹوسس اور می اوسس میں فرق بیان کریں۔',
            aUr: 'مائٹوسس میں 2 یکساں ڈپلائیڈ خلیے بنتے ہیں (نشوونما کے لیے) جبکہ می اوسس میں 4 ہیپلائیڈ گیمیٹس بنتے ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the significance of Mitosis and Meiosis.',
            aPointsEn: [
              'Mitosis Significance: Growth and development, cell replacement, regeneration, and asexual reproduction.',
              'Meiosis Significance: Maintains constant chromosome number across generations and creates genetic variations via crossing over and random assortment.'
            ],
            qUr: 'مائٹوسس اور می اوسس کی اہمیت تحریر کریں۔',
            aPointsUr: [
              'مائٹوسس کی اہمیت: نشوونما، زخموں کا اندمال، خلیوں کی تجدید اور غیر جنسی تولید۔',
              'می اوسس کی اہمیت: نسلوں میں کروموسومز کی تعداد برقرار رکھنا اور جینیاتی تنوع پیدا کرنا۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'DNA replication occurs during which phase of Interphase?',
            optionsEn: ['G1 phase', 'S phase', 'G2 phase', 'G0 phase'],
            qUr: 'انٹرفیز کے کس مرحلے میں ڈی این اے کی نقل بنتی ہے؟',
            optionsUr: ['G1 فیز', 'S فیز', 'G2 فیز', 'G0 فیز'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch6',
        chapterNo: 6,
        titleEn: 'Enzymes',
        titleUr: 'اینزائمز',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long Q',
        summaryEn: 'Activation energy, substrate/active site, lock-and-key vs induced fit model, factors affecting enzyme activity (temperature, pH, substrate concentration), cofactors & coenzymes.',
        summaryUr: 'ایکٹی ویشن انرجی، سبسٹریٹ اور ایکٹو سائٹ، لاک اینڈ کی اور انڈیوسڈ فٹ ماڈل، اور اینزائم کی سرگرمی پر اثر انداز عوامل۔',
        definitions: [
          {
            termEn: 'Lock and Key Model',
            defEn: 'Proposed by Emil Fischer (1894): a specific enzyme acts on a specific substrate just as a specific key opens only a specific lock.',
            termUr: 'لاک اینڈ کی ماڈل',
            defUr: 'ایمل فشر (1894) کے مطابق ایک مخصوص اینزائم صرف مخصوص سبسٹریٹ پر عمل کرتا ہے جیسے مخصوص چابی صرف مخصوص تالا کھولتی ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Prosthetic Group and Coenzyme.',
            aEn: 'If organic non-protein cofactors are tightly bound to the enzyme, they are prosthetic groups (e.g., haem). If loosely attached, they are coenzymes (e.g., NAD⁺, vitamins).',
            qUr: 'پراستھیٹک گروپ اور کو اینزائم میں کیا فرق ہے؟',
            aUr: 'اگر آرگینک کو فیکٹر اینزائم سے مضبوطی سے جڑا ہو تو پراستھیٹک گروپ، اور اگر ڈھیلے طور پر جڑا ہو تو کو اینزائم کہلاتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe factors affecting the rate of enzyme action.',
            aPointsEn: [
              'Temperature: Rate increases up to optimum temperature (37°C in humans); beyond this, enzyme denatures.',
              'Substrate Concentration: Rate rises until all active sites become saturated.',
              'pH: Enzymes work best at specific optimum pH (Pepsin = 2, Trypsin = 8.5).'
            ],
            qUr: 'اینزائم کے عمل کی رفتار پر اثر انداز ہونے والے عوامل بیان کریں۔',
            aPointsUr: [
              'درجہ حرارت: زیادہ سے زیادہ موزوں درجہ حرارت (انسان میں 37°C) پر رفتار تیز ہوتی ہے؛ زیادہ گرمی سے اینزائم ڈی نیچر ہو جاتا ہے۔',
              'سبسٹریٹ کا ارتکاز اور پی ایچ (Pepsin کے لیے 2 اور Trypsin کے لیے 8.5)۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Optimum pH for the working of Pepsin in stomach is:',
            optionsEn: ['2.0', '5.5', '7.0', '8.5'],
            qUr: 'معدے میں پیپسن اینزائم کے کام کرنے کے لیے موزوں پی ایچ ہے:',
            optionsUr: ['2.0', '5.5', '7.0', '8.5'],
            correctIndex: 0
          }
        ]
      },
      {
        id: '9-bio-ch7',
        chapterNo: 7,
        titleEn: 'Bioenergetics',
        titleUr: 'بائیو انرجیٹکس',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long Q',
        summaryEn: 'ATP energy currency, Photosynthesis (6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O), Light & Dark (Calvin Cycle) reactions, limiting factors, Aerobic vs Anaerobic respiration (Glycolysis, Krebs cycle, ETC).',
        summaryUr: 'ATP کی ساخت، فوٹوسنتھیسز (لائٹ اور ڈارک ری ایکشنز)، ایروبک اور این ایروبک ریسپیریشن۔',
        definitions: [
          {
            termEn: 'Photosynthesis Equation',
            defEn: 'Process by which green plants prepare glucose from CO₂ and water using sunlight and chlorophyll.',
            termUr: 'ضیائی تالیف (فوٹوسنتھیسز) کی مساوات',
            defUr: 'سبز پودوں کا سورج کی روشنی اور کلوروفل کی موجودگی میں کاربن ڈائی آکسائیڈ اور پانی سے گلوکوز تیار کرنے کا عمل۔',
            formula: '6CO₂ + 12H₂O —(Light/Chlorophyll)→ C₆H₁₂O₆ + 6O₂ + 6H₂O'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Compare ATP yield in Aerobic vs Anaerobic respiration.',
            aEn: 'Aerobic respiration completely oxidizes glucose yielding 36 ATP molecules. Anaerobic respiration yields only 2 ATP molecules.',
            qUr: 'ایروبک اور این ایروبک ریسپیریشن میں بننے والی ATP کی تعداد کا موازنہ کریں۔',
            aUr: 'ایروبک ریسپیریشن میں گلوکوز کی مکمل تکسید سے 36 ATP جبکہ این ایروبک ریسپیریشن میں صرف 2 ATP بنتے ہیں۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the Mechanism of Photosynthesis (Light Reactions & Dark Reactions).',
            aPointsEn: [
              'Light Reactions (Thylakoids): Chlorophyll absorbs sunlight, splits water (photolysis) releasing O₂, and produces ATP and NADPH.',
              'Dark Reactions / Calvin Cycle (Stroma): Does not require direct light; uses ATP and NADPH to reduce CO₂ into glucose.'
            ],
            qUr: 'فوٹوسنتھیسز کا میکانیزم (لائٹ ری ایکشنز اور کیلون سائیکل) بیان کریں۔',
            aPointsUr: [
              'لائٹ ری ایکشنز (تھائلاکائیڈز میں): روشنی کی مدد سے پانی ٹوٹتا ہے، آکسیجن خارج ہوتی ہے اور ATP و NADPH بنتے ہیں۔',
              'ڈارک ری ایکشنز (سٹروما میں): ATP اور NADPH کی مدد سے کاربن ڈائی آکسائیڈ سے گلوکوز بنتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'In which part of chloroplast do the Dark Reactions (Calvin Cycle) occur?',
            optionsEn: ['Thylakoids', 'Stroma', 'Outer membrane', 'Cristae'],
            qUr: 'کلوروپلاسٹ کے کس حصے میں ڈارک ری ایکشنز (کیلون سائیکل) ہوتے ہیں؟',
            optionsUr: ['تھائلاکائیڈز', 'سٹروما', 'بیرونی جھلی', 'کرسٹی'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch8',
        chapterNo: 8,
        titleEn: 'Nutrition',
        titleUr: 'غذائیت (نیوٹریشن)',
        boardWeightage: '1–2 MCQs · 2–3 Short Qs · 1 Long Q',
        summaryEn: 'Mineral nutrition in plants (Nitrogen, Magnesium), fertilizers, human diet components (carbohydrates, lipids, proteins, vitamins A/C/D, iron/calcium), human digestive system & liver functions.',
        summaryUr: 'پودوں میں معدنی غذائیت، متوازن غذا، وٹامنز کی کمی کی بیماریاں اور انسانی نظامِ انہضام و جگر کے افعال۔',
        definitions: [
          {
            termEn: 'Malnutrition & Kwashiorkor',
            defEn: 'Malnutrition is inadequate or imbalanced intake of nutrients. Protein-energy malnutrition leads to Kwashiorkor and Marasmus.',
            termUr: 'غذائی قلت (میل نیوٹریشن)',
            defUr: 'متوازن غذا کی کمی یا زیادتی کو میل نیوٹریشن کہتے ہیں؛ پروٹین کی کمی سے کواشیورکر اور مراسمس بیماریاں ہوتی ہیں۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Write three functions of the Human Liver.',
            aEn: '1) Produces bile for emulsifying fats. 2) Deaminates excess amino acids and forms urea. 3) Stores glycogen and iron, and detoxifies drugs/poisons.',
            qUr: 'انسانی جگر (لیور) کے تین اہم افعال لکھیں۔',
            aUr: '1) چکنائی ہضم کرنے کے لیے صفراء (بائل) بنانا۔ 2) فالتو امینو ایسڈز سے یوریا بنانا۔ 3) گلائیکوجن ذخیرہ کرنا اور زہریلے مادے ختم کرنا۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Describe Digestion and Absorption in the Small Intestine.',
            aPointsEn: [
              'Duodenum receives bile (from liver, emulsifies fats) and pancreatic juice (trypsin, amylase, lipase).',
              'Jejunum and Ileum complete digestion with intestinal enzymes into simple sugars, amino acids, and fatty acids.',
              'Villi and microvilli line the ileum wall, vastly increasing surface area for nutrient absorption into blood capillaries and lacteals.'
            ],
            qUr: 'چھوٹی آنت میں خوراک کے انہضام اور جذب ہونے کے عمل کی وضاحت کریں۔',
            aPointsUr: [
              'ڈیوڈینم میں جگر کا بائل اور لبلبے کے رس خوراک پر عمل کرتے ہیں۔',
              'ایلیم کی اندرونی دیواروں پر موجود ولائی (Villi) جذب کرنے کے رقبے کو بڑھا کر ہضم شدہ اجزاء کو خون میں شامل کرتے ہیں۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Deficiency of Vitamin D causes:',
            optionsEn: ['Scurvy', 'Rickets / Osteomalacia', 'Night blindness', 'Goiter'],
            qUr: 'وٹامن D کی کمی سے کون سی بیماری ہوتی ہے؟',
            optionsUr: ['سکروی', 'رِکٹس / آسٹیوملیشیا', 'شب کوری', 'گھینگا'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-bio-ch9',
        chapterNo: 9,
        titleEn: 'Transport',
        titleUr: 'ترسیلِ مواد (ٹرانسپورٹ)',
        boardWeightage: '1–2 MCQs · 3 Short Qs · 1 Long Q',
        summaryEn: 'Transpiration & stomatal opening, transpiration pull (cohesion-tension theory), translocation in phloem, human blood composition (RBC, WBC, platelets), ABO blood groups, human heart & cardiac cycle.',
        summaryUr: 'پودوں میں ٹرانسپائریشن اور خوراک کی منتقلی، انسانی خون کے خلیات، بلڈ گروپس اور انسانی دل کی ساخت و عمل۔',
        definitions: [
          {
            termEn: 'Transpiration & Transpiration Pull',
            defEn: 'Loss of water in the form of water vapours from aerial parts of a plant (mainly stomata), generating suction pull that draws water up xylem.',
            termUr: 'ٹرانسپائریشن اور ٹرانسپائریشن پل',
            defUr: 'پودے کے ہوائی حصوں سے پانی کا بخارات بن کر خارج ہونا ٹرانسپائریشن ہے جو پانی کو اوپر کھینچنے والی فورس پیدا کرتا ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Why is AB blood group called universal recipient and O universal donor?',
            aEn: 'AB blood has no plasma antibodies (anti-A or anti-B), so it can receive from any ABO group. O blood lacks A and B antigens on RBCs, so it can be donated safely.',
            qUr: 'AB بلڈ گروپ کو یونیورسل ریسیپینٹ اور O کو یونیورسل ڈونر کیوں کہتے ہیں؟',
            aUr: 'AB میں کوئی اینٹی باڈی نہیں ہوتی اس لیے ہر گروپ سے خون لے سکتا ہے؛ O میں کوئی اینٹی جن نہیں ہوتی اس لیے سب کو دیا جا سکتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain the structure and pumping action (Cardiac Cycle) of the Human Heart.',
            aPointsEn: [
              'Four chambers: Right & Left Atria (receiving) and Right & Left Ventricles (pumping), separated by septum and guarded by tricuspid/bicuspid/semilunar valves.',
              'Deoxygenated blood enters Right Atrium → Right Ventricle → Lungs (Pulmonary circulation).',
              'Oxygenated blood enters Left Atrium → Left Ventricle → Whole body via Aorta (Systemic circulation).',
              'Cardiac Cycle (~0.8 s): Atrial systole, ventricular systole ("lub"), and joint diastole ("dub").'
            ],
            qUr: 'انسانی دل کی ساخت اور خون پمپ کرنے کا عمل (کارڈیک سائیکل) بیان کریں۔',
            aPointsUr: [
              'دل کے چار خانے ہیں: دو ایٹریا اور دو وینٹریکلز، جن کے درمیان والوز خون کو واپس بہنے سے روکتے ہیں۔',
              'دایاں حصہ بغیر آکسیجن والا خون پھیپھڑوں کو اور بایاں حصہ آکسیجن والا خون پورے جسم کو پمپ کرتا ہے۔'
            ],
            marks: 5
          }
        ],
        mcqs: [
          {
            qEn: 'Average lifespan of human Red Blood Cells (RBCs) is:',
            optionsEn: ['30 days', '60 days', '120 days', '240 days'],
            qUr: 'انسانی سرخ خلیاتِ خون (RBCs) کی اوسط عمر کتنی ہوتی ہے؟',
            optionsUr: ['30 دن', '60 دن', '120 دن', '240 دن'],
            correctIndex: 2
          }
        ]
      }
    ]
  },
  {
    id: '9th-math',
    classLevel: '9th',
    subjectEn: 'Mathematics (Science)',
    subjectUr: 'ریاضی (سائنس)',
    stream: 'Science',
    totalMarks: 75,
    objectiveMarks: 15,
    subjectiveMarks: 60,
    pairingSummaryEn: 'MCQs: 15 · Short Q2 (Ch 1–5) · Short Q3 (Ch 6–11) · Short Q4 (Ch 12–17) · Long Q5–Q8 (Attempt 2 from Ch 1–7) + Compulsory Theorem Q9 (Ch 12 or Ch 16, 8 marks).',
    pairingSummaryUr: 'معروضی: 15 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات (باب 1 تا 7 میں سے 2) + لازمی مسئلہ (باب 12 یا 16 سے 8 نمبر)۔',
    chapters: [
      {
        id: '9-math-ch1',
        chapterNo: 1,
        titleEn: 'Matrices and Determinants',
        titleUr: 'قالب اور مقطعات (میٹریسز)',
        boardWeightage: '1–2 MCQs · 2 Short Qs · 1 Long Part (Cramer / Inverse)',
        summaryEn: 'Order of matrix, types of matrices, addition/multiplication, determinant |A| = ad - bc, singular vs non-singular, adjoint & inverse A⁻¹ = adj(A)/|A|, Cramer’s rule & matrix inversion method.',
        summaryUr: 'قالب کا مرتبہ، اقسام، جمع و ضرب، مقطع (ڈٹرمیننٹ)، ایڈجوائنٹ، معکوس اور کریمر کا اصول۔',
        definitions: [
          {
            termEn: 'Multiplicative Inverse & Cramer’s Rule',
            defEn: 'For 2×2 non-singular matrix A (|A| ≠ 0), A⁻¹ = Adj(A)/|A|. Cramer’s rule solves AX = B using x = |Ax|/|A| and y = |Ay|/|A|.',
            termUr: 'ضربی معکوس اور کریمر کا قانون',
            defUr: 'غیر نادر قالب A کا ضربی معکوس A⁻¹ = Adj(A)/|A| ہوتا ہے۔ کریمر کے اصول سے x = |Ax|/|A| اور y = |Ay|/|A|۔',
            formula: '|A| = ad - bc   |   A⁻¹ = (1 / |A|) · Adj(A)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Define Singular and Non-Singular matrices with an example.',
            aEn: 'A square matrix A is singular if its determinant |A| = 0 (e.g., [[3,6],[2,4]]). It is non-singular if |A| ≠ 0.',
            qUr: 'نادر اور غیر نادر قالب کی مثال کے ساتھ تعریف کریں۔',
            aUr: 'اگر مربع قالب A کا مقطع صفر ہو (|A| = 0) تو نادر قالب، اور اگر صفر نہ ہو تو غیر نادر قالب کہلاتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'Solve 2x - 2y = 4 and 3x + 2y = 6 using Matrix Inversion / Cramer’s Rule.',
            aPointsEn: [
              'Coefficient matrix A = [[2, -2], [3, 2]], X = [x, y]ᵀ, B = [4, 6]ᵀ.',
              '|A| = (2)(2) - (-2)(3) = 4 + 6 = 10 ≠ 0.',
              '|Ax| = [[4,-2],[6,2]] = 8 + 12 = 20 ⇒ x = 20/10 = 2.',
              '|Ay| = [[2,4],[3,6]] = 12 - 12 = 0 ⇒ y = 0/10 = 0. Solution Set = {(2, 0)}.'
            ],
            qUr: 'کریمر کے اصول سے حل کریں: 2x - 2y = 4 اور 3x + 2y = 6۔',
            aPointsUr: [
              'قالب A کا مقطع |A| = 4 + 6 = 10۔',
              '|Ax| = 8 + 12 = 20 پس x = 20/10 = 2۔',
              '|Ay| = 12 - 12 = 0 پس y = 0/10 = 0۔ حل سیٹ {(2, 0)}۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'If [[2, 6], [3, x]] is a singular matrix, then x equals:',
            optionsEn: ['6', '9', '12', '4'],
            qUr: 'اگر قالب [[2, 6], [3, x]] نادر ہو تو x کی قیمت ہے:',
            optionsUr: ['6', '9', '12', '4'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-math-ch2',
        chapterNo: 2,
        titleEn: 'Real & Complex Numbers',
        titleUr: 'حقیقی اور کمپلیکس اعداد',
        boardWeightage: '2 MCQs · 2 Short Qs · 1 Long Part (Ex 2.4 / 2.6)',
        summaryEn: 'Laws of exponents, surds/radicals, properties of real numbers, iota i = √-1 (i² = -1), complex conjugates, and arithmetic of a + bi.',
        summaryUr: 'قوت نما کے قوانین، حقیقی اعداد کی خصوصیات، ایوٹا (i² = -1) اور کمپلیکس اعداد کے جمع، تفریق و تقسیم۔',
        definitions: [
          {
            termEn: 'Complex Conjugate',
            defEn: 'For complex number z = a + bi, its conjugate is z̄ = a - bi obtained by changing the sign of the imaginary part.',
            termUr: 'کمپلیکس کا نجیوگیٹ',
            defUr: 'کمپلیکس عدد z = a + bi کا کا نجیوگیٹ z̄ = a - bi ہوتا ہے (تخیلی حصے کی علامت بدلنے سے)۔',
            formula: 'i² = -1   |   z = a + bi  ⇒  z̄ = a - bi'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Simplify (243)⁻²/³ (32)⁻¹/⁵ / √(196)⁻¹.',
            aEn: 'Write 243 = 3⁵, 32 = 2⁵, 196 = 14². Simplify exponents to obtain 14 / (3¹⁰/³ · 2) = 7 / (9 · 3¹/³).',
            qUr: 'قوت نما کے قوانین سے مختصر کریں: i²⁷ اور (2 + 3i)(2 - 3i)۔',
            aUr: 'i²⁷ = (i²)¹³·i = (-1)¹³·i = -i؛ اور (2+3i)(2-3i) = 4 - 9i² = 4 + 9 = 13۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Express (2 + 3i) / (4 - i) in standard form a + bi.',
            aPointsEn: [
              'Multiply numerator and denominator by conjugate (4 + i).',
              'Numerator = (2 + 3i)(4 + i) = 8 + 2i + 12i + 3i² = 5 + 14i.',
              'Denominator = 16 - i² = 17. Result = 5/17 + (14/17)i.'
            ],
            qUr: '(2 + 3i) / (4 - i) کو معیاری شکل a + bi میں تبدیل کریں۔',
            aPointsUr: [
              'اوپر اور نیچے مخرج کے کا نجیوگیٹ (4 + i) سے ضرب دیں۔',
              'شمار کنندہ = 5 + 14i اور مخرج = 17، پس جواب = 5/17 + (14/17)i۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'The value of i⁹ is:',
            optionsEn: ['1', '-1', 'i', '-i'],
            qUr: 'i⁹ کی قیمت برابر ہے:',
            optionsUr: ['1', '-1', 'i', '-i'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '9-math-ch3',
        chapterNo: 3,
        titleEn: 'Logarithms',
        titleUr: 'لوگارتھم',
        boardWeightage: '2 MCQs · 2 Short Qs · 1 Long Part (Ex 3.4)',
        summaryEn: 'Scientific notation, log_a(y) = x ⇔ a^x = y, characteristic and mantissa, four laws of logarithms, and numerical evaluation using log tables.',
        summaryUr: 'سائنسی ترقیم، لوگارتھم اور ایکسپونینشل شکل، خاصہ اور مینٹیسا، اور لوگارتھم کے چار قوانین۔',
        definitions: [
          {
            termEn: 'Four Laws of Logarithms',
            defEn: 'Fundamental rules for simplifying products, quotients, powers, and base changes in logarithmic expressions.',
            termUr: 'لوگارتھم کے چار قوانین',
            defUr: 'ضرب، تقسیم، قوت اور اساس کی تبدیلی کے قوانین۔',
            formula: 'log(mn)=log m+log n | log(m/n)=log m-log n | log(mⁿ)=n log m'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Find x if log_x(64) = 2.',
            aEn: 'Converting to exponential form: x² = 64 ⇒ x = 8 (since base x > 0).',
            qUr: 'اگر log_x(64) = 2 ہو تو x کی قیمت معلوم کریں۔',
            aUr: 'قوت نما کی شکل میں x² = 64، پس x = 8۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Evaluate (0.8176 × 13.64) using Logarithms.',
            aPointsEn: [
              'Let x = 0.8176 × 13.64 ⇒ log x = log(0.8176) + log(13.64).',
              'log(0.8176) = 1̄.9125, log(13.64) = 1.1348.',
              'log x = (-1 + 0.9125) + (1 + 0.1348) = 1.0473 ⇒ x = antilog(1.0473) ≈ 11.15.'
            ],
            qUr: 'لوگارتھم کی مدد سے (0.8176 × 13.64) کی قیمت معلوم کریں۔',
            aPointsUr: [
              'log x = log(0.8176) + log(13.64) = 1̄.9125 + 1.1348 = 1.0473۔',
              'اینٹی لوگ لینے سے x ≈ 11.15۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'If a^x = n, then:',
            optionsEn: ['a = log_x n', 'x = log_a n', 'x = log_n a', 'a = log_n x'],
            qUr: 'اگر a^x = n ہو تو:',
            optionsUr: ['a = log_x n', 'x = log_a n', 'x = log_n a', 'a = log_n x'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-math-ch4',
        chapterNo: 4,
        titleEn: 'Algebraic Expressions & Algebraic Formulas',
        titleUr: 'الجبری جملے اور کلیات',
        boardWeightage: '2 MCQs · 2 Short Qs · 1 Long Part',
        summaryEn: 'Polynomials, rational expressions, algebraic identities: (a±b)², (a±b)³, a³±b³, a²-b², rationalization of surds.',
        summaryUr: 'کثیر رقمی، ناطق جملے، الجبری کلیے اور مقادیرِ اصم کا ناطق بنانا۔',
        definitions: [
          {
            termEn: 'Key Algebraic Identities',
            defEn: 'Core formulas frequently tested in BISE Sargodha short & long questions.',
            termUr: 'اہم الجبری کلیات',
            defUr: 'امتحانات میں بار بار آنے والے الجبری فارمولے۔',
            formula: '(a+b)²+(a-b)²=2(a²+b²) | (a+b)³=a³+3ab(a+b)+b³ | a³±b³=(a±b)(a²∓ab+b²)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'If x + 1/x = 3, find x² + 1/x² and x³ + 1/x³.',
            aEn: 'x² + 1/x² = 3² - 2 = 7; x³ + 1/x³ = 3³ - 3(3) = 27 - 9 = 18.',
            qUr: 'اگر x + 1/x = 3 ہو تو x² + 1/x² اور x³ + 1/x³ معلوم کریں۔',
            aUr: 'x² + 1/x² = 9 - 2 = 7 اور x³ + 1/x³ = 27 - 9 = 18۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'If a + b + c = 7 and ab + bc + ca = 9, find a² + b² + c².',
            aPointsEn: [
              'Use formula: (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).',
              'Substitute: 7² = (a² + b² + c²) + 2(9).',
              '49 = (a² + b² + c²) + 18 ⇒ a² + b² + c² = 31.'
            ],
            qUr: 'اگر a + b + c = 7 اور ab + bc + ca = 9 ہو تو a² + b² + c² معلوم کریں۔',
            aPointsUr: [
              'کلیہ: (a+b+c)² = a²+b²+c² + 2(ab+bc+ca)۔',
              'قیمتیں درج کرنے سے 49 - 18 = 31۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Conjugate of surd (a + √b) is:',
            optionsEn: ['a + √b', 'a - √b', '√a - b', '-a - √b'],
            qUr: 'مقدارِ اصم (a + √b) کا کا نجیوگیٹ ہے:',
            optionsUr: ['a + √b', 'a - √b', '√a - b', '-a - √b'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-math-ch5-ch7',
        chapterNo: 5,
        titleEn: 'Factorization, Algebraic Manipulation & Linear Equations (Ch 5–7)',
        titleUr: 'تجزی، الجبری عمل اور یک درجی مساواتیں (باب 5 تا 7)',
        boardWeightage: '3 MCQs · 4 Short Qs · 2 Long Parts',
        summaryEn: 'Factorization types, Remainder & Factor Theorem (Ch 5), HCF/LCM & square root (Ch 6), linear & absolute value equations and inequalities (Ch 7).',
        summaryUr: 'تجزی کی اقسام، مسئلہ باقی، عادِ اعظم و ذواضعاف اقل، یک درجی اور مطلق قیمت کی مساواتیں۔',
        definitions: [
          {
            termEn: 'Remainder Theorem & HCF × LCM Rule',
            defEn: 'If P(x) is divided by (x - a), remainder R = P(a). Also p(x)·q(x) = HCF × LCM.',
            termUr: 'مسئلہ باقی اور عادِ اعظم و ذواضعاف اقل کا تعلق',
            defUr: 'اگر P(x) کو (x - a) پر تقسیم کیا جائے تو باقی P(a) ہوتا ہے؛ اور دو جملوں کا حاصل ضرب = عادِ اعظم × ذواضعاف اقل۔',
            formula: 'P(a) = R   |   p(x) · q(x) = HCF × LCM'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Solve |3x - 5| = 4.',
            aEn: '3x - 5 = 4 ⇒ 3x = 9 ⇒ x = 3; or 3x - 5 = -4 ⇒ 3x = 1 ⇒ x = 1/3. Solution Set = {1/3, 3}.',
            qUr: 'حل کریں: |3x - 5| = 4۔',
            aUr: '3x - 5 = ±4 ⇒ x = 3 اور x = 1/3۔ حل سیٹ = {1/3, 3}۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Factorize cubic polynomial x³ - 2x² - x + 2 by Factor Theorem.',
            aPointsEn: [
              'Let P(x) = x³ - 2x² - x + 2. Possible factors of 2 are ±1, ±2.',
              'P(1) = 1 - 2 - 1 + 2 = 0 ⇒ (x - 1) is a factor.',
              'P(-1) = -1 - 2 + 1 + 2 = 0 ⇒ (x + 1) is a factor.',
              'P(2) = 8 - 8 - 2 + 2 = 0 ⇒ (x - 2) is a factor. Answer: (x - 1)(x + 1)(x - 2).'
            ],
            qUr: 'مسئلہ تجزی کی مدد سے x³ - 2x² - x + 2 کی تجزی کریں۔',
            aPointsUr: [
              'P(1) = 0 پس (x-1) جزوِ ضربی ہے؛ P(-1) = 0 پس (x+1) جزوِ ضربی ہے؛ P(2) = 0 پس (x-2) جزوِ ضربی ہے۔',
              'جواب: (x - 1)(x + 1)(x - 2)۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Square root of (x² - 2x + 1) is:',
            optionsEn: ['±(x + 1)', '±(x - 1)', 'x - 2', '(x - 1)²'],
            qUr: '(x² - 2x + 1) کا جذر المربع برابر ہے:',
            optionsUr: ['±(x + 1)', '±(x - 1)', 'x - 2', '(x - 1)²'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-math-ch8-ch11',
        chapterNo: 8,
        titleEn: 'Linear Graphs, Coordinate Geometry & Triangles (Ch 8–11)',
        titleUr: 'خطی گراف، کوآرڈینیٹ جیومیٹری اور متماثل مثلثیں (باب 8 تا 11)',
        boardWeightage: '3 MCQs · 4 Short Qs',
        summaryEn: 'Cartesian plane, y = mx + c, distance formula d = √((x₂-x₁)²+(y₂-y₁)²), midpoint formula, congruent triangles (SAS, ASA, SSS, RHS) & parallelogram properties.',
        summaryUr: 'یک درجی گراف، فاصلے اور درمیانی نقطے کے فارمولے، متماثل مثلثیں اور متوازی الاضلاع کے مسائل۔',
        definitions: [
          {
            termEn: 'Distance & Midpoint Formulas',
            defEn: 'Coordinate geometry formulas for points P(x₁, y₁) and Q(x₂, y₂).',
            termUr: 'فاصلے اور درمیانی نقطے کے فارمولے',
            defUr: 'دو نقاط کے درمیان فاصلہ اور درمیانی نقطہ معلوم کرنے کے فارمولے۔',
            formula: 'd = √[(x₂-x₁)² + (y₂-y₁)²]   |   M = ((x₁+x₂)/2, (y₁+y₂)/2)'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Find the distance and midpoint between A(9, 2) and B(7, 2).',
            aEn: 'Distance d = √((7-9)² + (2-2)²) = √4 = 2. Midpoint M = ((9+7)/2, (2+2)/2) = (8, 2).',
            qUr: 'نقاط A(9, 2) اور B(7, 2) کے درمیان فاصلہ اور درمیانی نقطہ معلوم کریں۔',
            aUr: 'فاصلہ = √((-2)² + 0) = 2؛ درمیانی نقطہ = (8, 2)۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Prove that points A(0, 2), B(√3, 1), and C(0, -2) form a right triangle or test collinearity.',
            aPointsEn: [
              'Compute |AB| = √[(√3-0)² + (1-2)²] = √(3+1) = 2.',
              'Compute |BC| = √[(0-√3)² + (-2-1)²] = √(3+9) = √12.',
              'Compute |AC| = √[(0-0)² + (-2-2)²] = 4.',
              'Since |AB|² + |BC|² = 4 + 12 = 16 = |AC|², ΔABC is right-angled at B.'
            ],
            qUr: 'ثابت کریں کہ نقاط A(0,2)، B(√3,1) اور C(0,-2) قائمہ الزاویہ مثلث بناتے ہیں۔',
            aPointsUr: [
              '|AB| = 2، |BC| = √12 اور |AC| = 4۔',
              '|AB|² + |BC|² = 4 + 12 = 16 = |AC|²، پس مسئلہ فیثاغورث سے مثلث قائمہ الزاویہ ہے۔'
            ],
            marks: 4
          }
        ],
        mcqs: [
          {
            qEn: 'Point (-3, 4) lies in which quadrant?',
            optionsEn: ['I', 'II', 'III', 'IV'],
            qUr: 'نقطہ (-3, 4) کس ربع میں واقع ہے؟',
            optionsUr: ['پہلا', 'دوسرا', 'تیسرا', 'چوتھا'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-math-ch12-ch17',
        chapterNo: 12,
        titleEn: 'Compulsory Theorems & Practical Geometry (Ch 12–17)',
        titleUr: 'لازمی مسائل (تھیورمز) اور عملی جیومیٹری (باب 12 تا 17)',
        boardWeightage: '3 MCQs · 4 Short Qs · Compulsory 8-Mark Theorem (Ch 12 / 16)',
        summaryEn: 'Perpendicular & angle bisectors theorems (Ch 12 — Most Important for 8-mark Theorem!), Pythagoras theorem (Ch 15), Area theorems (Ch 16), and triangle constructions (Ch 17).',
        summaryUr: 'عمودی اور زاویوں کے ناصف کے مسائل (باب 12 لازمی 8 نمبر)، مسئلہ فیثاغورث (باب 15)، رقبے کے مسائل (باب 16) اور عملی جیومیٹری۔',
        definitions: [
          {
            termEn: 'BISE Sargodha Compulsory 8-Mark Theorem Rule',
            defEn: 'Q9 gives a choice between ONE theorem from Chapter 12 and ONE theorem from Chapter 16. Write Given, To Prove, Construction, Figure, and Statements/Reasons clearly.',
            termUr: 'بورڈ امتحان میں 8 نمبر کے لازمی مسئلے کا اصول',
            defUr: 'سوال نمبر 9 میں باب 12 یا باب 16 میں سے ایک مسئلہ کرنا لازمی ہے۔ شکل، معلوم، مطلوب، عمل اور ثبوت مکمل لکھیں۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Verify whether sides 5 cm, 12 cm, 13 cm form a right-angled triangle.',
            aEn: '5² + 12² = 25 + 144 = 169 = 13². Yes, by converse of Pythagoras Theorem, it is a right-angled triangle.',
            qUr: 'تصدیق کریں کہ آیا اضلاع 5 cm، 12 cm اور 13 cm قائمہ مثلث بناتے ہیں۔',
            aUr: '5² + 12² = 25 + 144 = 169 = 13²، جی ہاں یہ قائمہ الزاویہ مثلث ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Theorem 12.1.1: Any point on the right bisector of a line segment is equidistant from its end points.',
            aPointsEn: [
              'Given: Line LM intersects segment AB at midpoint C so LM ⊥ AB and AC ≅ BC; P is any point on LM.',
              'To Prove: PA ≅ PB.',
              'Construction: Join P to A and P to B.',
              'Proof (ΔACP ≅ ΔBCP): AC ≅ BC (Given), ∠ACP ≅ ∠BCP (90° each), PC ≅ PC (Common). By SAS postulate, ΔACP ≅ ΔBCP ⇒ PA ≅ PB.'
            ],
            qUr: 'مسئلہ 12.1.1: کسی قطعہ خط کے عمودی ناصف پر واقع ہر نقطہ اس کے سروں سے مساوی الفاصلہ ہوتا ہے۔',
            aPointsUr: [
              'معلوم: خط LM قطعہ خط AB کا عمودی ناصف ہے جو C پر قطع کرتا ہے، اور P خط LM پر کوئی نقطہ ہے۔',
              'مطلوب: mPA = mPB۔',
              'عمل: نقطہ P کو A اور B سے ملائیں۔',
              'ثبوت: مثلث ACP اور مثلث BCP میں AC ≅ BC (معلوم)، ∠ACP ≅ ∠BCP = 90°، PC ≅ PC (مشترک)۔ پس ض۔ز۔ض سے دونوں مثلثیں متماثل ہیں، اس لیے PA ≅ PB۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: 'The right bisectors of the three sides of a triangle are:',
            optionsEn: ['Parallel', 'Concurrent', 'Collinear', 'Perpendicular to each other'],
            qUr: 'کسی مثلث کے تینوں اضلاع کے عمودی ناصف ہوتے ہیں:',
            optionsUr: ['متوازی', 'ہم نقطہ (کنکرنٹ)', 'ہم خط', 'ایک دوسرے پر عمود'],
            correctIndex: 1
          }
        ]
      }
    ]
  },
  {
    id: '9th-computer',
    classLevel: '9th',
    subjectEn: 'Computer Science',
    subjectUr: 'کمپیوٹر سائنس',
    stream: 'Science',
    totalMarks: 50,
    objectiveMarks: 10,
    subjectiveMarks: 40,
    practicalMarks: 25,
    pairingSummaryEn: 'MCQs: 10 · Short Q2 (Ch 1, 2) · Short Q3 (Ch 3, 4) · Short Q4 (Ch 5) · Long Qs: Attempt 2 of 3 (Ch 1, 2, 3/4).',
    pairingSummaryUr: 'معروضی: 10 نمبر · مختصر سوالات Q2 تا Q4 · تفصیلی سوالات: 3 میں سے کوئی سے 2 حل کریں۔',
    chapters: [
      {
        id: '9-cs-ch1',
        chapterNo: 1,
        titleEn: 'Problem Solving',
        titleUr: 'مسئلہ حل کرنا (پرابلم سالونگ)',
        boardWeightage: '2 MCQs · 4 Short Qs · 1 Long Q',
        summaryEn: '5 steps of problem solving, flowcharts (symbols & examples), algorithms (pseudocode), efficiency, verification & validation using trace tables.',
        summaryUr: 'مسئلہ حل کرنے کے مراحل، فلو چارٹ کی علامات، الگورتھم، تصدیق و توثیق اور ٹریس ٹیبل۔',
        definitions: [
          {
            termEn: 'Flowchart vs Algorithm',
            defEn: 'A flowchart is a graphical representation of steps to solve a problem using standard symbols. An algorithm is a step-by-step finite set of instructions written in plain human language.',
            termUr: 'فلو چارٹ اور الگورتھم',
            defUr: 'فلو چارٹ علامات کی مدد سے مسئلے کے حل کی تصویری شکل ہے جبکہ الگورتھم عام زبان میں مرحلہ وار ہدایات کی فہرست ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between Verification and Validation.',
            aEn: 'Verification tests whether the solution works correctly for given inputs ("Are we building the product right?"). Validation tests whether the solution solves the actual user problem ("Are we building the right product?").',
            qUr: 'ویری فکیشن اور ویلیڈیشن میں فرق بیان کریں۔',
            aUr: 'ویری فکیشن یہ چیک کرتی ہے کہ حل درست کام کر رہا ہے یا نہیں، جبکہ ویلیڈیشن یہ یقینی بناتی ہے کہ حل مطلوبہ مسئلے کی ضروریات پوری کرتا ہے۔',
            boardTag: 'BISE SGD Repeated'
          }
        ],
        longQuestions: [
          {
            qEn: 'List and explain the 5 basic steps of Problem Solving.',
            aPointsEn: [
              '1. Defining a Problem (identifying inputs, processes, and expected output).',
              '2. Understanding a Problem (5Ws: What, Who, When, Where, Why).',
              '3. Planning a Solution (Divide & Conquer, Guess/Check, Act it out, Prototype).',
              '4. Defining Candid Solutions (exploring multiple valid approaches).',
              '5. Selecting the Best Solution (based on speed, cost, and simplicity).'
            ],
            qUr: 'مسئلہ حل کرنے کے پانچ بنیادی مراحل تفصیل سے بیان کریں۔',
            aPointsUr: [
              '1۔ مسئلے کی تعریف کرنا (Inputs اور Outputs واضح کرنا)۔',
              '2۔ مسئلے کو سمجھنا (5Ws اصول)۔',
              '3۔ حل کی منصوبہ بندی کرنا۔',
              '4۔ ممکنہ حل تلاش کرنا۔',
              '5۔ بہترین حل کا انتخاب کرنا۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: 'Which flowchart symbol represents a decision / condition?',
            optionsEn: ['Oval', 'Rectangle', 'Diamond', 'Parallelogram'],
            qUr: 'فلو چارٹ میں فیصلہ (Condition) کے لیے کون سی علامت استعمال ہوتی ہے؟',
            optionsUr: ['بیضوی (اوول)', 'مستطیل', 'ڈائمنڈ (ہیرے جیسی)', 'متوازی الاضلاع'],
            correctIndex: 2
          }
        ]
      },
      {
        id: '9-cs-ch2',
        chapterNo: 2,
        titleEn: 'Binary System',
        titleUr: 'بائنری سسٹم',
        boardWeightage: '2 MCQs · 4 Short Qs · 1 Long Q',
        summaryEn: 'Number systems (Decimal, Binary, Hexadecimal), conversions, computer memory units (Bit, Byte, KB, MB, GB, TB), ASCII, Boolean algebra & logic gates (AND, OR, NOT) truth tables.',
        summaryUr: 'عددی نظام، بائنری اور ہیکساڈیسمل تبدیلیاں، میموری یونٹس، ASCII اور بولین الجبرا (AND, OR, NOT)۔',
        definitions: [
          {
            termEn: 'Bit, Byte & ASCII',
            defEn: 'A Bit is the smallest unit (0 or 1); 1 Byte = 8 Bits. ASCII (American Standard Code for Information Interchange) assigns numeric codes to text characters.',
            termUr: 'بٹ، بائٹ اور ASCII',
            defUr: 'بٹ ڈیٹا کی سب سے چھوٹی اکائی (0 یا 1) ہے اور 8 بٹس مل کر 1 بائٹ بناتے ہیں۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Convert decimal 25 into Binary.',
            aEn: 'Repeatedly divide by 2: 25÷2=12 R1, 12÷2=6 R0, 6÷2=3 R0, 3÷2=1 R1, 1÷2=0 R1 ⇒ (11001)₂.',
            qUr: 'اعشاری عدد 25 کو بائنری میں تبدیل کریں۔',
            aUr: '2 سے مسلسل تقسیم کرنے پر (11001)₂ حاصل ہوتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain AND, OR, and NOT Boolean operators with their truth tables.',
            aPointsEn: [
              'AND (P · Q): True (1) only when both inputs are True (1).',
              'OR (P + Q): True (1) when at least one input is True (1).',
              'NOT (P̄): Reverses input (1 becomes 0, 0 becomes 1).'
            ],
            qUr: 'AND، OR اور NOT بولین آپریٹرز کی ٹرتھ ٹیبل کے ساتھ وضاحت کریں۔',
            aPointsUr: [
              'AND آپریٹر: نتیجہ صرف تب True ہوتا ہے جب دونوں ان پٹس True ہوں۔',
              'OR آپریٹر: اگر کوئی ایک ان پٹ بھی True ہو تو نتیجہ True ہوتا ہے۔',
              'NOT آپریٹر: ان پٹ کو الٹ دیتا ہے (1 کو 0 اور 0 کو 1)۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: '1 Kilobyte (KB) equals:',
            optionsEn: ['1000 bits', '1024 bytes', '512 bytes', '1024 bits'],
            qUr: '1 کلو بائٹ (KB) برابر ہوتا ہے:',
            optionsUr: ['1000 بٹس', '1024 بائٹس', '512 بائٹس', '1024 بٹس'],
            correctIndex: 1
          }
        ]
      },
      {
        id: '9-cs-ch3-ch5',
        chapterNo: 3,
        titleEn: 'Networks, Data Privacy & HTML Web Design (Ch 3–5)',
        titleUr: 'نیٹ ورکس، ڈیٹا پرائیویسی اور ویب ڈیزائننگ HTML (باب 3 تا 5)',
        boardWeightage: '6 MCQs · 10 Short Qs · 1 Long Q',
        summaryEn: 'Topologies (Bus, Star, Ring, Mesh), TCP/IP layers, IPv4 vs IPv6, HTTP/FTP/SMTP protocols, piracy/encryption/Caesar cipher, and HTML tags (<h1>, <p>, <a>, <img>, <table>).',
        summaryUr: 'نیٹ ورک ٹوپولوجیز، TCP/IP، پروٹوکولز، ڈیٹا سکیورٹی/انکرپشن اور HTML ویب پیج ٹیگز۔',
        definitions: [
          {
            termEn: 'HTML (HyperText Markup Language)',
            defEn: 'Standard markup language for creating web pages using paired/singular tags like <html>, <head>, <body>, <h1>, <p>, <a href="">, <img src="">.',
            termUr: 'ایچ ٹی ایم ایل (HTML)',
            defUr: 'ویب صفحات بنانے کی معیاری زبان جو ٹیگز مثلاً <h1>، <p>، <a> اور <img> استعمال کرتی ہے۔'
          }
        ],
        shortQuestions: [
          {
            qEn: 'Differentiate between IPv4 and IPv6 addresses.',
            aEn: 'IPv4 uses 32 bits (4 decimal groups separated by dots, e.g., 192.168.1.1). IPv6 uses 128 bits (8 hexadecimal groups separated by colons) to support billions more devices.',
            qUr: 'IPv4 اور IPv6 میں فرق لکھیں۔',
            aUr: 'IPv4 32 بٹس پر مشتمل ہوتا ہے جبکہ IPv6 128 بٹس کا ایڈریس ہے جو کہیں زیادہ ڈیوائسز کو سپورٹ کرتا ہے۔'
          }
        ],
        longQuestions: [
          {
            qEn: 'Explain Star and Bus Network Topologies with advantages and disadvantages.',
            aPointsEn: [
              'Bus Topology: All nodes connect to a single backbone cable. Cheap and simple, but backbone failure halts the whole network.',
              'Star Topology: All nodes connect to a central Hub/Switch. Easy to troubleshoot one faulty node, though dependent on the central switch.'
            ],
            qUr: 'سٹار اور بس نیٹ ورک ٹوپولوجی کے فوائد اور نقصانات بیان کریں۔',
            aPointsUr: [
              'بس ٹوپولوجی: تمام کمپیوٹر ایک مرکزی کیبل سے جڑے ہوتے ہیں؛ سستی ہے مگر مرکزی کیبل خراب ہونے پر پورا نیٹ ورک بند ہو جاتا ہے۔',
              'سٹار ٹوپولوجی: تمام کمپیوٹر ایک مرکزی ہب یا سوئچ سے جڑے ہوتے ہیں؛ خرابی تلاش کرنا آسان ہوتا ہے۔'
            ],
            marks: 8
          }
        ],
        mcqs: [
          {
            qEn: 'Which HTML tag is used to create a hyperlink?',
            optionsEn: ['<link>', '<a>', '<href>', '<img>'],
            qUr: 'HTML میں ہائپر لنک بنانے کے لیے کون سا ٹیگ استعمال ہوتا ہے؟',
            optionsUr: ['<link>', '<a>', '<href>', '<img>'],
            correctIndex: 1
          }
        ]
      }
    ]
  }
];
