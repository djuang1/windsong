(function () {
  "use strict";

  var LANG_KEY = "windsong-lang";

  /** @type {Record<string, { en: string, hi: string }>} */
  var WINDSONG_I18N = {
    "page.title": {
      en: "Windsong — Human Conditions",
      hi: "विंडसॉन्ग — ह्यूमन कंडिशन्स",
    },
    "press.title": {
      en: "Windsong — Press",
      hi: "विंडसॉन्ग — प्रेस",
    },
    "nav.home": { en: "home", hi: "होम" },
    "nav.bios": { en: "bios", hi: "परिचय" },
    "nav.music": { en: "music", hi: "संगीत" },
    "nav.film": { en: "film", hi: "फ़िल्म" },
    "aria.mainNavigation": { en: "Main navigation", hi: "मुख्य नेविगेशन" },
    "ui.menuOpen": { en: "Open navigation", hi: "नेविगेशन खोलें" },
    "ui.menuClose": { en: "Close navigation", hi: "नेविगेशन बंद करें" },
    "trailer.title": { en: "Windsong Trailer", hi: "विंडसॉन्ग का ट्रेलर" },
    "alt.originalAlbum": {
      en: "Windsong — Human Conditions, original black album cover",
      hi: "विंडसॉन्ग — ह्यूमन कंडिशन्स, मूल काला एल्बम कवर",
    },
    "alt.newspaper": {
      en: "Windsong newspaper feature",
      hi: "अख़बार में विंडसॉन्ग पर लेख",
    },
    "alt.guitarAmp": { en: "Guitar amplifier", hi: "गिटार एम्प्लीफ़ायर" },
    "alt.udayHenna": { en: "Uday with henna", hi: "मेहंदी लगाए हुए उदय" },
    "footer.copyright": {
      en: "©2026 Windsong Music LLC. All rights reserved",
      hi: "©2026 Windsong Music LLC. सर्वाधिकार सुरक्षित",
    },
    "nav.press": { en: "press", hi: "प्रेस" },
    "press.heading": { en: "Press Kit", hi: "प्रेस किट" },
    "press.mediaInquiries": {
      en: "Media Inquiries:",
      hi: "मीडिया संबंधी पूछताछ:",
    },
    "aria.windsongTrailer": {
      en: "Watch the Windsong trailer",
      hi: "विंडसॉन्ग का ट्रेलर देखें",
    },
    "alt.moviePoster": {
      en: "Windsong documentary movie poster",
      hi: "विंडसॉन्ग डॉक्यूमेंटरी फ़िल्म का पोस्टर",
    },
    "ui.langSwitchToHi": {
      en: "Switch to Hindi",
      hi: "हिन्दी में बदलें",
    },
    "ui.langSwitchToEn": {
      en: "Switch to English",
      hi: "अंग्रेज़ी में बदलें",
    },
    "aria.windsongInstagram": {
      en: "Windsong on Instagram",
      hi: "इंस्टाग्राम पर विंडसॉन्ग",
    },
    "aria.spotify": {
      en: "Windsong on Spotify",
      hi: "स्पॉटिफ़ाई पर विंडसॉन्ग",
    },
    "aria.appleMusic": {
      en: "Windsong on Apple Music",
      hi: "ऐपल म्यूज़िक पर विंडसॉन्ग",
    },
    "aria.humanConditionsSpotify": {
      en: "Human Conditions on Spotify",
      hi: "स्पॉटिफ़ाई पर ह्यूमन कंडिशन्स",
    },
    "alt.albumLogo": {
      en: "Windsong — Human Conditions",
      hi: "विंडसॉन्ग — ह्यूमन कंडिशन्स",
    },
    "alt.udayGuitar": {
      en: "Uday playing guitar",
      hi: "गिटार बजाते हुए उदय",
    },
    "alt.brandonRecording": {
      en: "Brandon recording vocals",
      hi: "गायन की रिकॉर्डिंग करते हुए ब्रैंडन",
    },
    "alt.filmmakerDog": {
      en: "Filmmaker with dog during recording sessions",
      hi: "रिकॉर्डिंग सत्रों के दौरान कुत्ते के साथ फ़िल्मकार",
    },
    "bio.intro": {
      en: '<a href="press.html"><em class="band-name">WINDSONG</em></a> is a Nashville-based indie folk band with roots in rock, blues and gospel music. Their first album “Human Conditions” was released in 2026. Uday Sehgal and Brandon Alexander — both addicts in recovery — founded the group after becoming friends at treatment in Tennessee. In an effort to heal, they began playing music together every night on the back patio of Windsong, the rehab house where they met and roomed together.<br/><br/>A feature documentary of the story will be out on Apple TV on January 18. <a href="https://www.ladysavagemanagement.com/windsong" target="_blank" rel="noopener noreferrer">Press Kit</a>',
      hi: '<a href="press.html"><em class="band-name">WINDSONG</em></a> नैशविले स्थित एक इंडी फ़ोक बैंड है, जिसकी जड़ें रॉक, ब्लूज़ और गॉस्पेल संगीत में हैं। उनका पहला एल्बम “Human Conditions” 2026 में रिलीज़ हुआ। उदय सहगल और ब्रैंडन अलेक्ज़ेंडर, जो दोनों नशे की लत से उबर रहे हैं, ने टेनेसी में इलाज के दौरान दोस्त बनने के बाद इस बैंड की स्थापना की। स्वस्थ होने की कोशिश में उन्होंने हर रात विंडसॉन्ग के पिछले बरामदे में साथ संगीत बजाना शुरू किया। यह वही नशामुक्ति केंद्र था जहाँ वे मिले थे और एक ही कमरे में रहे थे।<br/><br/>इस कहानी पर आधारित एक फ़ीचर डॉक्यूमेंटरी फ़िल्म 18 जनवरी को Apple TV पर रिलीज़ होगी। <a href="https://www.ladysavagemanagement.com/windsong" target="_blank" rel="noopener noreferrer">प्रेस किट</a>',
    },
    "bio.uday": {
      en: '<strong class="name">UDAY SEHGAL</strong> is an entrepreneur with a background in hotels, film and music. He was raised in Chicago, IL and grew up playing guitar in bands through high school and college. He began writing songs at 18 years old.',
      hi: '<strong class="name">UDAY SEHGAL</strong> एक उद्यमी हैं, जिन्हें होटल, फ़िल्म और संगीत के क्षेत्रों में काम करने का अनुभव है। उनका पालन-पोषण शिकागो, इलिनॉय में हुआ। वे हाई स्कूल और कॉलेज के दिनों में बैंडों में गिटार बजाते थे। उन्होंने 18 साल की उम्र में गाने लिखना शुरू किया।',
    },
    "bio.brandon": {
      en: '<strong class="name">BRANDON ALEXANDER</strong> grew up in Nashville, TN. He was first exposed to music through church — playing piano, organ, and singing in the choir. Brandon went on to study at Fisk University, and was a member of the prestigious Fisk Jubilee Singers.',
      hi: '<strong class="name">BRANDON ALEXANDER</strong> नैशविले, टेनेसी में पले-बढ़े। संगीत से उनका पहला परिचय चर्च में हुआ, जहाँ वे पियानो और ऑर्गन बजाते थे और गायक मंडली में गाते थे। बाद में ब्रैंडन ने फ़िस्क विश्वविद्यालय में पढ़ाई की और प्रतिष्ठित फ़िस्क जुबिली सिंगर्स के सदस्य रहे।',
    },
    "bio.savanna": {
      en: '<strong class="name">SAVANNA SMITH</strong> is a classically trained vocalist with extensive choir and ensemble experience.',
      hi: '<strong class="name">SAVANNA SMITH</strong> शास्त्रीय संगीत में प्रशिक्षित गायिका हैं, जिन्हें गायक मंडलियों और संगीत समूहों में गाने का व्यापक अनुभव है।',
    },
    "bio.lacy": {
      en: '<strong class="name">LACY ROSTYAK</strong> is a conservatory-trained concert violinist featuring collaborations alongside Shania Twain, Deadmau5 and Dua Lipa.',
      hi: '<strong class="name">LACY ROSTYAK</strong> संगीत संस्थान से प्रशिक्षित कॉन्सर्ट वायलिन वादक हैं, जिन्होंने शेनिया ट्वेन, Deadmau5 और डुआ लीपा जैसे कलाकारों के साथ काम किया है।',
    },
    "bio.john": {
      en: '<strong class="name">JOHN MASON</strong> is a session bass player and has toured with Darius Rucker for 18 years.',
      hi: '<strong class="name">JOHN MASON</strong> सेशन बास वादक हैं और उन्होंने 18 वर्षों तक डेरियस रकर के साथ संगीत दौरों पर प्रदर्शन किया है।',
    },
    "bio.joe": {
      en: '<strong class="name">JOE TRAVERS</strong> plays drums and won a Grammy for live performance with the Zappa Band. He also toured with Joe Satriani and Duran Duran.',
      hi: '<strong class="name">JOE TRAVERS</strong> ड्रम बजाते हैं और ज़ैपा बैंड के साथ लाइव प्रस्तुति के लिए ग्रैमी पुरस्कार जीत चुके हैं। उन्होंने जो सैट्रियानी और ड्यूरन ड्यूरन के साथ भी संगीत दौरों पर प्रदर्शन किया है।',
    },
    "bio.jeff": {
      en: '<strong class="name">JEFF KITE</strong> is a producer, guitar and keyboard player who tours with The Voidz (Julian Casablanca) and Cigarettes After Sex.',
      hi: '<strong class="name">JEFF KITE</strong> संगीत निर्माता, गिटार और कीबोर्ड वादक हैं, जो The Voidz (जूलियन कैसाब्लांका) और Cigarettes After Sex के साथ संगीत दौरों पर प्रदर्शन करते हैं।',
    },
    "tracks.heading": {
      en: "Track List Stories",
      hi: "गानों के पीछे की कहानियाँ",
    },
    "track.sunrise.title": { en: "Sunrise-", hi: "सनराइज़-" },
    "track.sunrise.body": {
      en: "My parents were raised in an ashram, a spiritual community in southern india, founded by Sri Aurobindo and Mira Alfassa, also known as The Mother. They wrote volumes on the nature of man, evolution of consciousness, integral yoga, and spiritual life. One of the seminal works is called 'The Life Divine' which I've always been drawn to. My folks later immigrated to Chicago, where my brother and I were born and raised. I was given the name Uday, by the ashram's caretaker, which in Sanskrit translates to sunrise.",
      hi: "मेरे माता-पिता दक्षिण भारत के एक आश्रम में पले-बढ़े। इस आध्यात्मिक समुदाय की स्थापना श्री अरविंद और मीरा अल्फ़ासा ने की थी, जिन्हें श्रीमाँ भी कहा जाता है। उन्होंने मानव स्वभाव, चेतना के विकास, पूर्ण योग और आध्यात्मिक जीवन पर अनेक ग्रंथ लिखे। उनकी प्रमुख कृतियों में से एक ‘द लाइफ़ डिवाइन’ है, जिसकी ओर मेरा हमेशा आकर्षण रहा है। बाद में मेरे माता-पिता शिकागो जा बसे, जहाँ मेरा और मेरे भाई का जन्म हुआ और हम पले-बढ़े। आश्रम के देखभाल करने वाले ने मेरा नाम उदय रखा, जिसका संस्कृत में अर्थ सूर्योदय है।",
    },
    "track.weAreThrough.title": { en: "We Are Through-", hi: "वी आर थ्रू-" },
    "track.weAreThrough.body": {
      en: "I was diagnosed with bipolar II twenty years ago, and later developed a substance use disorder. After treatments and relapses, I have tried and failed my way to a clean healthy daily life. They are both progressive illnesses, that is, things tend to get worse over time — if you don't get better first. I came to characterize my addiction as the manifestation of a toxic relationship. Starts good, ends bad, and ultimately a radioactive way to cope. I can't quite compare the experience to anything else — the chaos and destruction of being brought to your knees by a drug. I wrote this to remind myself of the nature of the beast, who patiently waits at the door.",
      hi: "बीस साल पहले मुझे बाइपोलर II विकार होने का पता चला और बाद में मुझे नशीले पदार्थों के सेवन का विकार भी हो गया। कई बार इलाज कराने और दोबारा नशे की ओर लौटने के बाद, कोशिशों और नाकामियों से गुज़रते हुए मैंने नशामुक्त और स्वस्थ रोज़मर्रा की ज़िंदगी की राह पाई है। ये दोनों ऐसी बीमारियाँ हैं जो समय के साथ बढ़ती हैं, यानी अगर पहले सुधार न हो, तो हालात और बिगड़ते जाते हैं। मैं अपनी लत को एक ज़हरीले रिश्ते की तरह देखने लगा। शुरुआत अच्छी होती है, अंत बुरा, और आख़िरकार यह मुश्किलों से निपटने का ऐसा तरीका बन जाता है जो रेडियोधर्मी विकिरण जितना विनाशकारी है। इस अनुभव की तुलना किसी और चीज़ से करना मुश्किल है: एक नशीले पदार्थ के आगे बेबस हो जाने की अराजकता और तबाही। मैंने यह गीत ख़ुद को उस राक्षस की फ़ितरत याद दिलाने के लिए लिखा, जो धैर्य से दरवाज़े पर इंतज़ार करता रहता है।",
    },
    "track.free.title": { en: "Free-", hi: "फ़्री-" },
    "track.free.body": {
      en: "My many experiences with depression have more in common than apart, characterized largely by an absolute eradication of my own will — to move, think, feel, or consider a future. That which you need most in the moment, is exactly what is not available. There is no ability to recognize a way forward, much less any point. I have noticed however, this too does pass. And what lies on the other side, once the pain becomes your ally, may actually be worth the walk.",
      hi: "अवसाद के मेरे कई अनुभवों में फ़र्क़ कम और समानताएँ ज़्यादा रही हैं। उनमें सबसे प्रमुख है मेरी अपनी इच्छा-शक्ति का पूरी तरह मिट जाना: हिलने-डुलने, सोचने, महसूस करने या भविष्य के बारे में विचार करने की इच्छा तक नहीं रहती। उस पल जिस चीज़ की सबसे ज़्यादा ज़रूरत होती है, वही उपलब्ध नहीं होती। आगे का रास्ता दिखाई नहीं देता, उस पर चलने का कोई मक़सद नज़र आना तो दूर की बात है। फिर भी मैंने देखा है कि यह दौर भी गुज़र जाता है। और जब दर्द आपका साथी बन जाता है, तो उसके पार जो मिलता है, वह शायद इस सफ़र को सार्थक बना दे।",
    },
    "track.awake.title": { en: "Awake-", hi: "अवेक-" },
    "track.awake.body": {
      en: "It is said the final step of recovery is a spiritual awakening. I am looking forward to that moment. Truly on the edge of my seat.",
      hi: "कहा जाता है कि नशे की लत से उबरने का अंतिम चरण आध्यात्मिक जागृति है। मुझे उस पल का इंतज़ार है। सचमुच, बड़ी बेसब्री से।",
    },
    "track.hardWayHome.title": { en: "Hard Way Home-", hi: "हार्ड वे होम-" },
    "track.hardWayHome.body": {
      en: "I met Baker in treatment, we happened to cross over on both of our stays. He suffered intense early age trauma, and grew up in an environment of drug abuse. Baker regularly cut school in favor of the skate park, and on certain occasions, a jail cell. After a long journey, he is living a clean life for the first time. He likes to write poetry as his creative outlet, and provided these lyrics for me, as a record of his struggle.",
      hi: "बेकर से मेरी मुलाक़ात इलाज के दौरान हुई। हम दोनों दो बार इलाज के लिए वहाँ रहे और दोनों बार कुछ समय एक साथ बिताया। उन्होंने बहुत कम उम्र में गहरा आघात सहा और नशीले पदार्थों के दुरुपयोग वाले माहौल में पले-बढ़े। बेकर अक्सर स्कूल से ग़ायब होकर स्केट पार्क जाते थे और कभी-कभी जेल की कोठरी तक पहुँच जाते थे। एक लंबे सफ़र के बाद वे पहली बार नशामुक्त जीवन जी रहे हैं। अपनी रचनात्मकता को अभिव्यक्त करने के लिए उन्हें कविता लिखना पसंद है। उन्होंने अपने संघर्ष के दस्तावेज़ के तौर पर मुझे ये गीत के बोल दिए।",
    },
    "track.lindaLee.title": { en: "Linda Lee-", hi: "लिंडा ली-" },
    "track.lindaLee.body": {
      en: "My first experience with tragedy and loss was in high school. One of my best friends was out driving late at night with his mother, a vibrant and caring single mom of two. They got into a car crash, which she did not survive. It is one of those moments that still occurs in slow motion for me, with profound emotion, and gut wrenching to this day. I wrote the song when I was 18. It is dedicated to the incredibly loving memory of Linda Lee Lawrence.",
      hi: "त्रासदी और किसी अपने को खोने का मेरा पहला अनुभव हाई स्कूल में हुआ। मेरे सबसे क़रीबी दोस्तों में से एक देर रात अपनी माँ के साथ कार में जा रहा था। वे दो बच्चों की अकेले परवरिश करने वाली एक ज़िंदादिल और स्नेही माँ थीं। उनकी कार दुर्घटनाग्रस्त हो गई और उनकी माँ की जान चली गई। यह उन पलों में से है जो आज भी मेरी यादों में धीमी गति से घटते हैं, गहरी भावनाएँ जगाते हैं और मन को झकझोर देते हैं। मैंने यह गीत 18 साल की उम्र में लिखा था। यह लिंडा ली लॉरेंस की स्नेहभरी स्मृति को समर्पित है।",
    },
    "track.closeYourEyes.title": {
      en: "Close Your Eyes-",
      hi: "क्लोज़ योर आइज़-",
    },
    "track.closeYourEyes.body": {
      en: "I have a tight group of friends from growing up together. One of them is named Scott, a loving father of three, and an avid enthusiast of the Chicago Cubs and early 90's hip hop. After a high conflict divorce, job loss and subsequent battles with intense depression, Scott took his life. It was Thanksgiving day, just hours after we all were together with him. It is a very painful pill to swallow, in part, as it happened on our watch. The song is called 'close your eyes' — I would like to say it's a celebration of Scott, but in truth, it is an expression of pain and absence.",
      hi: "मेरे बचपन के दोस्तों का एक बहुत क़रीबी समूह है। उनमें से एक का नाम स्कॉट था। वह तीन बच्चों का स्नेही पिता था और शिकागो कब्स व 90 के दशक की शुरुआत के हिप-हॉप का बड़ा प्रशंसक था। बेहद विवादपूर्ण तलाक़, नौकरी छूटने और उसके बाद गंभीर अवसाद से जूझने के बाद स्कॉट ने अपनी जान ले ली। वह थैंक्सगिविंग का दिन था, और उससे कुछ ही घंटे पहले हम सब उसके साथ थे। इसे स्वीकार करना बहुत दर्दनाक है, कुछ हद तक इसलिए भी कि हमारे उसके जीवन में मौजूद रहते हुए यह हुआ। इस गीत का नाम ‘Close Your Eyes’ है। मैं कहना चाहूँगा कि यह स्कॉट के जीवन का उत्सव है, लेकिन सच में यह दर्द और उसके न होने की कमी की अभिव्यक्ति है।",
    },
    "track.hisLoveIsKind.title": {
      en: "His Love is Kind-",
      hi: "हिज़ लव इज़ काइन्ड-",
    },
    "track.hisLoveIsKind.body": {
      en: "My best friend from childhood is named Linda. We grew up together on the same street, would constantly walk around the mall, and talk on the phone even after we'd just been hanging out doing nothing. As we moved through high school and college, and she formed relationships with guys that I felt to be under-qualified for the position, she knew where I stood. Then she met Zac, her now husband, and the father of their two boys. He and I always got along great, several shared interests, particularly we both love Linda. Zac has always been kind, friendly, authentic; and extremely hospitable. We wrote this one for him. He, even while battling ALS, is the most courageous guy I know.",
      hi: "बचपन की मेरी सबसे अच्छी दोस्त का नाम लिंडा है। हम एक ही गली में पले-बढ़े, अक्सर मॉल में घूमते रहते थे और साथ यूँ ही वक़्त बिताकर लौटने के बाद भी फ़ोन पर बातें करते थे। हाई स्कूल और कॉलेज के दौरान जब उसने ऐसे लड़कों से रिश्ते बनाए जिन्हें मैं उसके लायक़ नहीं समझता था, तो वह मेरी राय जानती थी। फिर उसकी मुलाक़ात ज़ैक से हुई, जो अब उसके पति और उनके दो बेटों के पिता हैं। मेरी और ज़ैक की हमेशा ख़ूब बनी। हमारी कई रुचियाँ एक जैसी हैं, ख़ासकर यह कि हम दोनों लिंडा से प्यार करते हैं। ज़ैक हमेशा दयालु, मिलनसार, सच्चे और बेहद मेहमाननवाज़ रहे हैं। हमने यह गीत उनके लिए लिखा। ALS से जूझते हुए भी वे उन सभी लोगों में सबसे साहसी हैं जिन्हें मैं जानता हूँ।",
    },
    "film.intro": {
      en: "A feature documentary detailing the recording sessions, song backstories, and interview footage will be out on Apple TV on January 18. The film was produced by Joseph Garner (Joker, Joker 2) and directed by Meliek Gaynor.",
      hi: "रिकॉर्डिंग सत्रों, गानों के पीछे की कहानियों और साक्षात्कारों के फ़ुटेज को विस्तार से पेश करने वाली एक फ़ीचर डॉक्यूमेंटरी फ़िल्म 18 जनवरी को Apple TV पर रिलीज़ होगी। फ़िल्म का निर्माण जोसेफ़ गार्नर (Joker, Joker 2) ने किया है और निर्देशन मलीक गेनर ने किया है।",
    },
    "film.logline": {
      en: "<em>Logline</em>: Two addicts meet in treatment, start writing music together, and record an album to explore the roots of pain and healing.",
      hi: "<em>कथासार</em>: नशे की लत से जूझ रहे दो लोग इलाज के दौरान मिलते हैं, साथ में संगीत रचना शुरू करते हैं और दर्द व उससे उबरने की प्रक्रिया की जड़ों को समझने के लिए एक एल्बम रिकॉर्ड करते हैं।",
    },
  };

  function stripTags(s) {
    return String(s).replace(/<[^>]*>/g, "");
  }

  function t(key, lang) {
    var row = WINDSONG_I18N[key];
    if (!row) return "";
    return row[lang] || row.en || "";
  }

  function applyI18n(lang) {
    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "hi" ? "hi" : "en");
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var attr = el.getAttribute("data-i18n-attr");
      if (!key || !WINDSONG_I18N[key]) return;
      var val = t(key, lang);
      if (attr) {
        el.setAttribute(attr, stripTags(val));
      } else {
        el.innerHTML = val;
      }
    });

    document.title = t(
      root.getAttribute("data-page-title") || "page.title",
      lang,
    );

    refreshLangToggleChrome(lang);

    refreshMenuChrome(lang);
  }

  function refreshLangToggleChrome(lang) {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    var next = lang === "en" ? "hi" : "en";
    var key = next === "hi" ? "ui.langSwitchToHi" : "ui.langSwitchToEn";
    var label = t(key, lang);
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", stripTags(label));
  }

  function refreshMenuChrome(lang) {
    var btn = document.getElementById("menu-toggle");
    if (!btn) return;
    var key =
      btn.getAttribute("aria-expanded") === "true"
        ? "ui.menuClose"
        : "ui.menuOpen";
    btn.setAttribute("aria-label", t(key, lang));
  }

  function init() {
    var root = document.documentElement;
    var lang = root.getAttribute("data-lang") === "hi" ? "hi" : "en";
    applyI18n(lang);

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        var cur = root.getAttribute("data-lang") === "hi" ? "hi" : "en";
        applyI18n(cur === "en" ? "hi" : "en");
      });
    }

    var menuToggle = document.getElementById("menu-toggle");
    var siteNavLinks = document.getElementById("site-nav-links");
    if (menuToggle && siteNavLinks) {
      function setMenuOpen(isOpen) {
        menuToggle.classList.toggle("is-open", isOpen);
        siteNavLinks.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        refreshMenuChrome(root.getAttribute("data-lang"));
      }

      menuToggle.addEventListener("click", function () {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
      });
      siteNavLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuOpen(false);
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
