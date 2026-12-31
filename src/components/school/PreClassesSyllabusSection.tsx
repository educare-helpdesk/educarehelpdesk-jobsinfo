import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Blocks,
  Calculator,
  Check,
  Copy,
  Globe,
  MessageCircle,
  Palette,
  Printer,
  Sparkles,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE } from '../../types/schoolTypes';
import { safeCopyToClipboard } from '../../utils/clipboard';

type PreClassKey = 'playgroup' | 'montessori' | 'advanced-montessori' | 'nursery';
type TermKey = 'all' | 'term1' | 'term2' | 'final';

interface SubjectSyllabus {
  subject: string;
  term1: string[];
  term2: string[];
  final: string[];
  isUrdu?: boolean;
  cardClass: string;
  iconBg: string;
  titleColor: string;
  icon: 'english' | 'urdu' | 'math' | 'gk' | 'islamiat' | 'montessori' | 'art';
}

interface PreClassSyllabusData {
  key: PreClassKey;
  label: string;
  ageGroup: string;
  timing: string;
  focus: string;
  subjects: SubjectSyllabus[];
}

const TERM_OPTIONS: Array<{ key: TermKey; label: string }> = [
  { key: 'all', label: 'All Terms' },
  { key: 'term1', label: 'First Term' },
  { key: 'term2', label: 'Mid Term' },
  { key: 'final', label: 'Final Term' },
];

const SUBJECT_ICONS = {
  english: BookOpen,
  urdu: BookOpen,
  math: Calculator,
  gk: Globe,
  islamiat: Sparkles,
  montessori: Blocks,
  art: Palette,
};

