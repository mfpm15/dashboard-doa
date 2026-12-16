// Teks pilihan. Terjemahan makna dan panduan Latin disusun untuk pembaca Indonesia.
window.DOA_HAJAT = (() => {
 const items=[];
 function ayat(id,category,title,surah,verse,arabic,latin,meaning,when,keywords,full=false){
  const link=verse.replace(':','/').replace('–','-');
  items.push({id:'quran-'+id,category,title,kind:'Al-Qur’an',
    reference:'QS '+surah+' '+verse+(full?'':' · penggalan'),
    url:'https://quran.com/'+link,arabic,latin,meaning,when,keywords,note:''});
 }
 function hadis(id,category,title,source,arabic,latin,meaning,when,keywords,partial=false){
  const [book,no]=source.split(':');
  items.push({id:'nabi-'+id,category,title,kind:'Hadis sahih',
   reference:'HR '+(book==='bukhari'?'Bukhari':'Muslim')+' '+no+(partial?' · penggalan':''),
   url:'https://sunnah.com/'+source,arabic,latin,meaning,when,keywords,note:''});
 }

 ayat('ibu-maryam','keluarga','Perlindungan untuk putri dan keturunannya','Ali Imran','3:36',
  'وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ',
  'Wa innī u‘īżuhā bika wa żurriyyatahā minasy-syaiṭānir-rajīm.',
  'Sungguh, aku memohon perlindungan-Mu untuknya dan keturunannya dari setan yang terkutuk.',
  'Doa ibu Maryam ketika melahirkan putrinya. Kata ganti dalam ayat ini merujuk kepada Maryam.',
  'zelin anak perempuan bayi lahir setan perlindungan');
 ayat('keturunan-taat','keluarga','Agar keluarga berserah diri kepada Allah','Al-Baqarah','2:128',
  'رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
  'Rabbanā waj‘alnā muslimaini laka wa min żurriyyatinā ummatan muslimatan laka wa arinā manāsikanā wa tub ‘alainā. Innaka antat-tawwābur-raḥīm.',
  'Tuhan kami, jadikan kami berdua berserah diri kepada-Mu dan jadikan di antara keturunan kami umat yang berserah diri kepada-Mu. Tunjukkan kepada kami tata cara ibadah kami dan terimalah tobat kami. Sungguh, Engkau Maha Penerima Tobat lagi Maha Penyayang.',
  'Doa Nabi Ibrahim dan Ismail. Kata “kami berdua” mengikuti bentuk asli ayat.',
  'zelin anak ibrahim ismail manasik keluarga taat',true);
 ayat('anak-saleh','keluarga','Memohon anak yang saleh','As-Saffat','37:100',
  'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ',
  'Rabbi hab lī minaṣ-ṣāliḥīn.',
  'Tuhanku, anugerahkanlah kepadaku keturunan yang termasuk orang-orang saleh.',
  'Permohonan Nabi Ibrahim untuk dikaruniai keturunan yang saleh.',
  'keturunan buah hati momongan sholeh shalih ibrahim',true);
 ayat('ampun-orang-tua','keluarga','Ampunan untuk diri, orang tua dan orang beriman','Ibrahim','14:41',
  'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
  'Rabbanaghfir lī wa liwālidayya wa lil-mu’minīna yauma yaqūmul-ḥisāb.',
  'Tuhan kami, ampunilah aku, kedua orang tuaku dan orang-orang beriman pada hari perhitungan.',
  'Doa Nabi Ibrahim saat memohon ampun untuk diri dan keluarga.',
  'ayah ibu bapak mama papa orangtua hisab',true);

 ayat('amal-diterima','amal','Agar amal kami diterima','Al-Baqarah','2:127',
  'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
  'Rabbanā taqabbal minnā innaka antas-samī‘ul-‘alīm.',
  'Tuhan kami, terimalah amal kami. Sungguh, Engkau Maha Mendengar lagi Maha Mengetahui.',
  'Doa Nabi Ibrahim dan Ismail saat meninggikan fondasi Ka’bah.',
  'ibadah sedekah kebaikan amal diterima');
 ayat('hikmah','amal','Kebijaksanaan dan teman yang saleh','Asy-Syu‘ara','26:83',
  'رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
  'Rabbi hab lī ḥukman wa alḥiqnī biṣ-ṣāliḥīn.',
  'Tuhanku, karuniakan kepadaku kebijaksanaan dan gabungkan aku dengan orang-orang saleh.',
  'Doa Nabi Ibrahim untuk memperoleh hikmah dan berada bersama orang saleh.',
  'hikmah ilmu pergaulan teman bijaksana',true);
 ayat('langkah-benar','amal','Kejujuran saat memasuki dan meninggalkan suatu urusan','Al-Isra','17:80',
  'رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا',
  'Rabbi adkhilnī mudkhala ṣidqin wa akhrijnī mukhraja ṣidqin waj‘al lī min ladunka sulṭānan naṣīrā.',
  'Tuhanku, masukkan aku dengan cara yang benar, keluarkan aku dengan cara yang benar, dan berilah aku dari sisi-Mu kekuatan yang menolong.',
  'Permohonan akan kebenaran dan pertolongan ketika menghadapi perubahan.',
  'kerja baru pindah hijrah usaha amanah');
 ayat('ashabul-kahfi','amal','Rahmat dan petunjuk dalam urusan kami','Al-Kahfi','18:10',
  'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
  'Rabbanā ātinā min ladunka raḥmatan wa hayyi’ lanā min amrinā rasyadā.',
  'Tuhan kami, anugerahkan kepada kami rahmat dari sisi-Mu dan siapkanlah bagi kami petunjuk yang benar dalam urusan kami.',
  'Doa para pemuda ketika berlindung di gua.',
  'ashabul kahfi bingung pilihan keputusan jalan keluar');

 ayat('ayyub','sakit','Doa Nabi Ayyub saat tertimpa kesusahan','Al-Anbiya','21:83',
  'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ',
  'Annī massaniyaḍ-ḍurru wa anta arḥamur-rāḥimīn.',
  'Sungguh, aku telah ditimpa kesusahan dan Engkaulah Yang Maha Penyayang di antara semua penyayang.',
  'Penggalan seruan Nabi Ayyub kepada Allah di tengah penderitaannya.',
  'ayub sakit sembuh ujian berat sabar');
 ayat('musa-selamat','perlindungan','Keselamatan dari kezaliman','Al-Qasas','28:21',
  'رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ',
  'Rabbi najjinī minal-qaumiẓ-ẓālimīn.',
  'Tuhanku, selamatkan aku dari kaum yang zalim.',
  'Doa Nabi Musa ketika keluar dari kota dalam keadaan takut dan waspada.',
  'takut bahaya terancam dizalimi dzalim');
 ayat('beban','utama','Saat beban terasa terlalu berat','Al-Baqarah','2:286',
  'رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
  'Rabbanā lā tu’ākhiżnā in nasīnā au akhṭa’nā. Rabbanā wa lā taḥmil ‘alainā iṣran kamā ḥamaltahū ‘alallażīna min qablinā. Rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih. Wa‘fu ‘annā waghfir lanā warḥamnā. Anta maulānā fanṣurnā ‘alal-qaumil-kāfirīn.',
  'Tuhan kami, jangan hukum kami jika kami lupa atau keliru. Tuhan kami, jangan bebankan kepada kami beban berat seperti yang Engkau bebankan kepada orang sebelum kami. Tuhan kami, jangan pikulkan kepada kami sesuatu yang tidak sanggup kami tanggung. Maafkan, ampuni dan rahmati kami. Engkaulah pelindung kami, maka tolonglah kami menghadapi kaum kafir.',
  'Bagian doa pada akhir surah Al-Baqarah.',
  'lelah berat sulit salah lupa beban masalah');
 ayat('bisikan','perlindungan','Berlindung dari bisikan setan','Al-Mu’minun','23:97–98',
  'رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَنْ يَحْضُرُونِ',
  'Rabbi a‘ūżu bika min hamazātisy-syayāṭīn. Wa a‘ūżu bika rabbi an yaḥḍurūn.',
  'Tuhanku, aku berlindung kepada-Mu dari bisikan setan-setan. Aku juga berlindung kepada-Mu, Tuhanku, dari kehadiran mereka di dekatku.',
  'Permohonan perlindungan dari godaan dan kehadiran setan.',
  'waswas syaitan setan godaan pikiran');
 ayat('ampun-rahmat','ampun','Ampunan dan kasih sayang Allah','Al-Mu’minun','23:118',
  'رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ',
  'Rabbighfir warḥam wa anta khairur-rāḥimīn.',
  'Tuhanku, ampunilah dan rahmatilah aku. Engkaulah sebaik-baik penyayang.',
  'Permohonan singkat di akhir surah Al-Mu’minun.',
  'rahmat ampunan istighfar pendek tobat');
 ayat('cahaya','akhirat','Sempurnakan cahaya kami','At-Tahrim','66:8',
  'رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  'Rabbanā atmim lanā nūranā waghfir lanā innaka ‘alā kulli syai’in qadīr.',
  'Tuhan kami, sempurnakan cahaya kami dan ampunilah kami. Sungguh, Engkau Mahakuasa atas segala sesuatu.',
  'Doa orang beriman pada hari ketika cahaya mereka memancar di hadapan dan di sebelah kanan mereka.',
  'akhirat nur cahaya ampunan taubat');
 ayat('yusuf','akhirat','Doa Nabi Yusuf agar wafat dalam iman','Yusuf','12:101',
  'فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنْتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
  'Fāṭiras-samāwāti wal-arḍi anta waliyyī fid-dunyā wal-ākhirah. Tawaffanī musliman wa alḥiqnī biṣ-ṣāliḥīn.',
  'Wahai Pencipta langit dan bumi, Engkaulah pelindungku di dunia dan akhirat. Wafatkan aku dalam keadaan berserah diri dan gabungkan aku dengan orang-orang saleh.',
  'Doa Nabi Yusuf untuk tetap beriman hingga akhir hayat.',
  'husnul khatimah akhir hidup meninggal muslim');
 ayat('jahanam','akhirat','Agar dijauhkan dari azab Jahanam','Al-Furqan','25:65',
  'رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ إِنَّ عَذَابَهَا كَانَ غَرَامًا',
  'Rabbanaṣrif ‘annā ‘ażāba jahannama inna ‘ażābahā kāna gharāmā.',
  'Tuhan kami, jauhkanlah azab Jahanam dari kami. Sungguh, azabnya terus melekat.',
  'Doa para hamba Allah Yang Maha Pengasih dalam surah Al-Furqan.',
  'neraka api jahannam azab ibadurrahman');

 hadis('sesudah-makan','harian','Syukur setelah makan','bukhari:5458',
  'الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ، رَبَّنَا',
  'Al-ḥamdu lillāhi kaṡīran ṭayyiban mubārakan fīh, ghaira makfiyyin wa lā muwadda‘in wa lā mustaghnan ‘anhu, rabbanā.',
  'Segala puji bagi Allah, pujian yang banyak, baik, dan penuh berkah. Wahai Tuhan kami, kami tidak mampu membalas nikmat-Mu dengan sempurna, tidak meninggalkan pujian kepada-Mu dan selalu membutuhkan-Mu.',
  'Dibaca Nabi ﷺ ketika hidangan selesai disantap dan diangkat.',
  'selesai makan kenyang makanan syukur');
 hadis('tuan-rumah','harian','Mendoakan orang yang menjamu kita','muslim:2042a',
  'اللَّهُمَّ بَارِكْ لَهُمْ فِي مَا رَزَقْتَهُمْ وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
  'Allāhumma bārik lahum fī mā razaqtahum waghfir lahum warḥamhum.',
  'Ya Allah, berkahilah rezeki yang Engkau berikan kepada mereka, ampunilah mereka, dan rahmatilah mereka.',
  'Doa Nabi ﷺ untuk keluarga yang menjamu beliau.',
  'tamu bertamu jamuan makan tuan rumah rezeki');
 hadis('tidur-penjagaan','harian','Memohon penjagaan saat berbaring','bukhari:6320',
  'بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
  'Bismika rabbi waḍa‘tu janbī wa bika arfa‘uh. In amsakta nafsī farḥamhā wa in arsaltahā faḥfaẓhā bimā taḥfaẓu bihī ‘ibādakaṣ-ṣāliḥīn.',
  'Dengan nama-Mu, Tuhanku, aku membaringkan tubuhku dan dengan pertolongan-Mu aku mengangkatnya. Jika Engkau menahan jiwaku, rahmatilah ia. Jika Engkau mengembalikannya, jagalah ia sebagaimana Engkau menjaga hamba-hamba-Mu yang saleh.',
  'Ketika hendak tidur. Riwayat ini juga menyebut membersihkan tempat tidur sebelum berbaring.',
  'malam sebelum tidur perlindungan');
 hadis('angin','hujan','Ketika angin bertiup kencang','muslim:899b',
  'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ',
  'Allāhumma innī as’aluka khairahā wa khaira mā fīhā wa khaira mā ursilat bih. Wa a‘ūżu bika min syarrihā wa syarri mā fīhā wa syarri mā ursilat bih.',
  'Ya Allah, aku memohon kebaikan angin ini, kebaikan yang ada di dalamnya dan kebaikan tujuan ia diutus. Aku berlindung kepada-Mu dari keburukannya, keburukan yang ada di dalamnya dan keburukan tujuan ia diutus.',
  'Aisyah meriwayatkan bahwa Nabi ﷺ membaca doa ini ketika angin bertiup kencang.',
  'cuaca buruk angin ribut badai');

 hadis('hati-taat','akhlak','Arahkan hati kami untuk taat','muslim:2655',
  'اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ',
  'Allāhumma muṣarrifal-qulūbi ṣarrif qulūbanā ‘alā ṭā‘atik.',
  'Ya Allah, Yang mengarahkan hati, arahkanlah hati kami untuk taat kepada-Mu.',
  'Doa Nabi ﷺ setelah menjelaskan bahwa Allah mengarahkan hati manusia.',
  'zelin anak istiqamah istiqomah hati keluarga taat');
 hadis('akhlak-baik','akhlak','Bimbing aku kepada akhlak terbaik','muslim:771a',
  'وَاهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ، لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ.\nوَاصْرِفْ عَنِّي سَيِّئَهَا، لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ',
  'Wahdinī li’aḥsanil-akhlāqi, lā yahdī li’aḥsanihā illā anta.\nWaṣrif ‘annī sayyi’ahā, lā yaṣrifu ‘annī sayyi’ahā illā anta.',
  'Dan bimbinglah aku agar berakhlak sebaik-baiknya. Hanya Engkau yang dapat membimbingku untuk berakhlak demikian.\nJauhkanlah akhlak buruk dariku. Hanya Engkau yang dapat menjauhkannya dariku.',
  'Ali bin Abi Talib meriwayatkan doa ini dalam rangkaian doa pembuka salat Nabi ﷺ. Penggalan ini dimulai dengan wa (dan). Kata “aku” merujuk kepada orang yang berdoa.',
  'zelin adab akhlak perilaku sifat teladan orang tua',true);
 items[items.length-1].note='Kedua kalimat berakhir dengan أَنْتَ (anta). Huruf a terakhir ditulis sesuai harakat. Saat berhenti dengan sukun, bunyi akhirnya menjadi ant.';
 hadis('nikmat-terjaga','perlindungan','Berlindung dari hilangnya nikmat','muslim:2739',
  'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ وَتَحَوُّلِ عَافِيَتِكَ وَفُجَاءَةِ نِقْمَتِكَ وَجَمِيعِ سَخَطِكَ',
  'Allāhumma innī a‘ūżu bika min zawāli ni‘matika wa taḥawwuli ‘āfiyatika wa fujā’ati niqmatika wa jamī‘i sakhaṭik.',
  'Ya Allah, aku berlindung kepada-Mu dari hilangnya nikmat-Mu, berubahnya keadaan sehat dan selamat yang Engkau berikan, hukuman-Mu yang tiba-tiba dan segala kemurkaan-Mu.',
  'Doa perlindungan yang diriwayatkan Abdullah bin Umar.',
  'nikmat kesehatan afiat musibah mendadak');
 hadis('keburukan-amal','akhlak','Berlindung dari keburukan perbuatan','muslim:2716',
  'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ',
  'Allāhumma innī a‘ūżu bika min syarri mā ‘amiltu wa min syarri mā lam a‘mal.',
  'Ya Allah, aku berlindung kepada-Mu dari keburukan perbuatan yang telah kulakukan dan dari keburukan yang belum kulakukan.',
  'Doa yang diriwayatkan Aisyah untuk memohon perlindungan dari keburukan amal.',
  'muhasabah kesalahan dosa perilaku');
 return items;
})();
