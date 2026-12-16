// Satu rekaman per bacaan. Halaman tematik hanya menyimpan ID.
window.DOA_TAMBAHAN = (() => {
  const items = [];
  const umum = 'Doa umum';
  const adaptasi = 'Adaptasi untuk putri';
  const hadis = 'Hadis sahih';
  function add(id,category,title,kind,reference,url,arabic,latin,meaning,when,note='',keywords=''){
    if(url && !url.startsWith('https://')) url='https://sunnah.com/'+url;
    items.push({id,category,title,kind,reference,url,arabic,latin,meaning,when,note,
      keywords:(id.startsWith('anak-')?'Zelin Zeraline Khanzaira Fayyazka anak perempuan putri ':'')+keywords});
  }
  add('anak-cinta','anak','Agar Allah mencintainya',adaptasi,'Diadaptasi dari Bukhari 3749','bukhari:3749',
    'اللَّهُمَّ إِنِّي أُحِبُّهَا فَأَحِبَّهَا',
    'Allāhumma innī uḥibbuhā fa aḥibbahā.',
    'Ya Allah, aku menyayanginya. Cintailah dia.',
    'Bisa dibaca sambil memeluk putri tercinta.','Nabi ﷺ mendoakan Hasan. Kata ganti di sini disesuaikan untuk anak perempuan. Tidak ada waktu khusus yang ditetapkan.');
  add('anak-ilmu','anak','Memahami agama dan Al-Qur’an',adaptasi,'Diadaptasi dari Ahmad 2879','https://dorar.net/h/h9dh4ATz/osoul',
    'اللَّهُمَّ فَقِّهْهَا فِي الدِّينِ وَعَلِّمْهَا التَّأْوِيلَ',
    'Allāhumma faqqihhā fid-dīni wa ‘allimhāt-ta’wīl.',
    'Ya Allah, berilah ia pemahaman agama dan ajarkan kepadanya tafsir Al-Qur’an.',
    'Saat mendampingi anak belajar.','Doa asal untuk Ibnu Abbas. Bagian pertama juga diriwayatkan dalam Bukhari 143.');
  add('anak-lindung','anak','Perlindungan dari bahaya dan ‘ain',adaptasi,'Berdasarkan Bukhari 3371','bukhari:3371',
    'أُعِيذُكِ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
    'U‘īdzuki bikalimātillāhit-tāmmati min kulli syaiṭānin wa hāmmatin wa min kulli ‘ainin lāmmah.',
    'Aku memohon perlindungan untukmu dengan kalimat Allah yang sempurna dari setiap setan, hewan berbisa, dan pandangan mata yang membahayakan.',
    'Untuk satu anak perempuan.','Bukhari 3371 menggunakan a‘ūdzu. Di sini digunakan u‘īdzuki agar doa ditujukan langsung kepada putri.');
  add('anak-berkah','anak','Keberkahan rezeki dan keturunan',adaptasi,'Diadaptasi dari Bukhari 6334','bukhari:6334',
    'اللَّهُمَّ أَكْثِرْ مَالَهَا وَوَلَدَهَا وَبَارِكْ لَهَا فِيمَا أَعْطَيْتَهَا',
    'Allāhumma akṡir mālahā wa waladahā wa bārik lahā fīmā a‘ṭaitahā.',
    'Ya Allah, perbanyaklah harta dan keturunannya. Berkahilah segala yang Engkau berikan kepadanya.',
    'Memohon keberkahan masa depannya.','Doa asal ditujukan kepada Anas bin Malik.');
  add('anak-hati','anak','Hati yang bersih dan kehormatan yang terjaga',adaptasi,'Diadaptasi dari Ahmad 22265','https://dorar.net/h/ZPUsNI2N',
    'اللَّهُمَّ اغْفِرْ ذَنْبَهَا وَطَهِّرْ قَلْبَهَا وَحَصِّنْ فَرْجَهَا',
    'Allāhummaghfir żanbahā wa ṭahhir qalbahā wa ḥaṣṣin farjahā.',
    'Ya Allah, ampunilah dosanya, sucikan hatinya, dan jagalah kehormatannya.',
    'Doa untuk kesucian diri.','Riwayat asal menceritakan seorang pemuda. Bentuk perempuan ini merupakan penyesuaian.');
  add('anak-sehat','anak','Kesembuhan untuk putriku',adaptasi,'Diadaptasi dari Abu Dawud 3106','abudawud:3106',
    'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكِ',
    'As’alullāhal-‘aẓīma rabbal-‘arsyil-‘aẓīmi an yasyfiyaki.',
    'Aku memohon kepada Allah Yang Mahaagung, Tuhan Arasy yang agung, agar Dia menyembuhkanmu.',
    'Ketika putri sedang sakit.','Akhiran -ki untuk perempuan. Riwayat asal memuat tujuh kali bacaan saat menjenguk orang sakit yang belum tiba ajalnya. Tetap berikan perawatan yang dibutuhkan.');
  add('anak-taat','anak','Anak-anak yang taat dan berbakti',umum,'Munajat orang tua','',
    'اللَّهُمَّ بَارِكْ لِي فِي أَوْلَادِي وَلَا تَضُرَّهُمْ وَوَفِّقْهُمْ لِطَاعَتِكَ وَارْزُقْنِي بِرَّهُمْ',
    'Allāhumma bārik lī fī aulādī wa lā taḍurrahum wa waffiqhum liṭā‘atika warzuqnī birrahum.',
    'Ya Allah, berkahilah anak-anakku, jauhkan mereka dari bahaya, bimbing mereka untuk taat kepada-Mu dan karuniakan kepadaku bakti mereka.',
    'Untuk seluruh anak dalam keluarga.','Lafaz jamak. Tidak disandarkan kepada Nabi ﷺ.');
  add('anak-bayi','anak','Kesehatan dan tumbuh kembang putriku',umum,'Munajat keluarga · penggalan QS Al-Kahfi 18:46','https://quran.com/18/46',
    '﴿الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا﴾\nاللَّهُمَّ احْفَظِ ابْنَتِي وَعَافِهَا وَاجْعَلْهَا تَقِيَّةً ذَكِيَّةً وَاجْعَلْ عَاقِبَتَهَا إِلَى خَيْرٍ يَا كَرِيمُ يَا رَحِيمُ',
    'Al-mālu wal-banūna zīnatul-ḥayātid-dunyā. Allāhummaḥfaẓ ibnatī wa ‘āfihā waj‘alhā taqiyyatan żakiyyatan waj‘al ‘āqibatahā ilā khairin yā Karīmu yā Raḥīm.',
    'Harta dan anak-anak adalah perhiasan kehidupan dunia. Ya Allah, jagalah putriku, berilah ia kesehatan, jadikan ia bertakwa dan cerdas, serta berilah ia kesudahan yang baik, wahai Yang Mahamulia, Yang Maha Penyayang.',
    'Saat memohon kesehatan dan pertumbuhan yang baik.','Hanya bagian dalam tanda ﴿ ﴾ yang merupakan ayat. Selebihnya disusun untuk anak perempuan yang sudah lahir.','bayi sehat');
  add('anak-jauh','anak','Saat Zelin jauh dari pandangan','Doa susunan pribadi','Munajat keluarga untuk Zelin','','','',
    'Ya Allah, jagalah Zelin ketika ia jauh dari pandanganku. Saat ia ragu, beri ia keberanian untuk bertanya. Saat ada yang membujuknya berbuat buruk, teguhkan hatinya untuk menolak. Dekatkan ia dengan teman yang jujur dan orang yang bisa ia percaya. Jadikan rumah kami tempat ia selalu berani bercerita. Kelak, bila ia memilih pendamping, pertemukan ia dengan seseorang yang baik agamanya, lembut tutur katanya, dan menghormatinya.',
    'Ketika melepasnya pergi atau merindukannya.');
  add('anak-orang-tua','anak','Agar kami sabar mendampingi Zelin','Doa susunan pribadi','Munajat keluarga untuk Zelin','','','',
    'Ya Allah, Engkau mengamanahkan Zeraline Khanzaira Fayyazka kepada kami. Lembutkan suara kami ketika ia keliru. Ajari kami mendengarkan sampai ia selesai bercerita, meminta maaf ketika kami salah, dan menepati janji kecil yang ia tunggu. Jadikan kami teladan yang baik baginya dalam salat, kejujuran, dan kasih sayang.',
    'Saat memohon bimbingan sebagai orang tua.');
  add('quran-sulaiman','iman','Doa Nabi Sulaiman untuk bersyukur dan beramal saleh','Al-Qur’an','QS An-Naml 27:19 · penggalan','https://quran.com/27/19',
    'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
    'Rabbi auzi‘nī an asykura ni‘matakallatī an‘amta ‘alayya wa ‘alā wālidayya wa an a‘mala ṣāliḥan tarḍāhu wa adkhilnī biraḥmatika fī ‘ibādikaṣ-ṣāliḥīn.',
    'Tuhanku, bimbinglah aku untuk mensyukuri nikmat yang Engkau berikan kepadaku dan kepada kedua orang tuaku, untuk beramal saleh yang Engkau ridai, dan masukkanlah aku dengan rahmat-Mu ke dalam golongan hamba-hamba-Mu yang saleh.',
    'Saat mengingat nikmat bagi diri dan orang tua.');
  add('nabi-rukun','keluarga','Satukan hati kami',hadis,'Abu Dawud 969 · penggalan, sahih menurut Al-Albani','abudawud:969',
    'اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا وَأَصْلِحْ ذَاتَ بَيْنِنَا وَاهْدِنَا سُبُلَ السَّلَامِ',
    'Allāhumma allif baina qulūbinā wa aṣliḥ żāta baininā wahdinā subulas-salām.',
    'Ya Allah, satukan hati kami, perbaikilah hubungan kami dan bimbinglah kami ke jalan-jalan keselamatan.',
    'Untuk kerukunan keluarga dan sesama.','Bagian awal doa yang lebih panjang. Cakupannya tidak terbatas pada suami istri.','rumah tangga pasangan damai');
  add('nabi-ruqyah-luka','sakit','Ruqyah ketika sakit atau terluka',hadis,'Muslim 2194 · bandingkan Bukhari 5745','muslim:2194',
    'بِاسْمِ اللَّهِ تُرْبَةُ أَرْضِنَا بِرِيقَةِ بَعْضِنَا لِيُشْفَى بِهِ سَقِيمُنَا بِإِذْنِ رَبِّنَا',
    'Bismillāhi, turbatu arḍinā, birīqati ba‘ḍinā, liyusyfā bihi saqīmunā, bi’iżni rabbinā.',
    'Dengan nama Allah, tanah bumi kami bersama sedikit air liur salah seorang dari kami, agar dengannya orang yang sakit di antara kami disembuhkan dengan izin Tuhan kami.',
    'Riwayat Aisyah tentang ruqyah.','Teks mengikuti Muslim. Bukhari memuat variasi yusyfā saqīmunā. Ini keterangan riwayat. Jangan mengoleskan tanah atau air liur ke luka. Jaga luka tetap bersih dan cari pertolongan medis bila diperlukan.');
  add('nabi-cinta-amal','iman','Cinta Allah dan amal yang mendekatkan diri kepada-Nya','Hadis hasan sahih','Tirmidzi 3235 · hasan sahih menurut At-Tirmidzi','tirmidhi:3235',
    'اللَّهُمَّ إِنِّي أَسْأَلُكَ فِعْلَ الْخَيْرَاتِ وَتَرْكَ الْمُنْكَرَاتِ وَحُبَّ الْمَسَاكِينِ وَأَنْ تَغْفِرَ لِي وَتَرْحَمَنِي وَإِذَا أَرَدْتَ فِتْنَةَ قَوْمٍ فَتَوَفَّنِي غَيْرَ مَفْتُونٍ أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ وَحُبَّ عَمَلٍ يُقَرِّبُ إِلَى حُبِّكَ',
    'Allāhumma innī as’aluka fi‘lal-khairāti wa tarkal-munkarāti wa ḥubbal-masākīni wa an taghfira lī wa tarḥamanī. Wa iżā aradta fitnata qaumin fatawaffanī ghaira maftūn. As’aluka ḥubbaka wa ḥubba man yuḥibbuka wa ḥubba ‘amalin yuqarribu ilā ḥubbik.',
    'Ya Allah, aku memohon kepada-Mu agar mampu berbuat baik, meninggalkan kemungkaran dan mencintai orang miskin. Ampuni dan rahmatilah aku. Bila Engkau menghendaki ujian atas suatu kaum, wafatkan aku dalam keadaan tidak tersesat oleh ujian itu. Aku memohon cinta-Mu, cinta orang yang mencintai-Mu, dan cinta kepada amal yang mendekatkan kepada cinta-Mu.',
    'Memohon keteguhan dalam beramal.','Penggalan doa dalam riwayat Muaz bin Jabal tentang mimpi Nabi ﷺ. Darussalam memberi nilai hasan.');
  add('nabi-ampun-rinci','ampun','Memohon ampun atas kesalahan yang tampak dan tersembunyi',hadis,'Muslim 2719a','muslim:2719a',
    'اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي وَإِسْرَافِي فِي أَمْرِي وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي وَخَطَئِي وَعَمْدِي وَكُلُّ ذَلِكَ عِنْدِي، اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    'Allāhummaghfir lī khaṭī’atī wa jahlī wa isrāfī fī amrī wa mā anta a‘lamu bihī minnī. Allāhummaghfir lī jiddī wa hazlī wa khaṭa’ī wa ‘amdī wa kullu żālika ‘indī. Allāhummaghfir lī mā qaddamtu wa mā akhkhartu wa mā asrartu wa mā a‘lantu wa mā anta a‘lamu bihī minnī. Antal-muqaddimu wa antal-mu’akhkhiru wa anta ‘alā kulli syai’in qadīr.',
    'Ya Allah, ampuni kesalahanku, kebodohanku, sikapku yang melampaui batas dan apa yang lebih Engkau ketahui daripada aku. Ampuni kesalahanku saat serius maupun bercanda, yang tidak sengaja maupun disengaja. Semuanya ada padaku. Ampuni apa yang telah lalu dan yang kemudian, yang kusembunyikan dan yang kutampakkan serta apa yang lebih Engkau ketahui daripada aku. Engkaulah Yang Mendahulukan dan Mengakhirkan. Engkau Mahakuasa atas segala sesuatu.',
    'Saat beristigfar.','Teks lengkap mengikuti Muslim. Bukhari 6399 memuat redaksi yang lebih pendek.');
  add('nabi-pujian-ampun','ampun','Tahlil dan pujian saat memohon ampun','Hadis · riwayat Ali','Ṣaḥīḥ al-Jāmi‘ 2621 · Al-Albani','https://dorar.net/h/DzwDHDxc/osoul',
    'لَا إِلَهَ إِلَّا اللَّهُ الْعَلِيُّ الْعَظِيمُ، لَا إِلَهَ إِلَّا اللَّهُ الْحَكِيمُ الْكَرِيمُ، لَا إِلَهَ إِلَّا اللَّهُ، سُبْحَانَ اللَّهِ رَبِّ السَّمَاوَاتِ السَّبْعِ وَرَبِّ الْعَرْشِ الْعَظِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    'Lā ilāha illallāhul-‘aliyyul-‘aẓīm. Lā ilāha illallāhul-ḥakīmul-karīm. Lā ilāha illallāh. Subḥānallāhi rabbis-samāwātis-sab‘i wa rabbil-‘arsyil-‘aẓīm. Al-ḥamdu lillāhi rabbil-‘ālamīn.',
    'Tiada tuhan yang berhak disembah selain Allah Yang Mahatinggi lagi Mahaagung. Tiada tuhan yang berhak disembah selain Allah Yang Mahabijaksana lagi Mahamulia. Tiada tuhan yang berhak disembah selain Allah. Mahasuci Allah, Tuhan tujuh langit dan Tuhan Arasy yang agung. Segala puji bagi Allah, Tuhan seluruh alam.',
    'Zikir pujian kepada Allah.');
  add('nabi-sebaik-baik','utama','Kebaikan hidup, amal dan akhir hayat','Hadis · penggalan','Riwayat Ummu Salamah · sanad dinilai sahih oleh Al-Hakim','https://dorar.net/h/DW8y4Uwu',
    'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَسْأَلَةِ وَخَيْرَ الدُّعَاءِ وَخَيْرَ النَّجَاحِ وَخَيْرَ الْعَمَلِ وَخَيْرَ الثَّوَابِ وَخَيْرَ الْحَيَاةِ وَخَيْرَ الْمَمَاتِ وَثَبِّتْنِي وَثَقِّلْ مَوَازِينِي وَحَقِّقْ إِيمَانِي وَارْفَعْ دَرَجَاتِي وَتَقَبَّلْ صَلَاتِي وَاغْفِرْ خَطِيئَتِي وَأَسْأَلُكَ الدَّرَجَاتِ الْعُلَى مِنَ الْجَنَّةِ',
    'Allāhumma innī as’aluka khairal-mas’alati wa khairad-du‘ā’i wa khairan-najāḥi wa khairal-‘amali wa khairaṡ-ṡawābi wa khairal-ḥayāti wa khairal-mamāt. Wa ṡabbitnī wa ṡaqqil mawāzīnī wa ḥaqqiq īmānī warfa‘ darajātī wa taqabbal ṣalātī waghfir khaṭī’atī wa as’alukad-darajātil-‘ulā minal-jannah.',
    'Ya Allah, aku memohon permintaan, doa, keberhasilan, amal, pahala, kehidupan, dan kematian yang terbaik. Teguhkan aku, beratkan timbangan kebaikanku, kukuhkan imanku, angkat derajatku, terima salatku, dan ampuni kesalahanku. Aku memohon derajat yang tinggi di surga.',
    'Bagian awal doa yang lebih panjang.');
  add('umum-quran-amal','iman','Al-Qur’an dalam hafalan, lisan dan akhlak',umum,'Munajat tentang Al-Qur’an','',
    'اللَّهُمَّ اجْعَلِ الْقُرْآنَ فِي قَلْبِي حِفْظًا وَعَلَى لِسَانِي تِلَاوَةً وَفِي سُلُوكِي خُلُقًا وَارْزُقْنِي مِنْهُ الْعِلْمَ وَالْعَمَلَ',
    'Allāhummaj‘alil-Qur’āna fī qalbī ḥifẓan wa ‘alā lisānī tilāwatan wa fī sulūkī khuluqan warzuqnī minhul-‘ilma wal-‘amal.',
    'Ya Allah, jadikan Al-Qur’an hafalan dalam hatiku, bacaan di lisanku, dan akhlak dalam perilakuku. Karuniakan kepadaku ilmu dan amal darinya.',
    'Saat belajar atau mengulang hafalan.');
  add('umum-quran-hati','iman','Lembutkan hati kami dengan Al-Qur’an',umum,'Munajat tentang Al-Qur’an','',
    'اللَّهُمَّ لَيِّنْ قُلُوبَنَا بِالْقُرْآنِ وَاشْرَحْ صُدُورَنَا بِالْقُرْآنِ وَنَوِّرْ قُلُوبَنَا بِالْقُرْآنِ وَاجْعَلْنَا مِنْ أَهْلِ الْقُرْآنِ يَا رَبَّ الْعَالَمِينَ',
    'Allāhumma layyin qulūbanā bil-Qur’āni wasyraḥ ṣudūranā bil-Qur’āni wa nawwir qulūbanā bil-Qur’āni waj‘alnā min ahlil-Qur’āni yā rabbal-‘ālamīn.',
    'Ya Allah, lembutkan hati kami, lapangkan dada kami dan terangilah hati kami dengan Al-Qur’an. Jadikan kami bagian dari ahli Al-Qur’an, wahai Tuhan seluruh alam.',
    'Bisa dibaca bersama keluarga.');
  add('umum-baitullah','ibadah','Kesempatan berumrah dan berhaji',umum,'Munajat menuju Baitullah','',
    'اللَّهُمَّ ارْزُقْنِي زِيَارَةَ بَيْتِكَ الْحَرَامِ عُمْرَةً وَحَجًّا',
    'Allāhummarzuqnī ziyārata baitikal-ḥarāmi ‘umratan wa ḥajjā.',
    'Ya Allah, karuniakan kepadaku kesempatan mengunjungi rumah-Mu yang suci untuk berumrah dan berhaji.',
    'Saat merindukan Tanah Suci.','','umroh umrah haji mekah');
  add('umum-keluarga','keluarga','Kebahagiaan dan penjagaan keluarga',umum,'Munajat keluarga','',
    'اللَّهُمَّ بَارِكْ لِي فِي أَهْلِي وَأَسْعِدْ قُلُوبَهُمْ وَاحْفَظْهُمْ مِنْ كُلِّ سُوءٍ',
    'Allāhumma bārik lī fī ahlī wa as‘id qulūbahum waḥfaẓhum min kulli sū’.',
    'Ya Allah, berkahilah keluargaku, bahagiakan hati mereka dan jagalah mereka dari segala keburukan.',
    'Memohon kebaikan untuk seisi rumah.');
  add('umum-rezeki','rezeki','Rezeki yang cukup untuk orang tersayang',umum,'Munajat tentang rezeki','',
    'اللَّهُمَّ ارْزُقْنِي مِنَ الرِّزْقِ مَا يُصْلِحُ دُنْيَايَ وَآخِرَتِي وَمَا يُعِينُنِي عَلَى طَاعَتِكَ وَمَا يَكْفِينِي وَمَنْ أُحِبُّ مِنْ غَيْرِ إِسْرَافٍ وَلَا فِتْنَةٍ',
    'Allāhummarzuqnī minar-rizqi mā yuṣliḥu dunyāya wa ākhiratī wa mā yu‘īnunī ‘alā ṭā‘atika wa mā yakfīnī wa man uḥibbu min ghairi isrāfin wa lā fitnah.',
    'Ya Allah, karuniakan aku rezeki yang memperbaiki dunia dan akhiratku, membantuku taat kepada-Mu, serta mencukupi aku dan orang yang kucintai tanpa berlebihan dan tanpa menjadi ujian yang menyesatkan.',
    'Saat memohon kecukupan.','Susunan pribadi. Lafaz ini tidak terdapat dalam QS Az-Zariyat 51:58.');
  return items;
})();
