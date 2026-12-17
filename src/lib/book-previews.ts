export interface BookPreviewData {
  chaptersBn: string[];
  chaptersEn: string[];
  excerptBn: string;
  excerptEn: string;
  readingTimeMin: number;
  languageLabelBn: string;
  languageLabelEn: string;
}

export const BOOK_PREVIEWS: Record<string, BookPreviewData> = {
  gitanjali: {
    chaptersBn: [
      'প্রথম পাঠ — নিবেদন',
      'চিত্ত যেথা ভয়শূন্য',
      'আজি ঝড়ের রাতে',
      'জীবন-দেবতা',
      'শান্তি ও সমর্পণ',
    ],
    chaptersEn: [
      'Part I — Song of Offering',
      'Where the Mind Is Without Fear',
      'On This Stormy Night',
      'Jiban-Debata (Lord of My Life)',
      'Peace & Surrender',
    ],
    excerptBn:
      '“চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির, জ্ঞান যেথা মুক্ত, যেথা গৃহের প্রাচীর আপন প্রাঙ্গণতলে দিবসশর্বরী বসুধারে রাখে নাই খণ্ড ক্ষুদ্র করি...”',
    excerptEn:
      '"Where the mind is without fear and the head is held high; where knowledge is free; where the world has not been broken up into fragments by narrow domestic walls..."',
    readingTimeMin: 18,
    languageLabelBn: 'বাংলা (মূল) ও ইংরেজি অনুবাদ',
    languageLabelEn: 'Bengali (Original) & English Notes',
  },
  'pather-panchali': {
    chaptersBn: [
      'প্রথম অধ্যায় — নিশ্চিন্দিপুর',
      'অপুর বিস্ময়',
      'রেলগাড়ির দেখা',
      'বর্ষার দিন ও পথের ডাক',
    ],
    chaptersEn: [
      'Chapter I — Nishchindipur Village',
      "Apu's Childhood Wonder",
      'First Glimpse of the Train',
      'Monsoon Days & Call of the Road',
    ],
    excerptBn:
      '“নিশ্চিন্দিপুর গ্রামের একেবারে উত্তর প্রান্তে হরিহর রায়ের পৈতৃক ভিটা। চারিদিকে বাঁশবাগান, আম-কাঁঠালের ছায়া আর প্রাচীন ইছামতীর মৃদু হাওয়া। এই নিরিবিলি পরিবেশে ছোট্ট দুর্গা আর অপুর শৈশব কাটতে থাকে।”',
    excerptEn:
      '"At the northern edge of Nishchindipur stood Harihar Ray’s ancestral cottage, shaded by bamboo groves and mango trees where Durga and young Apu grew up."',
    readingTimeMin: 24,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  agnibeena: {
    chaptersBn: ['প্রলয়োল্লাস', 'বিদ্রোহী', 'মানুষ ও সাম্য', 'আগমনী'],
    chaptersEn: ['Proloyollas (Ecstasy of Destruction)', 'Bidrohi (The Rebel)', 'Humanity & Equality', 'Agamoni'],
    excerptBn:
      '“বল বীর— বল উন্নত মম শির! শির নেহারি আমারি নত-শির ওই শিখর হিমাদ্রির! আমি চিরদুর্দম, দুর্বিনীত, নৃশংস...”',
    excerptEn:
      '"Proclaim, O hero—proclaim: Ever high is my head! Looking at my unbowed brow, even the Himalayan peaks bow down."',
    readingTimeMin: 15,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  kapalkundala: {
    chaptersBn: ['প্রথম খণ্ড — সাগরসঙ্গম', 'অমর সংলাপ', 'প্রকৃতি ও সংসার', 'উপসংহারের প্রতিধ্বনি'],
    chaptersEn: ['Part I — Sea Confluence', 'The Immortal Dialogue', 'Nature & Domesticity', 'Echoes of Destiny'],
    excerptBn:
      '“কপালকুণ্ডলা নীরবে তাঁহার মুখপানে চাহিয়া কহিলেন— ‘পথিক, তুমি কি পথ হারাইয়াছ?’ এই একটি বাক্যে বাংলা রোমান্টিক সাহিত্যে চিরন্তন সুর ধ্বনিত হইল।”',
    excerptEn:
      '"Gazing calmly at the stranger, Kapalkundala spoke the immortal words: \'Traveler, have you lost your way?\'"',
    readingTimeMin: 20,
    languageLabelBn: 'সাধু বাংলা গদ্য',
    languageLabelEn: 'Classical Bengali Prose',
  },
  'bishad-sindhu': {
    chaptersBn: ['মহররম পর্ব — সূচনা', 'ন্যায় ও সত্যের অটলতা', 'উদ্ধার ও কারবালার শোক', 'পাঠ-সমাপ্তি'],
    chaptersEn: ['Muharram Episode — Prelude', 'Steadfastness of Truth', 'Sorrow of Karbala', 'Epilogue'],
    excerptBn:
      '“ইমাম হোসাইন (রা.) সত্য ও ন্যায়ের পথ হইতে এক চুলও বিচ্যুত হইতে চাহেন নাই। ফোরাত নদীর তীরে ত্যাগের মহিমা চিরভাস্বর হইয়া রহিল।”',
    excerptEn:
      '"Imam Husayn stood steadfast on the path of truth and conscience beside the Euphrates."',
    readingTimeMin: 25,
    languageLabelBn: 'সাধু বাংলা গদ্য',
    languageLabelEn: 'Classical Bengali Prose',
  },
  devdas: {
    chaptersBn: ['তালসোনাপুর গ্রাম', 'অভিমান ও বিচ্ছেদ', 'কলকাতা ও চন্দ্রমুখী', 'শেষ যাত্রা'],
    chaptersEn: ['Talsonapur Village', 'Pride & Separation', 'Kolkata & Chandramukhi', 'The Final Journey'],
    excerptBn:
      '“গ্রীষ্মের দুপুরবেলা তালসোনাপুর গ্রামের জমিদারবাড়ির পাশে ছোট্ট দেবদাস আর পার্বতীর শৈশব কাটে খুনসুটি আর মায়ায়।”',
    excerptEn:
      '"In the sunlit afternoons of Talsonapur village, young Devdas and Parvati shared an inseparable childhood bond."',
    readingTimeMin: 22,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  'abol-tabol': {
    chaptersBn: ['আবোল তাবোল — ভূমিকা', 'সৎপাত্র', 'গোঁফ চুরি', 'খিচুড়ি'],
    chaptersEn: ['Abol Tabol — Prelude', 'The Eligible Groom', 'Stolen Mustache', 'Khichuri'],
    excerptBn:
      '“আয় রে ভোলা খেয়াল-খোলা স্বপনদোলা নাচিয়ে আয়, আয় রে পাগল আবোল তাবোল মত্ত মাদল বাজিয়ে আয়।”',
    excerptEn:
      '"Come, carefree dreamer, swinging on the cradle of fancy; come play the joyful drum of whimsical rhyme!"',
    readingTimeMin: 12,
    languageLabelBn: 'বাংলা (ছড়া ও পদ্য)',
    languageLabelEn: 'Bengali Verse',
  },
  'galpaguchha-selected': {
    chaptersBn: ['পোস্টমাস্টার', 'কাবুলিওয়ালা', 'ছুটি', 'মানবিক মর্মকথা'],
    chaptersEn: ['The Postmaster', 'Kabuliwala', 'Chhuti (Homecoming)', 'Reflections'],
    excerptBn:
      '“আমার পাঁচ বছর বয়সের ছোট মেয়ে মিনি একদণ্ড কথা না কহিয়া থাকিতে পারে না। সকালে জানালায় দাঁড়াইয়া সে ডাক দিল— ‘কাবুলিওয়ালা, ও কাবুলিওয়ালা!’”',
    excerptEn:
      '"My five-year-old daughter Mini could not keep quiet for a moment, calling out from the window: \'Kabuliwala, O Kabuliwala!\'"',
    readingTimeMin: 20,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  'sultanas-dream': {
    chaptersBn: ['স্বপ্নরাজ্যে প্রবেশ', 'নারীস্থানের বিজ্ঞান', 'শিক্ষা ও আলোর জয়', 'জাগরণের বার্তা'],
    chaptersEn: ['Entering Ladyland', 'Science & Solar Power', 'Triumph of Learning', 'Message of Awakening'],
    excerptBn:
      '“এক সন্ধ্যায় আরামকেদারায় বসিয়া ভাবিতে ভাবিতে সুলতানা এক আলোকিত নগরে প্রবেশ করিলেন—যেখানে রাস্তাঘাট বাগানের মতো পরিচ্ছন্ন ও শান্তিময়।”',
    excerptEn:
      '"One evening while resting in her armchair, Sultana found herself walking through a luminous city resembling a tranquil garden."',
    readingTimeMin: 14,
    languageLabelBn: 'বাংলা ও ইংরেজি',
    languageLabelEn: 'Bengali & English',
  },
  anandamath: {
    chaptersBn: ['পদচিহ্ন গ্রাম ও মন্বন্তর', 'অরণ্যের আনন্দমঠ', 'সাহিত্য ও ইতিহাস', 'পরিশিষ্ট'],
    chaptersEn: ['Padachinha & The Famine', 'Anandamath in the Forest', 'Literature & History', 'Appendix'],
    excerptBn:
      '“গভীর অরণ্যের মাঝে অবস্থিত আনন্দমঠে সন্তানেরা দেশের ও দুর্গত মানুষের সেবায় নিজেদের জীবন উৎসর্গ করিয়াছেন।”',
    excerptEn:
      '"Deep within the forest stood Anandamath, where devoted volunteers pledged themselves to serving the suffering land."',
    readingTimeMin: 20,
    languageLabelBn: 'সাধু বাংলা',
    languageLabelEn: 'Classical Bengali',
  },
  'banalata-sen': {
    chaptersBn: ['বনলতা সেন', 'সব পাখি ঘরে আসে', 'আট বছর আগের একদিন', 'অনুমোদিত পাঠ নোট'],
    chaptersEn: ['Banalata Sen', 'All Birds Come Home', 'A Day Eight Years Ago', 'Archival Read-Only Note'],
    excerptBn:
      '“হাজার বছর ধরে আমি পথ হাঁটিতেছি পৃথিবীর পথে, সিংহল সমুদ্র থেকে নিশীথের অন্ধকারে মালয় সাগরে অনেক ঘুরেছি আমি...”',
    excerptEn:
      '"For a thousand years I have walked the paths of the earth, wandering from the sea of Ceylon to the Malayan waters in the dark of night..."',
    readingTimeMin: 12,
    languageLabelBn: 'আধুনিক বাংলা কবিতা',
    languageLabelEn: 'Modern Bengali Poetry',
  },
  'nil-darpan': {
    chaptersBn: ['প্রথম অঙ্ক — স্বরপুর গ্রাম', 'তোরাপ ও কৃষকদের প্রতিবাদ', 'মঞ্চনাট্যের ইতিহাস', 'সমাপ্তি'],
    chaptersEn: ['Act I — Swarapur Village', 'Torap & Peasant Resistance', 'History on the Stage', 'Finale'],
    excerptBn:
      '“সাহসী তোরাপ অন্যায়ের বিরুদ্ধে রুখে দাঁড়ায়। মঞ্চনাটকের সংলাপে গ্রামবাংলার মানুষের আর্তনাদ ও আত্মমর্যাদা স্পষ্ট হইয়া ওঠে।”',
    excerptEn:
      '"Torap stands up boldly against injustice, giving voice to the dignity and anguish of Bengal’s peasants."',
    readingTimeMin: 18,
    languageLabelBn: 'বাংলা (নাটক)',
    languageLabelEn: 'Bengali Drama',
  },
  'meghnad-badh-kavya': {
    chaptersBn: ['প্রথম সর্গ — অভিষেক', 'অমিত্রাক্ষর ছন্দের বিস্ময়', 'ষষ্ঠ সর্গ — বধ', 'উপসংহার'],
    chaptersEn: ['Canto I — Consecration', 'Wonder of Blank Verse', 'Canto VI — The Fall', 'Conclusion'],
    excerptBn:
      '“সম্মুখ সমরে পড়ি, বীর-চূড়ামণি বীরবাহু, চলি যবে গেলা যমপুরে অকালে...”',
    excerptEn:
      '"Sing, O Muse of sweet speech, whom the Lord of Lanka chose as commander when heroic Birbahu fell untimely in battle."',
    readingTimeMin: 22,
    languageLabelBn: 'অমিত্রাক্ষর ছন্দ (বাংলা)',
    languageLabelEn: 'Bengali Blank Verse',
  },
  'abarodh-basini': {
    chaptersBn: ['ভূমিকা — সামাজিক বাস্তবতা', 'সচেতনতা ও শিক্ষার আহ্বান', 'মুক্তির আলোকরেখা', 'আর্কাইভ নোট'],
    chaptersEn: ['Introduction — Social Reality', 'Call for Education', 'Ray of Emancipation', 'Archive Note'],
    excerptBn:
      '“অবরোধ-বাসিনী গ্রন্থে বেগম রোকেয়া তৎকালীন সমাজে নারীদের ওপর চাপিয়ে দেওয়া অতিরিক্ত পর্দা ও অবরোধ প্রথার ৪৭টি বাস্তব ঘটনা লিপিবদ্ধ করেছেন।”',
    excerptEn:
      '"In Abarodh Basini, Begum Rokeya recorded 47 factual accounts illustrating the hardships of rigid seclusion."',
    readingTimeMin: 16,
    languageLabelBn: 'বাংলা গদ্য',
    languageLabelEn: 'Bengali Prose',
  },
  'kamalakanter-daptar': {
    chaptersBn: ['একা — কে গায় ওই?', 'বিড়াল', 'আমার দুর্গোৎসব', 'পাঠ সমাপ্তি'],
    chaptersEn: ['Alone — Who Sings?', 'The Cat (Biral)', 'My Autumn Festival', 'Closing Note'],
    excerptBn:
      '“ক্ষুধার্ত বিড়ালের সাথে কমলাকান্তের কাল্পনিক সংলাপে ধনী-দরিদ্রের বৈষম্য ও সামাজিক ন্যায়বিচারের তীক্ষ্ণ প্রশ্ন ফুটিয়া উঠিয়াছে।”',
    excerptEn:
      '"In his famous dialogue with a hungry cat, Kamalakanta raises razor-sharp questions about inequality and justice."',
    readingTimeMin: 16,
    languageLabelBn: 'বাংলা প্রবন্ধ',
    languageLabelEn: 'Bengali Essays',
  },
  'bangla-sahityer-itihas-o-path': {
    chaptersBn: [
      'অধ্যায় ১: প্রাচীন যুগ ও চর্যাপদ',
      'অধ্যায় ২: মধ্যযুগ — মঙ্গলকাব্য ও বৈষ্ণব পদাবলী',
      'অধ্যায় ৩: আধুনিক যুগ ও গদ্যের উন্মেষ',
      'অধ্যায় ৪: রবীন্দ্র, নজরুল ও সমকালীন ধারা',
      'অধ্যায় ৫: ডিজিটাল সংরক্ষণ ও পাঠাভ্যাস',
    ],
    chaptersEn: [
      'Chapter 1: Ancient Era & Charyapada',
      'Chapter 2: Medieval Mangalkavya & Padavali',
      'Chapter 3: Modern Era & Rise of Prose',
      'Chapter 4: Tagore, Nazrul & Modernism',
      'Chapter 5: Digital Preservation & Reading',
    ],
    excerptBn:
      '“বাংলা সাহিত্যের প্রাচীনতম নিদর্শন চর্যাপদ—আনুমানিক নবম থেকে দ্বাদশ শতাব্দীতে রচিত বৌদ্ধ সিদ্ধাচার্যদের সাধনসংগীত।”',
    excerptEn:
      '"The Charyapada (c. 9th–12th century) represents the oldest surviving literary specimen of Bengali, discovered by Haraprasad Shastri in Nepal in 1907."',
    readingTimeMin: 20,
    languageLabelBn: 'বাংলা ও ইংরেজি',
    languageLabelEn: 'Bengali & English',
  },
  'shesher-kobita': {
    chaptersBn: ['অমিত রায়ের পরিচয়', 'শিলং পাহাড়ে দেখা', 'বন্যা ও কেতকী', 'শেষের কবিতা'],
    chaptersEn: ['Introducing Amit Ray', 'Encounter in Shillong', 'Labanya & Ketaki', 'The Farewell Poem'],
    excerptBn:
      '“কালের যাত্রার ধ্বনি শুনিতে কি পাও? তারি রথ নিত্যই উধাও— জাগাইছে অন্তরীক্ষে হৃদয়স্পন্দন...”',
    excerptEn:
      '"Do you hear the footsteps of passing time? Its chariot races eternally across the skies of memory..."',
    readingTimeMin: 20,
    languageLabelBn: 'বাংলা (গদ্য ও কবিতা)',
    languageLabelEn: 'Bengali (Prose & Verse)',
  },
  srikanta: {
    chaptersBn: ['প্রথম পর্ব — ইন্দ্রনাথের সাথে', 'রাজলক্ষ্মী ও পিয়ারী বাইজি', 'বার্মার পথে', 'জীবনের দর্শন'],
    chaptersEn: ['Part I — With Indranath', 'Rajlakshmi & Piyari', 'Voyage to Burma', 'Reflections on Life'],
    excerptBn:
      '“আমার ভবঘুরে জীবনের সেই প্রথম পর্বে ইন্দ্রনাথের মতো সাহসী ও উদার বন্ধু আর দ্বিতীয়টি পাই নাই।”',
    excerptEn:
      '"In that opening chapter of my wandering life, I never met another friend as fearless and generous as Indranath."',
    readingTimeMin: 25,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  'padma-nadir-majhi': {
    chaptersBn: ['কেতুপুর ও বর্ষার পদ্মা', 'কুবের ও কপিলা', 'হোসেন মিয়ার ময়নাদ্বীপ', 'ঝড়ের রাত ও যাত্রা'],
    chaptersEn: ['Ketupur & The Monsoon Padma', 'Kuber & Kapila', "Hossain Mia's Moynadwip", 'Stormy Night & Departure'],
    excerptBn:
      '“পদ্মার বুকে ইলিশ ধরার মরশুম শুরু হইয়াছে। কেতুপুরের জেলেপল্লীতে সারারাত কুপি জ্বলে, জালের শব্দ শোনা যায়।”',
    excerptEn:
      '"The hilsa season had begun upon the Padma; across the fishermen’s quarters of Ketupur, oil lamps flickered through the night."',
    readingTimeMin: 22,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  'nakshi-kanthar-math': {
    chaptersBn: ['রুপাই ও সাজুর গ্রাম', 'বাঁশের বাঁশি ও মিলন', 'কলহ ও বিচ্ছেদ', 'নকশী কাঁথায় আঁকা শোক'],
    chaptersEn: ['Village of Rupai & Saju', 'The Bamboo Flute', 'Strife & Separation', 'Grief Stitched in the Quilt'],
    excerptBn:
      '“এই গাঁয়ের এক চাষার ছেলে লম্বা মাথার চুল, কালো মুখেই কালো ভ্রমর, কিসের রঙিন ফুল!”',
    excerptEn:
      '"In this village lived a farmer’s son with dark hair and eyes bright as wild blossoms across the green fields."',
    readingTimeMin: 18,
    languageLabelBn: 'বাংলা (কাহিনীকাব্য)',
    languageLabelEn: 'Bengali Narrative Verse',
  },
  'chander-pahar': {
    chaptersBn: ['অজানা আফ্রিকার ডাক', 'আলভারেজের সাথে যাত্রা', 'বুনিপের গহ্বর', 'রিখটার্সভেল্ডের হীরা'],
    chaptersEn: ['Call of Africa', 'Journey with Alvarez', 'Cave of the Bunyip', 'Diamonds of Richtersveld'],
    excerptBn:
      '“আফ্রিকার বিস্তীর্ণ সাভানা আর নক্ষত্রখচিত আকাশের নিচে শঙ্কর বুঝিল—সাহসই মানুষের সবচেয়ে বড় সম্বল।”',
    excerptEn:
      '"Beneath Africa’s vast savanna and star-strewn sky, Shankar realized that courage is a traveler’s truest compass."',
    readingTimeMin: 22,
    languageLabelBn: 'বাংলা (অ্যাডভেঞ্চার)',
    languageLabelEn: 'Bengali Adventure',
  },
  hajabarala: {
    chaptersBn: ['রুমাল থেকে বিড়াল', 'শ্রীকাক্কেশ্বর কুচকুচে', 'হিজিবিজবিজের গল্প', 'আদালতের বিচার'],
    chaptersEn: ['Handkerchief to Cat', 'Kakkeshwar the Crow', "Hijibijbij's Tales", 'The Whimsical Trial'],
    excerptBn:
      '“শ্রীকাক্কেশ্বর কুচকুচে, ৪১ নং গেছোবাজার, কাগেয়াপটি—হিসেবে কোনো ভুল নাই, সাত দুগুনে চোদ্দো!”',
    excerptEn:
      '"Sri Kakkeshwar Kuchkuche, 41 Gechhobazar—zero mistakes in arithmetic, twice seven is strictly fourteen!"',
    readingTimeMin: 14,
    languageLabelBn: 'বাংলা',
    languageLabelEn: 'Bengali',
  },
  barnaparichay: {
    chaptersBn: ['স্বরবর্ণ পরিচিতি', 'ব্যঞ্জনবর্ণ পরিচিতি', 'সংযুক্ত বর্ণ ও বানান', 'নীতিপাঠ ও সুবচন'],
    chaptersEn: ['Vowels (Swarabarna)', 'Consonants (Byanjanbarna)', 'Compound Letters', 'Moral Reading Lessons'],
    excerptBn:
      '“গোপাল বড় সুবোধ বালক। সে প্রতিদিন ভোরে ঘুম হইতে উঠিয়া হাত-মুখ ধুইয়া পাঠশালায় যায়।”',
    excerptEn:
      '"Gopal is a gentle, diligent boy; every morning he wakes early, washes, and sets off gladly to school."',
    readingTimeMin: 15,
    languageLabelBn: 'ধ্রুপদী বাংলা পাঠ্য',
    languageLabelEn: 'Classical Bengali Primer',
  },
  raktakarabi: {
    chaptersBn: ['যক্ষপুরীর জাল', 'নন্দিনী ও বিশুপাগল', 'রঞ্জনের অপেক্ষা', 'জাল ছিন্ন ও মুক্তি'],
    chaptersEn: ['The Network of Yakshapuri', 'Nandini & Bishu', 'Waiting for Ranjan', 'Breaking the Lattice'],
    excerptBn:
      '“ওরে তোরা আমার হাতের রক্তকরবী দেখ—এই ফুল তো মাটির বুক থেকে প্রাণ নিয়ে ফুটেছে, সোনার খনি থেকে নয়!”',
    excerptEn:
      '"Behold these red oleanders in my hand—they bloom from the living heart of the earth, not from your mines of dead gold!"',
    readingTimeMin: 18,
    languageLabelBn: 'বাংলা (প্রতীকী নাটক)',
    languageLabelEn: 'Bengali Symbolic Drama',
  },
};

export function getBookPreview(slug: string): BookPreviewData {
  return (
    BOOK_PREVIEWS[slug] || {
      chaptersBn: ['অধ্যায় ১: সূচনা', 'অধ্যায় ২: মূল পাঠ', 'অধ্যায় ৩: সমাপ্তি'],
      chaptersEn: ['Chapter 1: Introduction', 'Chapter 2: Main Text', 'Chapter 3: Conclusion'],
      excerptBn: 'অক্ষরায়ন ডিজিটাল পাঠাগারে সম্পূর্ণ বইটি অনলাইনে পড়ার জন্য উপলব্ধ।',
      excerptEn: 'The complete edition is available to read comfortably online in Okkhorayon.',
      readingTimeMin: 15,
      languageLabelBn: 'বাংলা',
      languageLabelEn: 'Bengali',
    }
  );
}