const PRE_CLASSES_SYLLABUS: PreClassSyllabusData[] = [
  {
    key: 'playgroup',
    label: 'Playgroup',
    ageGroup: 'Age 3+ Years',
    timing: '08:00 AM – 12:00 PM',
    focus: 'Gentle school adjustment, listening & speaking confidence, sensory exploration, tracing readiness, and happy daily habits.',
    subjects: [
      {
        subject: 'English (Oral & Pre-Writing)',
        icon: 'english',
        cardClass: 'bg-blue-50/70 border-blue-200',
        iconBg: 'bg-blue-600 text-white',
        titleColor: 'text-blue-950',
        term1: [
          'Phonic sounds & recognition: A to H (with picture flashcards)',
          'Pre-writing strokes: standing, sleeping & slanting lines',
          'Action rhymes: Twinkle Twinkle, Johnny Johnny, ABC song',
        ],
        term2: [
          'Phonic sounds & recognition: I to Q (with real objects)',
          'Curved lines, zig-zag patterns & dot-to-dot tracing',
          'Simple oral greetings: Good Morning, Thank You, Please, Sorry',
        ],
        final: [
          'Complete A to Z oral phonics & visual letter recognition',
          'Trace uppercase letters A–Z smoothly with thick crayon/pencil',
          'Speak short phrases: “My name is…”, “May I drink water?”',
        ],
      },
      {
        subject: 'Urdu (حروفِ تہجی و زبانی)',
        icon: 'urdu',
        isUrdu: true,
        cardClass: 'bg-emerald-50/70 border-emerald-200',
        iconBg: 'bg-emerald-600 text-white',
        titleColor: 'text-emerald-950',
        term1: [
          'ا تا خ زبانی پہچان، آوازیں اور تصویری الفاظ',
          'آڑی اور سیدھی لکیروں پر رنگ بھرنا اور ڈاٹس ملانا',
          'نظمیں: ابو لائے موٹر کار، مچھلی جل کی رانی ہے',
        ],
        term2: [
          'د تا ص زبانی پہچان اور اشیاء کی مدد سے دہرائی',
          'سادہ خاکوں میں رنگ اور حروف کی ٹریسنگ کی مشق',
          'ادب کے الفاظ: السلام علیکم، شکریہ، جی امی، جی ابو',
        ],
        final: [
          'ض تا ے اور مکمل حروفِ تہجی (ا تا ے) کی زبانی پہچان',
          'بنیادی حروف پر پنسل پھیرنا اور درست گرفت',
          'آسان نظمیں اور روزمرہ گفتگو میں خود اعتمادی',
        ],
      },
      {
        subject: 'Mathematics (Early Concepts)',
        icon: 'math',
        cardClass: 'bg-amber-50/80 border-amber-200',
        iconBg: 'bg-amber-500 text-slate-950',
        titleColor: 'text-amber-950',
        term1: [
          'Oral counting 1–5 with blocks, fingers, and toys',
          'Primary colors: Red, Blue, Yellow',
          'Basic concepts: Big / Small, Circle shape',
        ],
        term2: [
          'Oral counting 1–10 & number tracing 1–5',
          'More colors: Green, Orange, Pink',
          'Concepts: Tall / Short, Square & Triangle shapes',
        ],
        final: [
          'Oral counting 1–15 & recognize/trace numbers 1–10',
          'Match objects with quantities (1–10)',
          'Review colors, basic shapes, In/Out & Full/Empty',
        ],
      },
      {
        subject: 'General Knowledge',
        icon: 'gk',
        cardClass: 'bg-sky-50/80 border-sky-200',
        iconBg: 'bg-sky-600 text-white',
        titleColor: 'text-sky-950',
        term1: [
          'Myself, my name, my parents & classroom items',
          'Parts of the body (head, eyes, ears, nose, hands, feet)',
          'Common fruits: Apple, Banana, Mango, Orange',
        ],
        term2: [
          'Common vegetables: Potato, Tomato, Carrot, Onion',
          'Pet & farm animals with their sounds',
          'Cleanliness habits: washing hands & brushing teeth',
        ],
        final: [
          'Means of transport: Car, Bus, Bike, Aeroplane',
          'Weather & seasons: Sunny, Rainy, Hot, Cold',
          'Good manners at home, school, and table',
        ],
      },
      {
        subject: 'Islamiat & Nazra Basics',
        icon: 'islamiat',
        cardClass: 'bg-teal-50/70 border-teal-200',
        iconBg: 'bg-teal-600 text-white',
        titleColor: 'text-teal-950',
        term1: [
          'Assalam-o-Alaikum, Bismillah & Alhamdulillah',
          'Ta’awuz (A’uzu billah) & First Kalma (Tayyab) oral intro',
          'Short story: Allah is our Creator',
        ],
        term2: [
          'Dua before eating & after eating (short form)',
          'Dua for drinking water & milk',
          'Respecting parents, teachers & sharing with friends',
        ],
        final: [
          'First Kalma complete oral recitation with confidence',
          'Dua before sleeping & waking up (intro)',
          'Oral questions: Who is our Prophet (PBUH)? What is our religion?',
        ],
      },
      {
        subject: 'Montessori Practical Life & Sensorial',
        icon: 'montessori',
        cardClass: 'bg-indigo-50/70 border-indigo-200',
        iconBg: 'bg-indigo-600 text-white',
        titleColor: 'text-indigo-950',
        term1: [
          'Carrying chairs/trays quietly & rolling floor mats',
          'Dry pouring (grains/beans) & large bead threading',
          'Sorting objects by color (Red, Blue, Yellow)',
        ],
        term2: [
          'Spooning transfer & opening/closing large jars and boxes',
          'Basic dressing frame: Velcro & large buttons',
          'Building simple Pink Tower blocks (big to small)',
        ],
        final: [
          'Water pouring between small pitchers with care',
          'Folding napkins, pegging clips & tidying shelf',
          'Cylinder block knob grasp & size matching',
        ],
      },
      {
        subject: 'Art, Craft & Rhymes',
        icon: 'art',
        cardClass: 'bg-rose-50/70 border-rose-200',
        iconBg: 'bg-rose-600 text-white',
        titleColor: 'text-rose-950',
        term1: [
          'Free coloring & large picture scribbling with jumbo crayons',
          'Thumb printing & simple paper tearing activity',
          'Fruit & color-day celebration crafts',
        ],
        term2: [
          'Clay dough rolling (snakes, balls & simple shapes)',
          'Handprint painting & sponge dabbing art',
          'Pasting pre-cut shapes (house, sun, flower)',
        ],
        final: [
          'Guided coloring within bold outlines',
          'Simple greeting card & seasonal craft project',
          'Group action rhymes & confident stage expression',
        ],
      },
    ],
  },
  {
    key: 'montessori',
    label: 'Montessori',
    ageGroup: 'Age 3.5 – 5 Years',
    timing: '08:00 AM – 12:00 PM',
    focus: 'Authentic hands-on Montessori materials, sandpaper letters, independent writing readiness, early number sense, and spoken English.',
    subjects: [
      {
        subject: 'English (Phonics & Writing)',
        icon: 'english',
        cardClass: 'bg-blue-50/70 border-blue-200',
        iconBg: 'bg-blue-600 text-white',
        titleColor: 'text-blue-950',
        term1: [
          'Sandpaper letters & phonics: a–i (uppercase & lowercase)',
          'Beginning sound matching with picture cards',
          'Pencil grip mastery & writing A–I / a–i on lined sheets',
        ],
        term2: [
          'Sandpaper letters & phonics: j–r (uppercase & lowercase)',
          'Oral blending of 2-letter sounds (at, an, in, on, it)',
          'Writing J–R / j–r & missing letter exercises',
        ],
        final: [
          'Complete A–Z & a–z phonics, recognition, and writing',
          'Read first 3-letter CVC words (cat, bat, pin, sun, cup)',
          'Short spoken Q&A: My school, my favorite fruit & color',
        ],
      },
      {
        subject: 'Urdu (حروف، دو حرفی و تحریر)',
        icon: 'urdu',
        isUrdu: true,
        cardClass: 'bg-emerald-50/70 border-emerald-200',
        iconBg: 'bg-emerald-600 text-white',
        titleColor: 'text-emerald-950',
        term1: [
          'ا تا خ پہچان، لکھائی اور شروع کی آواز سے الفاظ',
          'حروف کی درست بناوٹ اور نقطوں کی پہچان',
          'سادہ نظمیں اور حمد کا ابتدائی تعارف',
        ],
        term2: [
          'د تا ط مکمل پہچان، لکھائی اور تصویری الفاظ',
          'آدھی اشکال کا ابتدائی تعارف (ب، پ، ت، ج، س)',
          'تصاویر دیکھ کر نام بتانا اور مختصر جملے بولنا',
        ],
        final: [
          'مکمل حروفِ تہجی (ا تا ے) پڑھنا، لکھنا اور خالی جگہ پر کرنا',
          'ا، و کے ساتھ سادہ جوڑ: با، پا، تا، جا، ما',
          'درست تلفظ کے ساتھ نظمیں اور روزمرہ گفتگو',
        ],
      },
      {
        subject: 'Mathematics (Sensorial & Numbers)',
        icon: 'math',
        cardClass: 'bg-amber-50/80 border-amber-200',
        iconBg: 'bg-amber-500 text-slate-950',
        titleColor: 'text-amber-950',
        term1: [
          'Number rods & recognition: 1–10 (oral & written)',
          'Spindle box counting (concept of zero & quantity)',
          '2D shapes: Circle, Square, Triangle, Rectangle',
        ],
        term2: [
          'Numbers 1–25 oral & written, count & circle activities',
          'What comes after & between (1–15)',
          'Concepts: Heavy / Light, Thick / Thin, Long / Short',
        ],
        final: [
          'Numbers 1–50 oral & written with neat formation',
          'Number words 1–10 (One to Ten) recognition',
          'Simple picture-based addition (1+1 up to 5) & backward 10–1',
        ],
      },
      {
        subject: 'General Knowledge & Nature',
        icon: 'gk',
        cardClass: 'bg-sky-50/80 border-sky-200',
        iconBg: 'bg-sky-600 text-white',
        titleColor: 'text-sky-950',
        term1: [
          'Myself, my family members & five senses',
          'Days of the week (oral) & healthy food habits',
          'Domestic & wild animals with homes',
        ],
        term2: [
          'Months of the year (oral) & four seasons',
          'Traffic lights & basic road safety rules',
          'Living & non-living things (simple examples)',
        ],
        final: [
          'Our country Pakistan, flag, national symbols',
          'Community helpers: Teacher, Doctor, Farmer, Policeman',
          'Parts of a plant & caring for environment',
        ],
      },
      {
        subject: 'Islamiat & Nazra Quran',
        icon: 'islamiat',
        cardClass: 'bg-teal-50/70 border-teal-200',
        iconBg: 'bg-teal-600 text-white',
        titleColor: 'text-teal-950',
        term1: [
          'Ta’awuz, Tasmiyah, First Kalma & Surah Fatiha (intro)',
          'Dua for knowledge (Rabbi Zidni Ilma)',
          'Islamic manners: greeting, honesty & kindness',
        ],
        term2: [
          'Second Kalma (Shahadat) oral practice',
          'Surah Ikhlas & Duas before/after meals',
          'Basic facts: 5 daily prayers names & Holy Quran',
        ],
        final: [
          'Confident recitation: First & Second Kalma, Surah Fatiha & Ikhlas',
          'Duas for entering/leaving home & sleeping/waking',
          'Stories of honesty, obedience to parents & sharing',
        ],
      },
      {
        subject: 'Montessori Practical & Sensorial Lab',
        icon: 'montessori',
        cardClass: 'bg-indigo-50/70 border-indigo-200',
        iconBg: 'bg-indigo-600 text-white',
        titleColor: 'text-indigo-950',
        term1: [
          'Pink Tower, Brown Stair & Red Rods visual grading',
          'Color tablets Box 1 & 2 matching',
          'Button, snap & zip dressing frames',
        ],
        term2: [
          'Knobbed & knobless cylinders exploration',
          'Pouring water accurately, tonging & tweezer transfer',
          'Geometric cabinet shape tracing & touch boards (rough/smooth)',
        ],
        final: [
          'Lacing & bow-tying frame practice',
          'Care of plants, polishing, dusting & table setting',
          'Sound cylinders & basic mystery bag guessing',
        ],
      },
      {
        subject: 'Art, Craft & Creative Expression',
        icon: 'art',
        cardClass: 'bg-rose-50/70 border-rose-200',
        iconBg: 'bg-rose-600 text-white',
        titleColor: 'text-rose-950',
        term1: [
          'Controlled coloring, pattern drawing & collage work',
          'Clay modeling of fruits, animals & letters',
          'Vegetable printing & paper tearing mosaics',
        ],
        term2: [
          'Simple origami folding (boat, cap, flower)',
          'Watercolor brush control & seasonal wall displays',
          'Paper plate craft & friendship cards',
        ],
        final: [
          'Guided drawing: house, tree, sun, butterfly, flag',
          'Creative exhibition project & neat art portfolio',
          'Show-and-tell confidence & recitation performance',
        ],
      },
    ],
  },
  {
    key: 'advanced-montessori',
    label: 'Advanced Montessori',
    ageGroup: 'Age 5 – 6 Years',
    timing: '08:00 AM – 12:00 PM',
    focus: 'Smooth bridge into primary school: fluent phonics reading, independent short sentences, Urdu word building, addition/subtraction, and presentation skills.',
    subjects: [
      {
        subject: 'English (Reading, Grammar & Writing)',
        icon: 'english',
        cardClass: 'bg-blue-50/70 border-blue-200',
        iconBg: 'bg-blue-600 text-white',
        titleColor: 'text-blue-950',
        term1: [
          'Revision A–Z, vowels (a, e, i, o, u) & consonants',
          'CVC word families (-at, -an, -en, -ig, -op, -ug)',
          'Use of a / an & simple dictation of 3-letter words',
        ],
        term2: [
          'Digraphs (sh, ch, th, ee, oo) & sight words reading',
          'Use of This / That, These / Those, Is / Are',
          'Short guided sentences & singular / plural basics',
        ],
        final: [
          'Reading short illustrated stories fluently with comprehension',
          'Write 5 simple lines: Myself, My School, My Cat/Pet',
          'Opposites, action words, capital letter & full stop rule',
        ],
      },
      {
        subject: 'Urdu (الفاظ سازی، پڑھائی و لکھائی)',
        icon: 'urdu',
        isUrdu: true,
        cardClass: 'bg-emerald-50/70 border-emerald-200',
        iconBg: 'bg-emerald-600 text-white',
        titleColor: 'text-emerald-950',
        term1: [
          'مکمل حروفِ تہجی اور آدھی اشکال کی پختہ مشق',
          'دو حرفی اور سہ حرفی الفاظ (اب، سب، گھر، قلم، عام)',
          'تصویری املاء اور خوشخطی کی مشق',
        ],
        term2: [
          'چہار حرفی الفاظ، یہ / وہ اور ہے / ہیں کا استعمال',
          'مذکر / مؤنث، واحد / جمع کا ابتدائی تعارف',
          'مختصر جملے پڑھنا اور خود لکھنا',
        ],
        final: [
          'آسان اردو عبارت روانی سے پڑھنا اور سوالوں کے زبانی جواب',
          'میرا نام / میرا سکول پر 4 سے 5 آسان جملے لکھنا',
          'الفاظ کے متضاد، گنتی ایک تا دس اور املاء کی تیاری',
        ],
      },
      {
        subject: 'Mathematics (Operations & Logic)',
        icon: 'math',
        cardClass: 'bg-amber-50/80 border-amber-200',
        iconBg: 'bg-amber-500 text-slate-950',
        titleColor: 'text-amber-950',
        term1: [
          'Numbers 1–100 counting, writing & missing numbers',
          'Number names: One to Twenty & backward counting 20–1',
          'Before / After / Between & Greater / Smaller signs (>, <)',
        ],
        term2: [
          'Single-digit addition & subtraction (using bead bars & objects)',
          'Skip counting by 2s and 5s & Table of 2',
          '3D solid shapes intro: Cube, Sphere, Cone, Cylinder',
        ],
        final: [
          'Two-digit addition/subtraction (without carry/borrow)',
          'Tables of 2 & 3, reading O’clock time on analog clock',
          'Simple Pakistani currency recognition (Rs. 10, 20, 50, 100)',
        ],
      },
      {
        subject: 'General Knowledge & Social Discovery',
        icon: 'gk',
        cardClass: 'bg-sky-50/80 border-sky-200',
        iconBg: 'bg-sky-600 text-white',
        titleColor: 'text-sky-950',
        term1: [
          'My home, family duties, school rules & good manners',
          'Seasons, weather changes & appropriate clothing',
          'Healthy vs. junk food & personal hygiene',
        ],
        term2: [
          'Animals & their habitats, life cycle of a plant',
          'Land, water & air transport + safety rules',
          'Planets / Sun, Moon & Earth simple introduction',
        ],
        final: [
          'Pakistan: Provinces, national heroes, flag & anthem',
          'Saving water, keeping surroundings clean & helping others',
          'Oral Q&A quiz & confident classroom presentation',
        ],
      },
      {
        subject: 'Islamiat & Nazra Quran',
        icon: 'islamiat',
        cardClass: 'bg-teal-50/70 border-teal-200',
        iconBg: 'bg-teal-600 text-white',
        titleColor: 'text-teal-950',
        term1: [
          'First & Second Kalma revision + Third Kalma intro',
          'Surah Fatiha, Surah Ikhlas & Qaida recognition',
          'Manners of speaking truth, sharing & caring',
        ],
        term2: [
          'Third Kalma (Tamjeed) oral mastery',
          'Surah Falaq & Surah Naas (introduction & practice)',
          'Names of 5 prayers, basic Wudu steps & Ramadan facts',
        ],
        final: [
          'Confident recitation of 3 Kalmas & 4 short Surahs',
          'Duas for travelling, sneezing, milk & entering masjid',
          'Short Seerah lessons: kindness, honesty & respect for elders',
        ],
      },
      {
        subject: 'Montessori Culture & Life Skills',
        icon: 'montessori',
        cardClass: 'bg-indigo-50/70 border-indigo-200',
        iconBg: 'bg-indigo-600 text-white',
        titleColor: 'text-indigo-950',
        term1: [
          'Movable Alphabet independent word building',
          'Globe intro (land & water) and map puzzle play',
          'Time management, packing bag & neat desk habits',
        ],
        term2: [
          'Decimal bead system intro (units, tens, hundreds)',
          'Botany puzzles: leaf, flower, tree parts',
          'Conflict resolution, taking turns & teamwork',
        ],
        final: [
          'Independent project journal & presentation to peers',
          'Kitchen & safety basics (with teacher guidance)',
          'Full readiness for Grade 1 structured academics',
        ],
      },
      {
        subject: 'Art, Craft & Speaking',
        icon: 'art',
        cardClass: 'bg-rose-50/70 border-rose-200',
        iconBg: 'bg-rose-600 text-white',
        titleColor: 'text-rose-950',
        term1: [
          'Step-by-step guided drawing & shading basics',
          '3D clay models & paper folding animals',
          'Poster making for cleanliness & national days',
        ],
        term2: [
          'Recycled craft projects for school exhibition',
          'Greeting cards, bookmark making & neat lettering',
          'Dramatic storytelling & puppet roleplay',
        ],
        final: [
          'Complete creative sketchbook & exhibition display',
          'Stage speech / poem recitation confidence',
          'Collaborative group mural & celebration craft',
        ],
      },
    ],
  },
  {
    key: 'nursery',
    label: 'Nursery / Pre-School',
    ageGroup: 'Age 4 – 5.5 Years',
    timing: '08:00 AM – 12:00 PM',
    focus: 'Balanced academic readiness in English, Urdu, Math, GK, Islamic manners, and neat handwriting for confident entry into Prep / Grade 1.',
    subjects: [
      {
        subject: 'English (Literacy & Neat Writing)',
        icon: 'english',
        cardClass: 'bg-blue-50/70 border-blue-200',
        iconBg: 'bg-blue-600 text-white',
        titleColor: 'text-blue-950',
        term1: [
          'Capital & small letters A–M / a–m with phonic sounds',
          'Picture matching, circle the correct sound & tracing',
          'Rhymes & simple classroom conversation sentences',
        ],
        term2: [
          'Capital & small letters N–Z / n–z & revision A–Z',
          'Two-letter sight words (am, an, at, in, on, go, to, is)',
          'Missing letters, write first letter of picture',
        ],
        final: [
          'Independent writing of A–Z & a–z on 4-line notebook',
          'Three-letter rhyming words & basic dictation',
          'Simple oral reading & introduction of Myself (3–4 lines)',
        ],
      },
      {
        subject: 'Urdu (حروفِ تہجی، الفاظ و خوشخطی)',
        icon: 'urdu',
        isUrdu: true,
        cardClass: 'bg-emerald-50/70 border-emerald-200',
        iconBg: 'bg-emerald-600 text-white',
        titleColor: 'text-emerald-950',
        term1: [
          'ا تا د پہچان، پڑھائی اور چار سطری/سادہ کاپی پر لکھائی',
          'تصویر دیکھ کر درست حرف کے گرد دائرہ لگانا',
          'نظمیں اور سادہ حمد و نعت زبانی',
        ],
        term2: [
          'ذ تا ق مکمل پہچان، لکھائی اور خالی جگہ',
          'بنیادی آدھی اشکال اور ا کے ساتھ جوڑ کی مشق',
          'مختصر الفاظ پڑھنا اور زبانی سوالات کے جواب',
        ],
        final: [
          'ک تا ے اور مکمل ا تا ے خوشخط لکھائی اور دہرائی',
          'دو حرفی اور سادہ سہ حرفی الفاظ کی پڑھائی و املاء',
          'ادب، صاف گوئی اور روزمرہ اردو بول چال',
        ],
      },
      {
        subject: 'Mathematics (Counting & Early Sums)',
        icon: 'math',
        cardClass: 'bg-amber-50/80 border-amber-200',
        iconBg: 'bg-amber-500 text-slate-950',
        titleColor: 'text-amber-950',
        term1: [
          'Oral & written counting 1–20 with neat box writing',
          'Count & write objects (1–10)',
          'Basic shapes & color identification',
        ],
        term2: [
          'Oral & written counting 1–40, missing numbers',
          'Number names 1–10 (One–Ten) & before/after (1–20)',
          'Comparison: Big/Small, More/Less, Heavy/Light',
        ],
        final: [
          'Counting 1–50 written & 1–100 oral',
          'Simple picture addition & subtraction (up to 10)',
          'Backward counting 10–1 & basic Table of 2 (oral)',
        ],
      },
      {
        subject: 'General Knowledge',
        icon: 'gk',
        cardClass: 'bg-sky-50/80 border-sky-200',
        iconBg: 'bg-sky-600 text-white',
        titleColor: 'text-sky-950',
        term1: [
          'Myself, body parts, fruits, vegetables & colors',
          'Family members & home safety basics',
        ],
        term2: [
          'Animals (pet, wild, birds), days of the week',
          'Good habits, cleanliness & healthy eating',
        ],
        final: [
          'Seasons, transport, community helpers & Pakistan basics',
          'Months of the year & simple oral quiz questions',
        ],
      },
      {
        subject: 'Islamiat & Nazra Quran',
        icon: 'islamiat',
        cardClass: 'bg-teal-50/70 border-teal-200',
        iconBg: 'bg-teal-600 text-white',
        titleColor: 'text-teal-950',
        term1: [
          'First Kalma, Bismillah, greeting manners & Dua for knowledge',
          'Respecting parents & sharing with classmates',
        ],
        term2: [
          'Second Kalma (intro), Dua before & after eating',
          'Surah Ikhlas oral recitation practice',
        ],
        final: [
          'First & Second Kalma, Surah Fatiha & Surah Ikhlas',
          'Basic Islamic Q&A & cleanliness habits',
        ],
      },
      {
        subject: 'Activity, Art & Motor Skills',
        icon: 'art',
        cardClass: 'bg-rose-50/70 border-rose-200',
        iconBg: 'bg-rose-600 text-white',
        titleColor: 'text-rose-950',
        term1: [
          'Crayon coloring, dot-to-dot pictures & clay shapes',
          'Sorting beads, blocks & simple puzzles',
        ],
        term2: [
          'Paper folding, pasting craft & finger painting',
          'Guided drawing (sun, ball, tree, fish, cup)',
        ],
        final: [
          'Art exhibition craft, group rhymes & confident speaking',
          'Neat notebook presentation & pencil control mastery',
        ],
      },
    ],
  },
];

