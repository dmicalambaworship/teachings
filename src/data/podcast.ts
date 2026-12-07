const base = import.meta.env.BASE_URL;

export interface PodcastEpisode {
  id: string;
  numberLabelEn: string;
  numberLabelFil: string;
  date: string;
  dateLabelEn: string;
  dateLabelFil: string;
  durationEn: string;
  durationFil: string;
  title: string;
  titleFil: string;
  guests: string;
  guestsEn: string;
  guestsFil: string;
  summaryEn: string;
  summaryFil: string;
  youtubeId: string;
  youtubeUrl: string;
  spotifyUrl: string;
  facebookUrl?: string;
  thumbnailWebp: string;
  thumbnailJpg?: string;
  thumbnailAltEn: string;
  thumbnailAltFil: string;
}

export const faithIrlChannel = {
  name: 'Faith IRL',
  fullName: 'Faith IRL (Faith in Real Life)',
  taglineEn: 'Where faith goes beyond Sundays and into everyday life.',
  taglineFil: 'Kung saan hindi lang pang-Linggo ang faith—isinasabuhay ito araw-araw.',
  introEn:
    'Faith IRL (Faith in Real Life) is a podcast sharing honest conversations about God and real stories of faith lived out in everyday life at work, at home, and in the in-between moments. Because faith is real, faith is everyday, faith is life.',
  introFil:
    'Ang Faith IRL (Faith in Real Life) ay isang podcast na nagbabahagi ng mga totoong usapan tungkol kay God at real-life stories ng faith—sa trabaho, sa bahay, at sa mga ordinaryong araw. Dahil ang faith ay totoo, araw-araw, at buhay.',
  location: 'Calamba City, Philippines',
  locationFil: 'Calamba City, Pilipinas',
  email: 'faithinreallife2026@gmail.com',
  logoWebp: `${base}podcast/faith-irl-logo.webp`,
  logoJpg: `${base}podcast/faith-irl-logo.jpg`,
  ogImage: `${base}podcast/faith-irl-og.jpg`,
  facebookUrl: 'https://www.facebook.com/FaithIRL',
  youtubeUrl: 'https://www.youtube.com/@FaithIRLOfficial',
  spotifyUrl: 'https://open.spotify.com/show/1lum8iliehHDlea8qNn6lJ',
  instagramUrl: 'https://www.instagram.com/faithirl.podcast',
  tiktokUrl: 'https://www.tiktok.com/@faithirl.podcast',
} as const;

