export interface StudentSeedRow {
  id: string;
  srNo: number;
  studentName: string;
  trackingId: string;
  username: string;
  password: string;
  programClass: string;
  challanNo: string;
  courseCode: string;
  semesterTerm: '' | 'Spring' | 'Autumn';
  semesterNumber: '' | '1st' | '2nd' | '3rd' | '4th' | 'Additional';
  feeAmount: number;
  feePaid: number;
  admissionStatus: '' | 'Pending' | 'Applied' | 'Verified' | 'Confirmed' | 'Objection' | 'Cancelled';
  resultStatus: '' | 'Pass' | 'Fail' | 'Reappear';
  remarks: string;
}

const RAW_ROWS: Array<[number, string, string, string]> = [
  [1, 'Aakash Raza', '0000011414', 'YWUZGQ'],
  [2, 'Laila Shehzad', '0000071344', 'FPMUNW'],
  [3, 'Shah Jahan', '0000110646', 'YVTDKN'],
  [4, 'Shah Zaman', '0000118890', 'NPZVMM'],
  [5, 'Asad Ali', '0000113942', 'JQCCQW'],
  [6, 'Misbah Emam', '0000112873', 'AITCWY'],
  [7, 'Asif Raza', '0000181145', 'PNUOUP'],
  [8, 'M. Younas', '0000187077', 'PQKAIP'],
  [9, 'Hafiz M. Aftab', '20PBK02069', 'AB2069'],
  [10, 'Saima Raheem', '18PBK04074', 'EM4074'],
  [11, 'Nasir Abbas', '0000385123', 'YPDLHV'],
  [12, 'Sikandar Khan', '0000321177', 'RPUVSF'],
  [13, 'M. Rehman Aziz', '0000520714', 'CIBBHO'],
  [14, 'Sughara Bibi', '0000520804', 'NKXEME'],
  [15, 'M.Kashif Raza', '0000515899', 'ZBPAAD'],
  [16, 'Tasawar Abbas', '0000471562', 'EUZOMC'],
  [17, 'Asia Parveen', '0000479923', 'AFJKOQ'],
  [18, 'M. Zeeshan Nasir', '0000515853', 'CDCNEO'],
  [19, 'Sakina Bibi', '0000483135', 'AYJZIB'],
  [20, 'M. Aamir Adnan', '0000558184', 'LUXVCO'],
  [21, 'Iram Bibi', '0000574955', 'UTWBJR'],
  [22, 'Afsana Bibi', '0000576088', 'OZHDDM'],
  [23, 'Ghazanffar Abbas', '0000643915', 'IRCYSL'],
  [24, 'Faryal Arshad', '0000712238', 'CGLQIR'],
  [25, 'M. Altaf', '0000067418', 'ISMZLZ'],
  [26, 'Naheed', '0000712263', 'naheed599'],
  [27, 'Arif Abbas', '0000710827', 'PGETEG'],
  [28, 'Kiran Ishaq', '0000710834', 'VHKGCL'],
  [29, 'Imtiaz Hussain', '', ''],
  [30, 'Saweera Bibi', '0000598452', '123456'],
  [31, 'Aleeza BiBi', '0000596726', '123456'],
  [32, 'Asia Shaheen', '0000077148', 'saman599'],
  [33, 'Nazeer Hussain', '20PBK02552', 'nazeer599'],
  [34, 'Safeer Abbas', '0000686930', 'EIFREQ'],
  [35, 'Aliza Abbas Sial', '0000638882', 'aliza599'],
  [36, 'Muhammad Farooq', '0000242209', '242209'],
  [37, 'Safia Ramzan', '0000767073', 'PZTIYZ'],
  [38, 'Nazish Saeed', '0000734579', 'NFTARY'],
  [39, 'Muhammad Naqi Reza', '0000778964', 'KNPIXT'],
  [40, 'Muhammad Shakeel', '0000721214', 'OTFSUI'],
  [41, 'Tabeer Hussain Jaffar', '0000838636', 'GVRHNF'],
  [42, 'Anam Kamal', '0000908015', 'JLUUJZ'],
  [43, 'Aneeq Mushtaq', '0000904374', 'XCTOLH'],
  [44, 'Rafia Bibi', '0000527962', 'KICGPU'],
  [45, 'Aiman Bibi', '0000904245', 'OGMTLY'],
  [46, 'Liaqat Ali', '0000904833', 'JPWONI'],
  [47, 'Nabeela Bibi', '0000904745', 'JKCBJO'],
  [48, 'Rizwana Bibi', '0000904113', 'TQCZKX'],
  [49, 'Rabia Bashir', '0000907957', 'BBQGCN'],
  [50, 'Zawar Hussain', '0000929741', 'PCWVZB'],
  [51, 'Nuzhat Batool', '0000942573', 'JROYVD'],
  [52, 'Shehnaz Akhtar', '', ''],
  [53, 'Shehla Mukhtiar', '', ''],
  [54, 'Mahrukh Rani', '20PRI12851', 'mahrukh12'],
  [55, 'Shakeela Sharif', '0000273654', '273654'],
  [56, 'Masooma Batool', '0000871901', 'YGHBES'],
  [57, 'Naheed Haidar', '0000585348', 'naheed599'],
  [58, 'Muhammad Zeeshan Arshad', '0001172530', 'QZRFCI'],
  [59, 'Muhammad Rizwam', '0000958465', 'GLZHQJ'],
];

export const STUDENT_RECORDS_SEED: StudentSeedRow[] = RAW_ROWS.map(
  ([srNo, studentName, username, password]) => ({
    id: `student_${String(srNo).padStart(3, '0')}`,
    srNo,
    studentName,
    trackingId: '',
    username,
    password,
    programClass: '',
    challanNo: '',
    courseCode: '',
    semesterTerm: '',
    semesterNumber: '',
    feeAmount: 0,
    feePaid: 0,
    admissionStatus: '',
    resultStatus: '',
    remarks: '',
  })
);