export const PreClassesSyllabusSection: React.FC = () => {
  const [activeClass, setActiveClass] = useState<PreClassKey>('playgroup');
  const [activeTerm, setActiveTerm] = useState<TermKey>('all');
  const [copied, setCopied] = useState(false);

  const selectedSyllabus = useMemo(
    () => PRE_CLASSES_SYLLABUS.find((c) => c.key === activeClass) || PRE_CLASSES_SYLLABUS[0],
    [activeClass]
  );

  const shareText = useMemo(() => {
    const lines: string[] = [
      `${SCHOOL_OFFICIAL_PROFILE.schoolName} (${SCHOOL_OFFICIAL_PROFILE.location})`,
      `PRE-CLASSES SYLLABUS — ${selectedSyllabus.label.toUpperCase()} (${selectedSyllabus.ageGroup})`,
      `Timings: ${selectedSyllabus.timing}`,
      '',
    ];
    selectedSyllabus.subjects.forEach((subj) => {
      lines.push(`*${subj.subject}*`);
      if (activeTerm === 'all' || activeTerm === 'term1') {
        lines.push(`First Term: ${subj.term1.join('; ')}`);
      }
      if (activeTerm === 'all' || activeTerm === 'term2') {
        lines.push(`Mid Term: ${subj.term2.join('; ')}`);
      }
      if (activeTerm === 'all' || activeTerm === 'final') {
        lines.push(`Final Term: ${subj.final.join('; ')}`);
      }
      lines.push('');
    });
    lines.push(`Contact: ${SCHOOL_OFFICIAL_PROFILE.phoneDisplay} / ${SCHOOL_OFFICIAL_PROFILE.phoneAlt}`);
    return lines.join('\n');
  }, [selectedSyllabus, activeTerm]);

  const handleCopy = async () => {
    const ok = await safeCopyToClipboard(shareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="school-pre-classes-syllabus"
      className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-xs"
    >
      {/* Header Banner */}
      <div className="bg-blue-900 bg-gradient-to-r from-blue-900 via-teal-800 to-emerald-800 text-white px-6 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-amber-300 tracking-wide">
            Curriculum Guide · {SCHOOL_OFFICIAL_PROFILE.schoolName}
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-white">
            Syllabus for Pre-Classes
          </h3>
          <p className="text-xs sm:text-sm text-sky-100 max-w-2xl">
            Complete term-wise curriculum covering English, Urdu, Mathematics, General Knowledge, Islamiat &amp; Nazra, Montessori Practical Life, and Art &amp; Craft.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-amber-300" />
                <span>Syllabus Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Syllabus</span>
              </>
            )}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        {/* Class Switcher + Term Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-1.5 p-1 bg-sky-50 border border-sky-200 rounded-2xl overflow-x-auto scrollbar-none">
            {PRE_CLASSES_SYLLABUS.map((cls) => {
              const active = cls.key === activeClass;
              return (
                <button
                  key={cls.key}
                  type="button"
                  onClick={() => setActiveClass(cls.key)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white shadow-2xs'
                      : 'text-blue-950 hover:bg-white'
                  }`}
                >
                  {cls.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl overflow-x-auto scrollbar-none shrink-0">
            {TERM_OPTIONS.map((t) => {
              const active = t.key === activeTerm;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTerm(t.key)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Class Summary */}
        <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h4 className="text-lg font-extrabold font-serif text-blue-950">
              {selectedSyllabus.label} Syllabus
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl">
              {selectedSyllabus.focus}
            </p>
          </div>
          <div className="text-xs text-slate-700 space-y-0.5 sm:text-right shrink-0">
            <div className="font-bold text-blue-900">{selectedSyllabus.ageGroup}</div>
            <div className="tabular-nums text-slate-600">{selectedSyllabus.timing}</div>
            <div className="tabular-nums text-[11px] font-medium text-teal-700">
              Friday: 08:00 AM – 12:00 PM
            </div>
          </div>
        </div>

        {/* Visual Phonics Flashcards (a, b, c) */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h4 className="text-base font-extrabold font-serif text-blue-950">
              Visual Phonics Flashcards (a, b, c)
            </h4>
            <span className="text-xs font-semibold text-teal-700">
              Playgroup · Montessori · Nursery
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SCHOOL_OFFICIAL_PROFILE.phonicsPosters.map((card) => (
              <figure
                key={card.letter}
                className="bg-white border border-sky-200 rounded-2xl overflow-hidden flex flex-col shadow-2xs"
              >
                <div className="bg-slate-50 p-2 flex items-center justify-center border-b border-sky-100">
                  <img
                    src={card.src}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-xl block"
                  />
                </div>
                <figcaption className="p-3.5 text-center space-y-0.5">
                  <div className="text-sm font-extrabold text-blue-950">{card.letter}</div>
                  <div className="text-xs text-slate-600">{card.words}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Subject-wise Syllabus Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedSyllabus.subjects.map((subj) => {
            const Icon = SUBJECT_ICONS[subj.icon];
            const termBlocks: Array<{ title: string; items: string[] }> = [];
            if (activeTerm === 'all' || activeTerm === 'term1') {
              termBlocks.push({ title: 'First Term', items: subj.term1 });
            }
            if (activeTerm === 'all' || activeTerm === 'term2') {
              termBlocks.push({ title: 'Mid Term', items: subj.term2 });
            }
            if (activeTerm === 'all' || activeTerm === 'final') {
              termBlocks.push({ title: 'Final Term', items: subj.final });
            }

            return (
              <article
                key={subj.subject}
                className={`${subj.cardClass} border rounded-2xl p-5 space-y-3.5`}
              >
                <div className="flex items-center gap-3 pb-2.5 border-b border-slate-900/10">
                  <div className={`w-9 h-9 rounded-xl ${subj.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h5
                    className={`text-sm sm:text-base font-extrabold ${subj.titleColor} ${
                      subj.isUrdu ? 'font-urdu' : ''
                    }`}
                  >
                    {subj.subject}
                  </h5>
                </div>

                <div className="space-y-3">
                  {termBlocks.map((block) => (
                    <div key={block.title} className="space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-900">
                        {block.title}
                      </div>
                      <ul
                        className={`space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed list-disc list-inside ${
                          subj.isUrdu ? 'font-urdu text-right' : ''
                        }`}
                        dir={subj.isUrdu ? 'rtl' : 'ltr'}
                      >
                        {block.items.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Helpful Note */}
        <p className="text-xs text-slate-600 pt-1">
          Note: Teachers adjust weekly pace gently to match each child’s comfort and learning readiness. Exact textbook lists and term assessment dates are shared at the start of the session via the school diary and WhatsApp.
        </p>
      </div>
    </section>
  );
};