export const faithIrlEpisodes: PodcastEpisode[] = [
  {
    id: 'ep-7',
    numberLabelEn: 'Episode 7',
    numberLabelFil: 'Episode 7',
    date: '2026-08-31',
    dateLabelEn: '31 August 2026',
    dateLabelFil: '31 Agosto 2026',
    durationEn: '1 hr 5 min',
    durationFil: '1 oras 5 min',
    title: 'Faith in Academe: Purpose over Pressure',
    titleFil: 'Faith in Academe — Purpose over Pressure sa School at Ministry',
    guests: 'Hannah, Keeva, Sophie & Cyndy',
    guestsEn: 'With Hannah, Keeva, Sophie & Cyndy',
    guestsFil: 'Kasama sina Hannah, Keeva, Sophie at Cyndy',
    summaryEn:
      'Between deadlines, exams, leadership, and ministry, can students excel in school while faithfully serving God? Four students and young leaders share an honest conversation on navigating academic pressure with purpose.',
    summaryFil:
      'Deadlines, exams, grades, leadership, at ministry—kaya bang mag-excel sa school habang tapat na naglilingkod kay God? Apat na students at young leaders ang nagkuwento nang totoo kung paano nila hinaharap ang academic pressure nang may malinaw na purpose.',
    youtubeId: 'sIMMf9Fsyys',
    youtubeUrl: 'https://www.youtube.com/watch?v=sIMMf9Fsyys',
    spotifyUrl: 'https://open.spotify.com/episode/7l30dDICQdtH8MOsNvseat',
    facebookUrl: 'https://www.facebook.com/reel/875512718826008/',
    thumbnailWebp: `${base}podcast/ep-7.webp`,
    thumbnailJpg: `${base}podcast/ep-7.jpg`,
    thumbnailAltEn: 'Episode 7 thumbnail — Faith in Academe: Purpose over Pressure with Hannah, Keeva, Sophie, and Cyndy',
    thumbnailAltFil: 'Thumbnail ng Episode 7 — Faith in Academe: Purpose over Pressure kasama sina Hannah, Keeva, Sophie at Cyndy',
  },
  {
    id: 'ep-6',
    numberLabelEn: 'Episode 6',
    numberLabelFil: 'Episode 6',
    date: '2026-07-21',
    dateLabelEn: '21 July 2026',
    dateLabelFil: '21 Hulyo 2026',
    durationEn: '56 min',
    durationFil: '56 minuto',
    title: 'From Miscarriage to Parenthood',
    titleFil: 'From Miscarriage to Parenthood — Paghilom at Pag-asa sa Paghihintay',
    guests: 'Kenneth & Malen (The Celeste Family)',
    guestsEn: 'With Kenneth & Malen (The Celeste Family)',
    guestsFil: 'Kasama sina Kenneth at Malen (The Celeste Family)',
    summaryEn:
      'Ken and Malen share their family’s story of heartbreak, healing, and hope—walking through the pain of miscarriage, the lessons learned in seasons of waiting, and the joy of welcoming parenthood.',
    summaryFil:
      'Totoong kuwento ng heartbreak, healing, at hope ang ibinahagi nina Ken at Malen—mula sa sakit ng miscarriage at mga natutunan nila sa season ng paghihintay, hanggang sa saya ng pagiging parents. Para ito sa sinumang dumadaan sa pagkawala o mahabang paghihintay.',
    youtubeId: '37dpWwq6tVY',
    youtubeUrl: 'https://www.youtube.com/watch?v=37dpWwq6tVY',
    spotifyUrl: 'https://open.spotify.com/episode/7xZp8Hf6W075JfZeMPE7Gx',
    thumbnailWebp: `${base}podcast/ep-6.webp`,
    thumbnailAltEn: 'Episode 6 thumbnail — From Miscarriage to Parenthood with Kenneth and Malen of The Celeste Family',
    thumbnailAltFil: 'Thumbnail ng Episode 6 — From Miscarriage to Parenthood kasama sina Kenneth at Malen ng The Celeste Family',
  },
  {
    id: 'ep-5',
    numberLabelEn: 'Episode 5',
    numberLabelFil: 'Episode 5',
    date: '2026-06-20',
    dateLabelEn: '20 June 2026',
    dateLabelFil: '20 Hunyo 2026',
    durationEn: '41 min',
    durationFil: '41 minuto',
    title: 'Stronger Than Cancer: How Faith Carried Mommy Lolit Through',
    titleFil: 'Stronger Than Cancer — Paano Dinala ng Faith si Mommy Lolit',
    guests: 'Mommy Lolit Garcia',
    guestsEn: 'With Mommy Lolit Garcia',
    guestsFil: 'Kasama si Mommy Lolit Garcia',
    summaryEn:
      'At 75, Mommy Lolit Garcia shares her courageous journey as a cancer survivor, testifying to the greatness and faithfulness of God through every step of the battle.',
    summaryFil:
      'Sa edad na 75, buong tapang na nagpatotoo si Mommy Lolit Garcia bilang cancer survivor—nagkukuwento kung paano siya binigyan ng lakas at kung gaano kadakila at katapat si God sa bawat bahagi ng laban niya.',
    youtubeId: 'jEeRNA_XTpY',
    youtubeUrl: 'https://www.youtube.com/watch?v=jEeRNA_XTpY',
    spotifyUrl: 'https://open.spotify.com/episode/3BrLwVhU1zj31B9zEZBNMq',
    thumbnailWebp: `${base}podcast/ep-5.webp`,
    thumbnailAltEn: 'Episode 5 thumbnail — Stronger Than Cancer with Mommy Lolit Garcia',
    thumbnailAltFil: 'Thumbnail ng Episode 5 — Stronger Than Cancer kasama si Mommy Lolit Garcia',
  },
  {
    id: 'ep-4',
    numberLabelEn: 'Episode 4',
    numberLabelFil: 'Episode 4',
    date: '2026-05-14',
    dateLabelEn: '14 May 2026',
    dateLabelFil: '14 Mayo 2026',
    durationEn: '45 min',
    durationFil: '45 minuto',
    title: 'Faith After Fandom',
    titleFil: 'Faith After Fandom — Mula Front-Row Hanggang Paanan ng Krus',
    guests: 'AJ & Shien',
    guestsEn: 'With AJ & Shien',
    guestsFil: 'Kasama sina AJ at Shien',
    summaryEn:
      'From front-row concerts to the foot of the Cross, AJ and Shien unpack the line between healthy admiration and idolatry—and how passionate devotion can shift from temporary stars to Jesus Christ.',
    summaryFil:
      'Mula sa concerts, albums, at pagiging fangirl hanggang sa paanan ng Krus, pinag-usapan nina AJ at Shien kung saan nagtatapos ang simpleng paghanga at nagsisimula ang idolatry—at paano maililipat ang buong passion natin mula sa mga pansamantalang idolo patungo kay Jesu-Cristo.',
    youtubeId: 'Ta7wgwMCTsw',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ta7wgwMCTsw',
    spotifyUrl: 'https://open.spotify.com/episode/6hCZqg0ODolmTjIqJVvfVh',
    thumbnailWebp: `${base}podcast/ep-4.webp`,
    thumbnailAltEn: 'Episode 4 thumbnail — Fangirl Confessions: Faith after Fandom with AJ and Shien',
    thumbnailAltFil: 'Thumbnail ng Episode 4 — Fangirl Confessions: Faith after Fandom kasama sina AJ at Shien',
  },
  {
    id: 'ep-3',
    numberLabelEn: 'Episode 3',
    numberLabelFil: 'Episode 3',
    date: '2026-04-15',
    dateLabelEn: '15 April 2026',
    dateLabelFil: '15 Abril 2026',
    durationEn: '41 min',
    durationFil: '41 minuto',
    title: 'Faith in Career Decisions',
    titleFil: 'Faith in Career Decisions — Pagsunod kay God sa Trabaho at Calling',
    guests: 'Ptr. Marlon Natividad · Hosted by Marlein Montierro',
    guestsEn: 'With Ptr. Marlon Natividad · Hosted by Marlein Montierro',
    guestsFil: 'Kasama si Ptr. Marlon Natividad · Host: Marlein Montierro',
    summaryEn:
      'When career direction, responsibility, and faith collide, how do we discern God’s leading? Ptr. Marlon Natividad shares practical wisdom on telling burnout apart from a new season and making wise, unhurried decisions.',
    summaryFil:
      'Nakaka-overwhelm magdesisyon sa career lalo na kapag nagkasabay ang responsibilidad, personal plans, at faith. Nagbahagi si Ptr. Marlon Natividad ng practical at biblical wisdom kung paano malalaman ang leading ni God, paano makikilala ang burnout vs. bagong season, at paano magdesisyon nang hindi nagmamadali.',
    youtubeId: '7mSoG5sisFw',
    youtubeUrl: 'https://www.youtube.com/watch?v=7mSoG5sisFw',
    spotifyUrl: 'https://open.spotify.com/episode/1RV3pBYsygyEBmAW64zChT',
    thumbnailWebp: `${base}podcast/ep-3.webp`,
    thumbnailAltEn: 'Episode 3 thumbnail — Faith in Career Decisions with Pastor Marlon Natividad',
    thumbnailAltFil: 'Thumbnail ng Episode 3 — Faith in Career Decisions kasama si Pastor Marlon Natividad',
  },
  {
    id: 'ep-2',
    numberLabelEn: 'Episode 2',
    numberLabelFil: 'Episode 2',
    date: '2026-03-13',
    dateLabelEn: '13 March 2026',
    dateLabelFil: '13 Marso 2026',
    durationEn: '48 min',
    durationFil: '48 minuto',
    title: 'Grace, Grit, Hope & Faith: Prof. Anj’s Journey',
    titleFil: 'Grace, Grit, Hope & Faith — Ang Kuwento ni Prof. Anj',
    guests: 'Dr. Anne Jane Gamboa',
    guestsEn: 'With Dr. Anne Jane Gamboa',
    guestsFil: 'Kasama si Dr. Anne Jane Gamboa (Prof. Anj)',
    summaryEn:
      'Growing up without parents brought early hardship, yet faith became Prof. Anj’s anchor. Her testimony of grace, grit, and growth shows how God can turn the hardest beginnings into a life of purpose and impact.',
    summaryFil:
      'Lumaki nang walang magulang at maagang hinarap ang hirap ng buhay, pero faith ang naging lakas ni Prof. Anj. Ipinapakita ng testimony niya na kahit gaano kabigat ang simula mo, kayang baguhin ni God ang kuwento mo tungo sa buhay na may purpose at impact.',
    youtubeId: 'ZLR6YWXNvZk',
    youtubeUrl: 'https://www.youtube.com/watch?v=ZLR6YWXNvZk',
    spotifyUrl: 'https://open.spotify.com/episode/7mLLHinqiZYCvNU5hhsQth',
    thumbnailWebp: `${base}podcast/ep-2.webp`,
    thumbnailAltEn: 'Episode 2 thumbnail — Grace, Grit, Hope & Faith with Prof. Anj',
    thumbnailAltFil: 'Thumbnail ng Episode 2 — Grace, Grit, Hope & Faith kasama si Prof. Anj',
  },
  {
    id: 'ep-1',
    numberLabelEn: 'Episode 1',
    numberLabelFil: 'Episode 1',
    date: '2026-02-14',
    dateLabelEn: '14 February 2026',
    dateLabelFil: '14 Pebrero 2026',
    durationEn: '47 min',
    durationFil: '47 minuto',
    title: '25 Years of Faith & Marriage',
    titleFil: '25 Years of Faith & Marriage — Pag-aasawa sa Paraan ni God',
    guests: 'Ps. Ariel & Janneth',
    guestsEn: 'With Ps. Ariel & Janneth',
    guestsFil: 'Kasama sina Ps. Ariel at Janneth',
    summaryEn:
      'Celebrating 25 years of marriage, Pastors Ariel and Janneth talk about doing marriage God’s way—why lasting love goes beyond feelings to choosing each other every day with God at the center.',
    summaryFil:
      'Sa ika-25 anibersaryo ng kasal nila, ibinahagi nina Pastors Ariel at Janneth kung ano ang ibig sabihin ng pag-aasawa sa paraan ni God—na ang tunay na love ay hindi lang puro kilig, kundi araw-araw na pagpili sa isa’t isa habang si God ang sentro.',
    youtubeId: 'nbm0_JajstA',
    youtubeUrl: 'https://www.youtube.com/watch?v=nbm0_JajstA',
    spotifyUrl: 'https://open.spotify.com/episode/2NzQSIXEFrSQ600UMak7mj',
    thumbnailWebp: `${base}podcast/ep-1.webp`,
    thumbnailAltEn: 'Episode 1 thumbnail — Faith & Marriage: Doing Marriage God’s Way with Pastors Ariel and Janneth',
    thumbnailAltFil: 'Thumbnail ng Episode 1 — Faith & Marriage: Doing Marriage God’s Way kasama sina Pastors Ariel at Janneth',
  },
  {
    id: 'ep-pilot',
    numberLabelEn: 'Pilot Episode',
    numberLabelFil: 'Pilot Episode',
    date: '2026-01-30',
    dateLabelEn: '30 January 2026',
    dateLabelFil: '30 Enero 2026',
    durationEn: '45 min',
    durationFil: '45 minuto',
    title: 'Faith Beyond Sundays: Why This Podcast Exists',
    titleFil: 'Faith Beyond Sundays — Bakit Nagsimula ang Faith IRL',
    guests: 'Christian, Marlein, Eric & Pastor Josh',
    guestsEn: 'With Christian, Marlein, Eric & Pastor Josh',
    guestsFil: 'Kasama sina Christian, Marlein, Eric at Pastor Josh',
    summaryEn:
      'Hosts Christian and Marlein sit down with Eric and Pastor Josh to share the heart behind Faith IRL—why this podcast began and what it looks like to live out faith in everyday life.',
    summaryFil:
      'Sa pilot episode na ito, nagkuwentuhan sina Christian at Marlein kasama sina Eric at Pastor Josh tungkol sa puso sa likod ng Faith IRL—bakit sinimulan ang podcast na ito at paano isinasabuhay ang faith lampas sa Linggo.',
    youtubeId: 'yQmKlp6BBtg',
    youtubeUrl: 'https://www.youtube.com/watch?v=yQmKlp6BBtg',
    spotifyUrl: 'https://open.spotify.com/episode/4ryArKH0EosPujc3uwCpRv',
    thumbnailWebp: `${base}podcast/ep-pilot.webp`,
    thumbnailAltEn: 'Pilot Episode thumbnail — Faith Beyond Sundays: Why This Podcast Exists with Christian, Marlein, Eric, and Pastor Josh',
    thumbnailAltFil: 'Thumbnail ng Pilot Episode — Faith Beyond Sundays: Why This Podcast Exists kasama sina Christian, Marlein, Eric at Pastor Josh',
  },
];

export const latestFaithIrlEpisode = faithIrlEpisodes[0];
