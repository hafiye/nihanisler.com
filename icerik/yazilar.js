// =====================================================================
//  YAZILAR SAYFASI
//  section: 'devlog' ya da 'essay' (Denemeler)
//  Bir yazı iki dilliyse hem tr hem en vardır; tek dilliyse only: 'tr' / 'en' yazılır.
//  body içindeki her öğe:
//    `metin`                      → paragraf (<a>, <em> gibi HTML kullanılabilir)
//    { h: `başlık` }              → ara başlık
//    { q: `alıntı` }              → alıntı bloğu (şiirlerde satırları \n ile ayır)
//    { img: 'yol', alt: `açıklama` } → görsel
//    { refs: [ `kaynak`, ... ] }  → kaynakça
// =====================================================================
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

window.POSTS = [
  // ------------------------------------------------------------------ DEVLOG
  // Türkçeler Nian'ın kendi çevirileri (Drive'daki devlog belgeleri).
  {
    slug: 'page-splitter', section: 'devlog', date: '2026-11-29', game: "Witch's Binder",
    cover: 'assets/devlog/page-splitter.png',
    en: {
      title: `How do you fit a 180,000-word book into ten pages?`,
      excerpt: `Every book in the game is a real book. Meet the Page Splitter, the little Unity tool that turns them into ten pages each.`,
      body: [
        `Every book in Witch's Binder is a real book. The pages you pick up off the witch's floor come from old books that are now in the public domain: grimoires, herbals, dream dictionaries, books on tea-leaf reading, palmistry, the language of flowers… Most of them come from ${a('https://www.gutenberg.org/', 'Project Gutenberg')}, and some from the ${a('https://archive.org/', 'Internet Archive')}. (They're the heroes who make our cultural heritage accessible to all of us, and I really admire their labour of love.)`,
        `The trouble is that a real book is huge. The History of Magic by Éliphas Lévi, for example, is 180,000 words long. A book in the game is a front cover, a title page, nine pages of text and a back cover. So for every book I have to pick a piece of it that's short enough to fit, still reads as part of a real book, and is nice to read when you zoom in on a page.`,
        `Doing that by hand for 40 books was going to be painful, especially since each book has its own font, and so a different word limit per page. So I used Claude to make a small Unity tool for it. It is called the Page Splitter, and looks like this:`,
        { img: 'assets/devlog/page-splitter.png', alt: `The Page Splitter tool: a list of books on the left, The History of Magic split into coloured pages in the middle, and the book's settings and page previews on the right` },
        { h: `How it works` },
        `On the left is the list of books, Book001 to Book041. I download each one as a text file and keep its illustrations in a zip next to it.`,
        `In the middle is the whole book, paragraph by paragraph. I read and read until I find a good starting point, usually somewhere that doesn't open in the middle of a thought, and press the ▶ next to that paragraph. From there the tool splits the text into pages and colours each page differently, so I can see exactly where page 2 ends and page 3 begins.`,
        `On the right are the settings for the book: title, author, category, font, ink colour, how the page numbers look and where they go, difficulty, and whether the book is damaged. These matter more than they look. In the game, the pages of one book all share the same paper, size, border, ink and font, and that's how you tell which pages belong together. So these settings are the puzzle.`,
        `Under the settings there's a word count for every page, with buttons to move a page's end by a word or a sentence. When a page is too full the tool warns me that the text won't fit. At the bottom are small previews of how the pages will actually look in the game.`,
        { h: `Illustrations` },
        `If one of the book's illustrations falls onto a page, I can tick "use this image" and it goes onto that page. In the screenshot, the pentagram from The History of Magic lands on page 6. Pages with pictures turned out to be some of the most fun to find on the floor, because you can spot them from across the room but usually don't associate them with the rest of the book if the other pages are just text.`,
        { h: `How do I choose?` },
        `What I look for in a passage is whether it gives a glimpse into the essence of the book. More than half the time, I pick passages from the introduction, because that's usually where the author explains what they're about to tell us. But sometimes I keep reading and find a part that's a perfect example of the rest of the book.`,
        `The truth of the matter is that I wanted to make you wonder. These books aren't very popular anymore and only a few people read them, but they're weird and beautiful. So if I can make you want to peek into this bizarre corner of history, that feels like a little win to me :)`,
      ],
    },
    tr: {
      title: `180.000 kelimelik bir kitap 10 sayfaya nasıl sığdırılır?`,
      excerpt: `Witch's Binder'daki her kitap gerçek bir kitap. Peki 180.000 kelimelik bir kitap 9 sayfaya nasıl sığar?`,
      body: [
        `Witch's Binder'daki her kitap gerçek bir kitap. Yani cadının odasındaki zeminden topladığımız sayfaların her biri artık telifi düşmüş eserlerden: büyü kitabı mı dersin, rüya tabirleri sözlüğü mü, çay yaprağı falı mı, çiçeklerin gizli dili mi... Çoğunu ${a('https://www.gutenberg.org/', 'Project Gutenberg')}'den, bir kısmını da ${a('https://archive.org/', 'Internet Archive')}'dan aldım. (Kültürel mirası hepimiz için erişilebilir kılan kahramanlar kendileri, büyük bir tutkuyla sürdürdükleri emeğe hayranlığımı belirtmeden geçmeyeyim.)`,
        `Sorun şu ki, gerçek kitaplarda epey bir yazı oluyor :D Mesela Éliphas Lévi'nin Büyünün Tarihi kitabı 180.000 kelime. Oyundaki kitaplarsa ön kapak, arka kapak ve iç kapağı çıkarınca topu topu 9 sayfa. Yani her kitap için bu aralığa sığacak, ama gerçek kitap hissi de verecek ve sayfalara yakınlaştırdığınızda okuması keyif verecek şekilde bir pasaj seçmem lazım.`,
        `Bunu 40 kitap için elle yapmak acı verici bir deneyim olacak gibi duruyordu, özellikle de her kitabın kendi fontu varken ve dolayısıyla sayfa başına kelime sınırı fonta göre değişiyorken. Ben de Claude'a ufak bir Unity tool'u yazdırdım. Adı Page Splitter, ve şöyle görünüyor:`,
        { img: 'assets/devlog/page-splitter.png', alt: `Page Splitter: solda kitap listesi, ortada renkli sayfalara bölünmüş Büyünün Tarihi, sağda kitabın ayarları ve sayfa önizlemeleri` },
        { h: `Çalışma mantığı` },
        `Solda kitap listesi var, Book001'den Book0041'e. Her birini metin dosyası olarak indirip illüstrasyonları da zipleyerek yanına koydum.`,
        `Orta kısımda seçtiğim kitabın tamamı açılıyor, paragraf paragraf. Başlamak için güzel bir nokta olduğunu düşündüğüm bir yer bulana kadar okuyorum da okuyorum, bulunca da paragrafın yanındaki ▶ butonuna basıyorum. Bu tool metni oradan itibaren sayfalara ayırıyor ve her bir sayfaya denk gelen kısmı ayrı bir renge boyuyor, böylece hangi sayfanın nerede başlayıp nerede bittiğini görebiliyorum.`,
        `Sağda da kitabın ayarları var: başlığı, yazarı, kategorisi, fontu, mürekkep rengi, sayfa numaralarının nasıl verileceği, zorluk seviyesi ve kitabın hasarlı olup olmadığı. Bunlar işin en önemli kısmı, çünkü oyunu oyun yapan yer burası.`,
        `Ayarların alt tarafında da her sayfa için bir kelime sayısı barı var, oradaki butonlarla sayfanın sonundan kelime ve cümle eksiltme ya da ekleme yapabiliyorum. Metin sayfaya sığmayınca beni uyarıyor. Altında da sayfaların oyunda nasıl görüneceğinin önizlemesi var.`,
        { h: `İllüstrasyonlar` },
        `Eğer kitabın seçtiğim pasajına bir illüstrasyon denk gelmişse "bu görseli kullan" tikini işaretleyebiliyorum, o zaman o da sayfada yerini alıyor. Mesela yukarıdaki ekran görüntüsünde Büyünün Tarihi'ndeki pentagram sayfa 6'ya denk geliyor. Bu illüstrasyonlar oyuna tahmin ettiğimden güzel bir tat kattı, çünkü yerde resimli sayfaları bulmak çok kolay oluyor ama genelde oyuncular o kitabın diğer sayfaları sadece yazıysa o resimli sayfayı o kitapla ilişkilendirmiyorlar.`,
        { h: `Neye göre seçiyorum` },
        `Bir pasajda aradığım şey, o kitabın özüne dair bir fikir vermesi aslında. Yarısından fazlasında giriş bölümünden pasajlar seçtim, çünkü genelde yazar orada bize ne anlatacağını açıklıyor oluyor. Ama bazen de okumaya devam ettim ve kitabın geri kalanına dair güzel bir örnek oluşturabilecek bir kısım bulmaya çalıştım.`,
        `Yani işin özü, sizi merak ettirmek istedim. Bu kitaplar artık pek revaçta değil, çok az insan okuyor bunları ama aslında çok tuhaf ve güzeller. O yüzden tarihin bu enteresan köşesine bakasınızı getirebilirsem ne mutlu bana :)`,
      ],
    },
  },
  {
    slug: 'pass-the-collage-started', section: 'devlog', date: '2026-11-29', game: 'Pass the Collage',
    cover: 'assets/games/pass-the-collage/ss2.jpg',
    en: {
      title: `How Pass the Collage started`,
      excerpt: `Museum archives, an instrument case lid, an old book binding and a college diploma: how a collage game got made out of collage pieces.`,
      body: [
        `Hello hello!`,
        `I want to tell you how I started to make this game. I was wandering through museum archives, looking at old artworks, and I kept thinking "ooh, that would make a great collage piece." Then it became "I wish there was a game like this." And then: "Well, if there isn't one, I'll just make it myself."`,
        `So I dove into the Smithsonian's archives. Wandering around and collecting every picture that caught my eye was honestly so much fun. I also saw some very strange things. If you knew how many inappropriate things the past few centuries left behind, you'd lose your mind.`,
        `Anyway, then it was time for the interface. I drew a few things, but my drawing skills are limited to begin with, and next to these gorgeous artworks my drawings just... no. This wasn't going to work. So I went hunting in the archives again, this time for things I could turn into UI. The desk in the background is the lid of an instrument case. The sidebar strip is an old book binding. The theme paper is the empty space at the bottom of a sketchbook page...`,
        `I even made the logo that way. A collage game without a collage logo would be a shame, right? "Pass" comes from a ticket, and "Collage" comes from a college diploma, with the "a" put on top of an "e".`,
        { img: 'assets/devlog/pass-ticket.jpg', alt: `A pink officials' pass from the 1958 Monterey Jazz Festival, with PASS printed in big letters across it` },
        `Also, I'm not just saying this because my partner Emre made it, but the music turned out really, really beautiful. I'm so scared that no one will buy the game and the music will never reach anyone :(`,
        `So yeah, that's where we are. The demo is opening very soon, and when it does, I'll send you these feelings as a collage too hehe.`,
      ],
    },
    tr: {
      title: `Pass the Collage nasıl başladı?`,
      excerpt: `Bu oyun, müzelerin arşivinde gezerken eserlere bakıp "uu bundan güzel kolaj parçası olur" diye düşünmemle başladı.`,
      body: [
        `Merhaba!`,
        `Bu oyun, benim müzelerin arşivinde gezerken eserlere bakıp "uu bundan güzel kolaj parçası olur" diye düşünmemle başladı, sonra "keşke böyle bi oyun olsa" diye düşündüm, sonra dedim ki "e madem yok ben yapayım o zaman".`,
        `Smithsonian'ın arşivlerine daldım, çok keyifli bi süreçti benim için arşivlerde gezip beğendiğim, ilginç gelen görselleri toplamak, kendimi küratör gibi hissettim :D Çok garip şeyler de gördüm, geçtiğimiz yüzyıllara ait ne kadar çok uygunsuz şey (ırkçı ve mizojen yani) olduğunu görseniz aklınız çıkar.`,
        `Neyse sonra sıra arayüze geldi, birkaç şey çizdim. Ama şöyle bir durum var ki, benim çizim yeteneğim zaten kısıtlı, bir de bu muhteşem eserlerle yanyana durunca... dedim yok, bu böyle olmayacak, bu sefer de arşivlerde UI için kullanabileceğim görsel avına çıktım. Mesela arka plandaki masa bir enstrümanın kılıfının kapağından. Yan barın şeridi eski bir kitap cildinden, tema kağıdı bir eskiz sayfasının altındaki boşluktan…`,
        `Hatta oyunun logosunu bile öyle yaptım. Zaten kolaj oyununun logosunu kolajla yapmamak ayıp olurdu bence. Pass yazısı bir biletten, Collage yazısınıysa bir College diplomasında e'nin yerine a koyarak yaptım.`,
        { img: 'assets/devlog/pass-ticket.jpg', alt: `1958 Monterey Caz Festivali'nden, üzerinde kocaman harflerle PASS yazan pembe bir görevli kartı` },
        `Bu arada partnerim Emre yaptı diye demiyorum ama oyunun müzikleri gerçekten çok güzel oldu, oyun hiç satmayacak da yaptığı müzikler kimseye ulaşmayacak diye çok korkuyorum :(`,
        `Neyse böyle işte, çok yakın bi zamanda demoyu açacağım, o zaman bu hislerimi kolaj olarak da gönderirim hehe.`,
      ],
    },
  },
  {
    slug: 'picking-the-rugs', section: 'devlog', date: '2026-11', game: "Witch's Binder",
    cover: 'assets/devlog/rugs/rugs-01-t.jpg',
    en: {
      title: `Picking the rugs (with help from my cat)`,
      excerpt: `The witch's room is mostly floor. A plain wooden floor looked empty, so I wanted rugs.`,
      body: [
        `The witch's room is mostly floor. Hundreds of pages are scattered across it, whatever is under them shows on every screen of the game. A plain wooden floor looked empty, so I wanted rugs. (Also, I really love Anatolian rugs.)`,
        { h: `A stash of paper rugs` },
        `For a few years now I've been cutting rugs out of old magazines and saving them. I use them in collages, or I just keep them because I might make something with them one day, who knows? So when the witch needed rugs, I already had a whole pile within reach, and I spread them all out on, well, a rug :D`,
        `Kirke, being a cat of refined taste, came over right away to help. (Also, her name comes from Circe, the witch from Greek myth! Helping out with a witch game was her destiny, obviously.)`,
        { img: 'assets/devlog/rugs/rugs-01.jpg', alt: `Nian spreading paper rugs cut from magazines on a rug, while Kirke the cat walks over them` },
        `While choosing, I kept asking two things:`,
        { li: `Will these colours bring some life into the witch's room?` },
        { li: `Will I go blind trying to draw this?` },
        `Some of them are unbelievably detailed. Almost all of them are hand-woven, and looking at them closely, it really hit me to imagine the work that went into every one.`,
        `So here's my final two:`,
        { img: 'assets/devlog/rugs/rugs-02.jpg', alt: `The two chosen paper rugs on a cutting mat, next to a pair of scissors` },
        `And this is how I painted them for the game:`,
        { img: 'assets/devlog/rugs/rugs-03.jpg', alt: `The two rugs as painted for the game` },
      ],
    },
    tr: {
      title: `Kilim seçiyorum (kedim de yardım ediyor)`,
      excerpt: `Cadının odasında ekranın büyük kısmı zemin. Düz parke boş göründü gözüme, o yüzden kilim olmalı diye düşündüm.`,
      body: [
        `Cadının odasında ekranın büyük kısmı zemin. Üstüne dağılmış yüzlerce sayfa var, altında ne olduğu da oyunun her anında görünüyor. Düz parke boş göründü gözüme, o yüzden kilim olmalı diye düşündüm. (Bir de Anadolu kilimlerine bayıldığım için.)`,
        { h: `Kağıttan kilim yığını` },
        `Birkaç yıldır eski dergilerden halı ve kilim kesip saklıyorum. Bazen kolaj yaparken kullanıyorum, bir de işte belki bir gün bir şey yaparım bunlarla diye, ne bileyim. O yüzden cadıya kilim lazım olunca çıkardım elimin altındakileri, yaydım kilimin üstüne :D`,
        `Kirke de zevk sahibi bir kedi olduğu için hemen yardıma koştu sağ olsun (Bu arada adı Yunan mitolojisindeki cadı Circe'den geliyor! Yani cadı oyununa yardım etmek onun kaderinde varmış zaten.)`,
        { img: 'assets/devlog/rugs/rugs-01.jpg', alt: `Nian dergilerden kesilmiş kağıt kilimleri bir kilimin üstüne yayıyor, Kirke de üstlerinde geziyor` },
        `Seçerken iki şeyi sorup durdum:`,
        { li: `Bu renkler cadının odasına bir canlılık katacak mı?` },
        { li: `Bunu çizerken kör olur muyum?` },
        `Bazıları o kadar detaylıydı ki! Neredeyse tamamı el dokuması ve hepsini tek tek inceleyip arkalarındaki emeğin büyüklüğünü hayal edince aklım çıktı.`,
        `Sonuç olarak bu ikisini seçtim:`,
        { img: 'assets/devlog/rugs/rugs-02.jpg', alt: `Seçilen iki kağıt kilim, kesim matının üstünde, yanında bir makas` },
        `Bu da oyun için çizdiğim halleri:`,
        { img: 'assets/devlog/rugs/rugs-03.jpg', alt: `İki kilimin oyun için çizilmiş halleri` },
      ],
    },
  },
  {
    slug: 'demo-is-out', section: 'devlog', date: '2026-11-19', game: "Witch's Binder",
    cover: 'assets/games/witchs-binder/ss2.jpg',
    en: {
      title: `Demo is out!`,
      excerpt: `The Witch's Binder demo is live on Steam: all 400 pages are there, and it ends after you bind 6 books.`,
      body: [
        `Yayy, I released the demo!`,
        `After overthinking what I should present as a demo, I decided to show all the material but end the demo at a certain point. You know, if I gave you 60 pages instead of 400 to tidy up, it would be pretty easy and boring. So there are still 400 pages, but the demo ends after you bind 6 books.`,
        `Sooo, technically, after finishing 6 books, you could restart the demo and finish another 6, then another, until you complete all of them... If you're that enthusiastic, go for it ^^ I'll be thinking "they must've really enjoyed the game! Hehehe" &lt;3`,
        `I'm excited to hear what you think, so I'll appreciate every comment and discussion.`,
        `Also, I tried to add as many accessibility options as I could, but testing them was a bit tricky, so if you use any of them, your feedback will be very valuable to me.`,
        `glhf &lt;3`,
        a('https://store.steampowered.com/app/5558420/', 'Play the free demo on Steam'),
      ],
    },
    tr: {
      title: `Demo çıktı!`,
      excerpt: `400 sayfa da oyunda ama 6 kitabı bir araya getirince demo bitiyor.`,
      body: [
        `Oleeey demoyu yayınladım!`,
        `Demoda ne göstersem diye epey bir kafa patlattıktan oyundaki her şeyi gösterip, oynanışı belli bir yerde sonlandırmanın mantıklı olduğuna kanaat getirdim, çünkü size 400 sayfa yerine 60 sayfa gösterip "hadi bunları bir araya getirin" desem çok kolay ve sıkıcı olacaktı. O yüzden 400 sayfa da oyunda ama 6 kitabı bir araya getirince demo bitiyor.`,
        `Yani, teknik olarak 6 kitabı tamamladıktan sonra demoyu baştan başlatıp başka bir 6lı tamamlayabilirsiniz, sonra bir 6lı daha... Böyle böyle oyunu bitirebilirsiniz yani. Ama o kadar azimliyseniz helal olsun diye düşündüm. "Demek ki oyuna bayılmış ya hehehe" diye düşünüp mutlu olacağım ben kendi kendime &lt;3`,
        `Ne düşündüğünüzü duymayı iple çekiyorum, o yüzden her bir yorum çok makbule geçer.`,
        `Bir de, elimden geldiğince erişilebilirlik seçeneği eklemeye çalıştım ama onların testini yapmak biraz çetrefilli oldu, o yüzden erişilebilirlik seçenekleriyle oynuyorsanız geri bildirimleriniz benim için çok kıymetli.`,
        `Demo size emanet!`,
        a('https://store.steampowered.com/app/5558420/', "Ücretsiz demoyu Steam'de oyna"),
      ],
    },
  },
  {
    slug: 'a-very-proud-hello', section: 'devlog', date: '2026-11-11', game: "Witch's Binder",
    cover: 'assets/devlog/proud-hello-01.jpg',
    en: {
      title: `I Made a Game by Myself! (A Very Proud Hello)`,
      excerpt: `My first solo-dev adventure: how Witch's Binder started, and the people who helped along the way.`,
      body: [
        `Hello Steam Community!`,
        `I'm Nian and this is my first solo-dev adventure ^^ After working with super talented teams for years, doing everything on my own this time has made me feel both free and talentless :D`,
        `It started with a simple wish, while I was playing Librarian: Tidy up the Arcane Library and organizing all those books of magic, I thought "Aah this is amazing! I wish I could read these books!". So I decided to make one, with real books, thanks to the amazing archives of ${a('https://www.gutenberg.org/', 'Project Gutenberg')} and ${a('https://publicdomainreview.org/', 'The Public Domain Review')}.`,
        `I thought reading books would take up most of my time during the development process, but it turns out my reading speed was way faster than my drawing speed. As a result, I did a lot of drawing, and it took a toll on my spinal health, but zero regrets. I made a game by myself! I'm a solo-dev! How cool is that? Look how proud I am!`,
        { img: 'assets/devlog/proud-hello-01.jpg', alt: `Nian giving a thumbs up at the desk, wearing a neck brace, with the game running on the monitors behind` },
        `Even though I developed it solo, I was not alone: Emre Akdeniz wrote the music and designed the sound (I'm so lucky to have a musician/audio programmer boyfriend, because it's apparently the only thing I can't do on my own 😎), Deniz Polat gave the witch her voice, and Eser Kaya tested it more times than anyone should have to. Also, my mother was there for me when I said "I'm gonna do my own thing from now on." Having her believe in me, even when she has no clue what I'm doing, is a kind of support I know not everyone has.`,
        `Anyway, virtual hugs and kisses if you made it this far in my totally unnecessary but heartfelt announcement. I was planning to show you some before/after screenshots, but I guess I felt like talking ^^ So see you next time!`,
      ],
    },
    tr: {
      title: `Tek başıma oyun yaptım!`,
      excerpt: `Ben Nian ve bu benim ilk solo-dev maceram ^^`,
      body: [
        `Selamlar Steam Ahalisi!`,
        `Ben Nian ve bu benim ilk solo-dev maceram ^^ Yıllarca aşırı yetenekli insanlarla çalıştıktan sonra tek başıma oyun yapmak bana hem özgür, hem de yetenek yoksunu gibi hissettirdi :D`,
        `Her şey Librarian: Tidy Up the Arcane Library oynayıp büyü kitaplarını dizerken "offf çok iyi! Keşke bi de bu kitapları okuyabilsem!" dememle başladı. Ben de yapayım madem böylesini dedim, hem de gerçek kitaplar kullanarak - ${a('https://www.gutenberg.org/', 'Project Gutenberg')} ve ${a('https://publicdomainreview.org/', 'The Public Domain Review')}'un muhteşem arşivleri sağ olsun.`,
        `Geliştirme sürecinde en çok vaktimi kitapları okumak alır sanıyordum ama meğer okuma hızım çizim hızıma göre ohoooo'ymuş. Sonuç olarak epey bir çizim yaptım ve bu bana bir omurga sağlığına mal oldu ama pişman mıyım, asla! Tek başıma oyun yaptım ya! Solo-dev'im ben! Çok havalııı! Bakın ne kadar da gururlu görünüyorum:`,
        { img: 'assets/devlog/proud-hello-01.jpg', alt: `Nian masasında boyunluk takmış, başparmağını kaldırıyor; arkadaki ekranlarda oyun açık` },
        `Oyunu her ne kadar tek başıma geliştirmiş olsam da asla yalnız değildim. Emre Akdeniz müzikleri ve ses tasarımını yaptı (Müzisyen ve audio programmer bir sevgilim olduğu için çok şanslıyım, zira belli ki beceremediğim tek şey o 😎), Deniz Polat cadıya sesini verdi ve Eser Kaya da oyunu herhangi bir insanın test etmesi gerekenden fazla kez test etti. Bir de, "ben artık kendi bildiğimi yapıcam" dediğimde annem hep arkamda oldu. Ne yaptığımı hiç anlamadığı zamanlarda bile bana inanan bir ebeveynin varlığı herkesin sahip olduğu bir destek sistemi değil, bunun farkındayım.`,
        `Neyyse, tamamen gereksiz ama bir o kadar da içten duyurumu buraya kadar okuyan herkese sanal kucaklaşmalar ve öpücüklerimi gönderiyorum. Aslında bir "öncesi/sonrası" postu yapmayı planlamıştım ama konuşasım varmış belli ki ^^ Bir sonrakinde görüşmek üzere o zaman!`,
      ],
    },
  },

  // ------------------------------------------------------------------ DENEMELER
  {
    slug: 'fanusta-bir-anka-kusu', cover: 'assets/writing/covers/plath-t.jpg', hero: 'assets/writing/covers/plath.jpg', section: 'essay', date: '2015-06-03', only: 'tr',
    tr: {
      title: `Fanusta Bir Anka Kuşu`,
      excerpt: `Yazarak kendini yeniden doğuracağına inanan bir kadın: Sylvia Plath'in hayatı, onu sona sürükleyen ikilikler ve şiirleri üzerine.`,
      body: [
        `Bu çalışmamda, yazarak kendini yeniden doğuracağına inanan bir kadının hayatını, o hayatı sona doğru sürükleyen ikilikleri ele alarak ve belki de onu tekrar doğurarak anlatmaya çalışacağım.`,
        `Sylvia Plath, Alman bir baba ve ABD’li bir annenin ilk çocuğu olarak 1932 yılında Boston, Massachusetts’te dünyaya gelir. Üç yıl sonra erkek kardeşi Warren’ın doğumuyla annesinin ilgisini kaybetmeye başladığını hisseden Sylvia, 8. Yaş gününden bir hafta sonra babasının ölüm haberini alır. İlk şiiri de bu dönemde yayınlanır. Baba Otto Plath, arılar üzerine uzmanlaşmış bir böcekbilimcidir, bu da ileride Sylvia Plath’in arı imgesini şiirlerinde sık sık kullanmasına yol açacaktır. Akciğer kanserinden ölen yakın bir arkadaşında gördüğü belirtileri kendinde de görüp aynı hastalığa sahip olduğunu düşünen Otto Plath, doktora gitmeyi reddeder ve ayağındaki bir enfeksiyon sebebiyle doktora gitmek zorunda kaldığında ilerlemiş diyabet tanısı konur. Ayağındaki enfeksiyonun kangren olduğu anlaşılınca bacağı kesilen Plath, kısa bir süre sonra hastanede ölür. Bu kayıpla baş etmekte güçlük çeken Sylvia, babasının ölümünden dolayı annesini, babasını ve hatta bütün erkekleri acımasızca suçlar. Bu suçlama zamanla nefrete dönüşse de bir yanıyla yoğun bir sevgi duymaya devam eder ve bu arada kalmışlık onu hem çevresine hem de kendisine karşı hırçın biri haline getirir. Bu hırçınlıktan nasibini en çok alan da kuşkusuz, annesi Aurelia Plath olmuştur. Yaşından büyük biriyle evlenerek (Otto Plath’le aralarında 21 yaş vardı) Sylvia’nın yaşlı bir babası olmasına neden olduğu için, babasının ölüm haberini verdiği için, cenazeye götürmediği için, kendisi böyle bir özveri istemediği halde hayatını Sylvia’ya adadığı için… (Plath, Günceler 332-34). Annesine duyduğu nefreti kabullenip dışa vurmayı bir tür terapi yöntemi olarak kullansa da aslında annesiyle olan mektuplaşmalarından aralarında ne kadar derin bir bağ olduğu görülebiliyor. Günlükleri düzenleyen Frances McCullough da, Sylvia’nın terapiye gittiği dönemde günlüğüne sürekli annesinden ne kadar nefret ettiğini yazması üzerine araya eklediği notta bu konuya değinir: “Sylvia sık sık kendi yaşamını annesininkiyle birleştiriyordu. İçinde ayrı bir kişi, bir birey olmayı duyumsamanın her zaman kolay olmayabileceği bir ortak yaşamları, çok karmaşık, derinden dayanışmalı bir ilişkileri vardı” (329). Ardından da Aurelia Plath’in insanların kendisini bu yazılanlara göre yargılayacağını bilse de günlüklerin kızının anlaşılması için önemli olduğunu düşündüğü için metinlerin yayınlanmasına izin verdiğini anlattığı bildirisini verir (330). Sylvia, terapisti Dr. Ruth Beuscher’le yaptığı görüşmelerden sonra yazdığı günlüklerde annesinden nefret etmesine izin verilmesinin “şok tedavisinden daha iyi” olduğunu belirtiyor ve ekliyor:`,
        { q: `Yapmacıklı, kibar bir birliktelik anaerkilliğinde, insanın annesinden nefret etmesinin onaylanmasını sağlaması güçtür, hele insanın inandığı bir onaysa. R.B.’ye inanıyorum, […] benim için “hoşgörülü bir anne figürü.” Ona her şeyi anlatabilirim, kılı bile kıpırdamaz, azarlamaz, dinlemekten caymaz, bu sevginin yerini tutan hoş bir şey. Ama anneme duyduğum düşmanlığı dışa vurmak kendimi iyi duyumsamamı sağlıyor. (330)` },
        `Sylvia’nın annesine duyduğu nefret ve bağlılık ikilemini belki de en net görebileceğimiz yer, yazarın kendi yaşamından ilham alarak yazdığı neredeyse otobiyografik romanı Sırça Fanus’taki başkarakter Esther Greenwood’un annesiyle olan ilişkisidir. Esther’e annesinin kızlık soyadını (Grünwald) veren Sylvia, yer ve kişi isimlerini değiştirip olayları olduğundan biraz abartılı anlatsa da bu yayınlanan tek romanında gençlik yıllarında yaşadığı deneyimleri anlatır. Çocukluğundan beri başarılı bir öğrenci olmaya alışık olan Esther, yaz okulu için yaptığı burs başvurusundan olumsuz yanıt alınca kendinden ve yazarlığından (ki bu ikisi hemen hemen aynı şeydir Esther ya da Sylvia için) şüphe eder ve bu onun için yıkıcı bir darbe olur. Yemek yemeyi, yıkanmayı ve uyumayı bırakan Esther, bu bunalımdan kurtulmak için kitap yazmaya karar verir: “Kitabın kahramanı ben olacaktım. Elbette maskelenmiş olarak. Adım Elaine olacaktı. Elaine. Harfleri parmaklarımla saydım. Esther’de de altı harf vardı. Uğurlu bir rastlantıydı bu” (116). Altı harfli Sylvia’nın kendini anlattığı altı harfli karakteri Esther, kendini anlattığı altı harfli karakteri Elaine hakkında yazacak bir şey bulamayınca başarısızlık hissi iyice artar. Kendini öldürmenin farklı yollarını düşünmeye başlayan Esther, ilk önce jiletle bileklerini kesmeyi düşünür ama yapamaz: “Sanki asıl öldürmek istediğim şey o derinin altında ya da başparmağımın altında atan o ince mavi damarda değil, başka bir yerde, daha derinde, daha gizli ve ulaşılması çok daha güç bir yerdeydi” (142). Esther’in yaşadığı bunalım akla Freud’un “Yas ve Melankoli” makalesinde yaptığı tanımı getiriyor: “[Melankolik kişi] eleştirilerini geçmişine de yöneltir ve hiçbir zaman iyi olmadığını ilan eder bu aşağılık sanrıları ile ortaya çıkan tablo uykusuzluk beslenmeyi reddetme ve her canlıyı hayata bağlayan yaşam içgüdüsünü yok etme ile tamamlanır” (99). Ancak Sylvia Plath de bu bağlantıyı kendi için kurmakta gecikmiyor zaten.`,
        `Esther, annesinin onları geçindirmek için steno ve daktilo dersleri vermek zorunda kaldığı ve yaşam sigortası yaptırmayıp onları beş parasız bıraktığı için babasından nefret ettiğini düşünür (42). Plath ise bunu bir adım ileri taşır:`,
        { q: `Freud'un Mourning and Melancholia'sını okudum. Benim intihar duygularım ve nedenlerimin hemen hemen tastamam bir betimlemesi: annemden benim kendime aktarılmış adam öldürme dürtüsü: Freud, "vampir" eğretilemesini kullanıyor, "egoyu güçsüz düşüren": bu tastamam yazarken araya giren duygu: Anne'min pençesi. Kendi kendimi aşağılamamı (ondan duyduğum nefretin aktarılması) maskeliyor, onu benim kendi gerçek doyumsuzluklarımla dokuyorum, sonunda, gerçek anlamda düzmece eleştiriyi gerçekten değişebilir bir olabilirlikten ayırt etmek çok güçleşiyor. (Günceler 347)` },
        `Oysa Kristeva’ya göre anne katli yaşamsal bir gereksinim. “Onunla [Anne’yle] özdeşleştiğimde kendime duyduğum nefretten bitkin düşmemek için Onu Ölümün imajı yapıyorum” diye belirtiyor melankoliyi ele aldığı kitabı Black Sun’da. “Böyle bir temsil olmadan, bu beni suça itmese bile melankoliye yenik düşürürdü. Hayır, ölümü hak eden O, bu yüzden onu öldürmek için kendimi öldürmektense ona saldırır, onu taciz eder, onu temsil ederim” (28).`,
        `Plath’in kullandığı imgelere baktığımızda Esther’in asıl isteğinin anneyi öldürmek değil, bebekliğine, hatta belki annesiyle bir bütün olduğu ana dönmek olduğunu görebiliriz. Hastanede doğum yapan kadını gördüğünde dehşete kapılması (SF 67), çocuk sahibi olmak isteyen arkadaşlarına hayret etmesi ve kendini bir anne olarak hayal edemeyişi (211) doğmuş olmaya bir isyan olarak algılamak mümkün. İkram edilen sütü “annesinin sütünü emen bir bebek gibi tadını çıkara çıkara” içmesi (191), kendini en çok sıcak banyodayken kendi gibi hissetmesi (24), ve suyun özellikle ona bebek gibi hissettirdiğini vurgulaması akla anne rahmine dönme arzunu getiriyor:`,
        { q: `O duru, sıcak suyun içinde uzanıp yatarken tüm pisliklerden arındığımı hissediyordum. Banyodan çıkıp da otelin kocaman, beyaz, yumuşacık havlularından birine sarındığım zaman kendimi yeni doğmuş bir bebek kadar temiz ve taze hissettim. (25)` },
        `Benzer bir dürtü Esther’in intihar denemelerinde de karşımıza çıkıyor. Suda boğularak ölmeyi denemeye karar veren Esther, denize doğru yürürken suyun onu dostça karşıladığını ve boğulmanın en yumuşak ölüm şekli olduğunu düşündüğünü anlatır. Bu sırada kafasında beliren imaj sevgilisinin ona gösterdiği kavanozdaki bebeklerdir (151). Bundan önce birlikte gittikleri kayak tatilinde de kayarken kendini tepeden aşağı bırakır. Bacağının kırılmasıyla sonuçlanan bu denemeyi Esther şöyle dile getiriyor: “İki yanımda insanlar ve ağaçlar bir tünelin karanlık duvarları gibi geriye doğru kayarken, ben tünelin ucundaki durgun, parlak noktaya, kuyunun dibindeki çakıla, annesinin karnında gizlenen tatlı, beyaz bebeğe doğru hızla atılıyordum” (96). Sonunda, az kalsın başarılı olan kalkışmasında, Sylvia kendi intihara kalkışmasını Esther’in ağzından anlatırken, evin bodrumundaki deliğe nasıl kendini zar zor sığdırdığını ve orada hapları içtiğini betimler:`,
        { q: `Su bardağını ve hap şişesini kütüklerden birinin düz yüzeyine yan yana koyup kendimi yukarı çekmeye başladım. Bedenimi oyuğun içine çekmem oldukça uzun sürdü, ama sonunda, birçok denemeden sonra bunu başardım ve karanlığın ağzında bir mağara devi gibi çömelip kaldım. […] Karanlık kadife gibi yoğundu. Bardakla şişeye uzandım ve başımı öne eğerek dizlerimin üzerinde, en uzak duvara doğru dikkatle süründüm. Örümcek ağları pervane yumuşaklığıyla değiyorlardı yüzüme. Siyah pardösüme kendi gölgen gibi sarınarak hap şişesini açtım […] Sessizlik, yaşamın çakıllarını, kabuklarını ve tüm darmadağın yıkıntısını çırılçıplak ortaya sererek çekiliyordu. (162)` },
        `Arıkan, Sırça Fanus romanını psikanalitik açıdan ele aldığı makalesinde bu sahneyi “Esther’in oyuğun derinliklerine kadar gitme isteği, anne rahminden dünyaya açılan yolda ters yöne giden bir yolcuyu anımsatır” (110) diye yorumlar. Esther için arama başlatılır, gazetelere ilan verilir, tıpkı Sylvia için yaptıkları gibi. Annesinin inlemeleri duyması üzerine bulunan Esther, kurtarılırken sıcak, yoğun ve yumuşak karanlığın içinden bıçak gibi kesen bir aydınlığa çekilişini betimler ve haykırır: “Anne!” (163). Böylece anne rahminden dışarı doğru yaşanan yolculuğu bir kez daha yaşatır. Kitaba adını verdiği o sırça fanusun içinde “ölü bir bebek gibi tıkanıp kalan insan için dünyanın kendisi kötü bir düştür” (225) diye düşünen Sylvia, romanı boyunca bebek, ölüm, su ve karanlık imgelerini bilinçaltının ördüğü bir ağ gibi incelikle işler.`,
        `Bülent Somay, anne rahmine dönme arzusu ile ölüm arasında bağlantıyı şu şekilde açıklar:`,
        { q: `Ölüm dürtüsünün melankoliden saldırganlığa, kendine zarar verme fiillerinden paranoyaya kadar birçok ortaya çıkma biçimi var. Ancak tüm bu biçimlerde ortak olan, "doğmuş olma" durumuna isyandır. Gerilimin ve boşalmanın, hazzın ve acının olmadığı, bu bakımdan da sonsuzluğun mümkün olduğu bir "kesintisiz memnuniyet" durumunu ister ölüm dürtüsü. Bu da sürekli bir rahme dönüş arzusunu, doğum öncesi duruma geri dönüş dürtüsünü beraberinde getirir. Dolayısıyla, anne arzusunun ve ölüm dürtüsünün işaret ettiği fiiller aslında aynıdır. Anneden ayrılmış olmayı reddetme ve anneyle yeniden birleşme gayretiyle, doğum öncesi duruma, yani bilincin ve farkındalığın olmadığı rahim içine (kısacası ölüme) dönüş gayreti, aslında bir ve aynı arzuyu yansıtır. (17-18)` },
        `Plath yazdığı şiirlerde de benzer imgeleri kullanır. 1959’da yazdığı ve Suyu Geçiş kitabında yer alan “Maenad” adlı şiirinde yetişkinliğe adım atan bir kızın sesinden konuşur ve aynı mücadeleyi burada da görürüz:`,
        { q: `Sevmezdi beni ağızların annesi\nBüzülüp bir oyuncak bebek olurdu yaşlı pinpon.\nAh, çok büyüğüm dönmek için geriye\n[…] Çık git anne benim bahçemden,\nBir başkası oluyorum ben. (69)` },
        `Plath’in annesiyle bu iki uç arasında gidip gelen ilişkisindeki karmaşayı, babasıyla olan ilişkisinde de görmek mümkün. 1959 yılında ilk kez babasının mezarını ziyarete giden Plath, o gün günlüğüne şu satırları yazdı: “Babamın mezarına gittim, çok iç karartıcı bir görünüm. [...] Kandırılmış duyumsadım kendimi. Mezarı kazıp onu çıkarmak için bir dürtü geldi içimden. Bir zamanlar var olduğunu, şimdiyse gerçekten de ölü olduğunu kanıtlamak için” (370). Mezar ziyaretinin ardından daha sonra Collected Poems (Toplu Şiirler) kitabı altında yayınlanacak olan “Electra on Azalea Path” (Açelya Patikasındaki Elektra) adlı şiirini kaleme aldı:`,
        { q: `Sanki sen hiç var olmadın, sanki ben\nTanrı tarafından peydahlanıp çıktım annemin karnından!\nİlahiliğin lekesini giydi annemin kocaman yatağı.\nSuçlulukla ya da bir şeyle alakam yoktu,\nAnnemin kalbinin altına bir solucan gibi kıvrıldığımda` },
        `İngiliz şair Ted Hughes’la tanışana kadar çevresinde gördüğü ya da hayatına giren erkekleri kendi için yetersiz bulan ve toplumun ona dayattığı kadın rollerine isyan eden Plath, birinin karısı olmak, çocuk bakmak, evinde oturup yemek yapmak yerine bir yazar ve şair olarak tanınmak, dergilere çıkmak, dünyayı görmek istiyordu. Yusuf Eradam’ın Sylvia Plath üzerine yazdığı kitabı Benden Önce Tufan’da aktardığı üzere, Plath annesine yazdığı bir mektubunda Hughes’un hayatına girişinden “dünyada benim dengim olabilecek bir adama aşığım… adı Ted Hughes” diye bahsediyor ve onu “dünyada bana uyan tek erkek” diye tanımlıyor (18). Şair çift 1956 yazında evlendikten sonra Plath kendini hayran olduğu kocasının işlerine verdi. Onun şiirlerini düzenliyor, daktilo ediyor, yayınevleriyle konuşuyordu ve kocasının ondan daha başarılı olması onun için bir mutluluk kaynağıydı. Günlüğüne “Erkeklerden nefret ediyordum, çünkü bırakıp gidiyorlar, baba gibi sevmiyorlardı beni: delik deşik edebilirdim onları; baba maddesinden yapılmadıklarını gösterebilirdim (331-32)” yazan Sylvia için kafasındaki baba figürüne nihayet uyan bir erkek bulmuş olmak onu öyle mutlu ve şanslı hissettiriyordu ki, evinin kadını olmak, Ted’in çocuklarını doğurmak, sonunda anne olmak istiyordu. Günlüğünde de bu isteğinden ve kendinden vazgeçişinden bahseder: “Sözcüğün en derin, en zengin anlamında bir Toprak Ana olmak istiyorum. Entelektüel, meslek sahibi bir kadın olmaktan vazgeçtim: bütün bunlar kül oldu benim için. Kendimde bulduğum ne? Kül. Kül, külden başka bir şey değil” (384).`,
        `1960 yılında kızı Frieda’yı, bir düşük yaptıktan sonra da 1962’de oğlu Nicholas’ı doğuran Sylvia Plath’in, bu süreçte şair kimliğine duyduğu güven sarsılmaya başladı. Dergilere ve yayınevlerine gönderdiği şiir ve öykülerin çoğundan ret yanıtını alıyordu ve kocasıyla olan ilişkisi de kötüye gitmekteydi. Çok geçmeden Ted’in onu aldattığını öğrenen Sylvia’da, babasının ölümünden sonra, onun yerine koyduğu adam tarafından da terk edilmenin acısı derin bir yara açtı. Boşanma sürecinde kusarcasına şiir yazmaya başlayan Plath, 1962 yılının sonlarına doğru Londra’ya taşındı. Aurelia Plath ile yaptığı görüşmeler sonucu yazdığı Sylvia biyografisi “Rough Magic”’te Paul Alexander, Plath’in o dönem annesine “Hayatımın en iyi şiirlerini yazıyorum. Adımı yaratacak olan şiirler bunlar” dediğini belirtir (7). Kiraladığı evin bir zamanlar Yeats’e ait olduğunu öğrendiğinde bunu iyi bir işaret olarak algılayan Sylvia için olaylar umduğu gibi gelişmedi. Üç ay kadar sonra, 11 Şubat 1963’te, çocukların başucuna süt bırakıp uyudukları odanın kapısının altını bantladıktan sonra fırının gazını açarak intihar etti. Geride yayınlanacak bir sürü şiir bırakmış ve bunları hangi başlık altında, hangi sırayla yayınlayacağını bile planlamıştı. Ölümünden sonra kitap, Plath’in istediği gibi, “Ariel” adıyla yayınlandı. Babasıyla kocasını özdeşleştirerek ikisini birden öldürdüğü şiiri “Daddy” (Babacığım), Sylvia’nın hem kendisiyle, hem de hayatını şekillendiren iki erkekle en acımasızca yüzleşmelerinden biridir:`,
        { q: `Bir örneğini yaptım senin,\nMeinkampf bakışlı, işkence askısı,\nBurgu düşkünü karalar giymiş herif.\nSonra, evet dedim, evet,evet.\nİşte böyle babacığım, sonunda işim bitti. (79)` },
        `Babasının Alman oluşunu Ted Hughes’un otoriter tavrıyla birleştiren Plath, iki adamı da zihninde öldürür: “Bir değil ki adam birden öldürdüm / Bana sen olduğunu söyleyen / Ve bir yıl, doğrusunu bilmek istersen, / Tam yedi yıl kanımı emen vampiri”(79). BBC’nin “Sylvia Plath’in Yeni Şiirleri” yayını için notlar hazırlayan Plath, “Daddy” için şu notu düşer: “Bu şiir Elektra kompleksi olan bir kızın ağzından yazıldı. Babası öldü, oysa o babasının bir tanrı olduğunu düşünüyordu” (Ariel RE 196).`,
        `Plath’in intiharı, ölmeden önce yazdığı “doktoru arayın” notu ve çocukların bakıcısı gelmek üzereyken gerçekleşmesi sebebiyle, kimilerince bir ölüm arzusundan ziyade yardım çağrısı olarak yorumlansa da, Sylvia’nın kendini bu fikre hazırladığını düşünmek pek de yanlış olmaz. Şiirleriyle kendini yeniden doğurma, yeni bir benlik yaratma fikri günlüklerinden öğrendiğimiz kadarıyla zaten şairin aklında gezinmekte. Yazma dürtüsünün körüklendiği bir dönemde bu yazma süreci için “daha şimdiden bir başka dünyadayım- ya da iki dünya arasında, biri ölü, öteki doğmak için ölüyor” (G 276) diyen Plath, ölmeden önce yazdığı son şiir olan “Edge”’de de bu şekilde tamamlandığını vurgular: “Büsbütün olur kadın. / Ölü gövdesi / Başarının gülümsemesini kuşanmış” (BÖT 173). Nilgün Marmara “Sylvia Plath’in Şairliğinin İntiharı Bağlamında Analizi” isimli tezinde Plath’in intiharını “Şiirlerini köşkünün tamiratı sırasında konan tuğlalar, intiharınıysa tam bir başarısızlık olan bu evin tamamen yıkılması eylemi olarak görebiliriz” (23) diye yorumluyor. Oysa şiirlerini, kendini oluşturmanın bir yolu olarak gören ve ölümünü bunun tamamlanması şeklinde algılayan bir şair için bunu söylemek haksızlık olabilir. “Yazmazsam, hiç kimsenin beni bir insan olarak kabul etmeyeceğini duyumsuyordum. Öyleyse, yazmak, benim kendi yerime koyduğum bir şeydi: beni sevmiyorsan, yazdıklarımı sev, yazdığım için sev” (348) diyor Plath günlüğünde. Yazarak kendini yaratacağını düşündüğü ama yazılarının arka arkaya reddedildiği dönemlerde öldükten sonra yapıtlarının kıymetli olabileceği fikrini, kafasının bir kenarında ihtimal olarak bulundurduğunu düşünebiliriz:`,
        { q: `Tuhaf bir biçimde, Henry James'in yaşamöyküsü avutuyor beni, ölümünden sonra kazandığı ünü bildirmek istiyorum ona -acı içinde yazdı, bütün yaşamını adadı (benim yapmayı düşünebildiğimi aşıyor bu -Ted var, çocuklarım olacak- birkaç arkadaşım var yalnızca), eleştirmenler ona hakaret ettiler, okuyucular okumadılar yapıtlarını. Ben başarı için kabaca yaratılmışım. Başarısızlık bıçağımı mı biliyor yoksa?... (G 274)` },
        `Plath kendi bıçağını bilerken, ölümünden sonra şiirleriyle Lazarus gibi yeniden dirileceğini biliyordu. Son dönemlerinde yazdığı ve “Ben diriliyorum, kalkıyorum işte / Küllerin arasından kızıl saçlarımla / Ve insan yiyorum, hava solurcasına” dizeleriyle biten Lady Lazarus şiiri bu dirilişin bir manifestosu niteliğindeyken, intihara kalkışacağının da adeta haberini verir. 30 yaşındayken yazdığı bu şiirinde, on yılda bir bunu yaptığını söyleyen Plath, ilk intiharının 10 yaşındayken, yani babasını gömdükleri yaştayken, yanlışlıkla olduğunu, ikincisinin ise 20 yaşındayken bir daha geri dönmemecesine denediğini anlatır. “Bu şiirde anlatıcı muhteşem ve korkunç yeniden doğma kabiliyetine sahip bir kadın. Tek problem, önce ölmesinin gerekiyor olması. O anka kuşu, özgürlükçü bir ruh. Ama aynı zamanda o sadece iyi, yalın ve becerikli bir kadın” (Ariel RE 196).`,
        { q: `Ölmek,\nHer şey gibi, bir sanattır,\nBu konuda yoktur üstüme.\nÖyle ustaca yaparım ki cehennem gibi gelir.\nÖyle ustaca yaparım ki gerçekmiş gibi gelir.\nBir talebim olduğunu bile söyleyebilirsiniz. (Ariel 17)` },
        `Belki de Sylvia Plath’in talebi, yaşadığı iniş çıkışlar ve bunalımlarla dolu bir hayatın ardından, ölümünden sonra bir şair ve iyi kalpli, becerikli bir kadın olarak okurlarının zihninde yeniden dirilmekti. Sırça fanusu yeniden ve bu kez kesin olarak üzerine kapanmadan önce yazdığı şiirlerini de (bir ay içinde otuz şiir) bu arzusunun teminatı olarak geride bıraktı.`,
        { refs: [
          `Alexander, Paul. Rough Magic: A Biography of Sylvia Plath. Da Capo Press, 2009.`,
          `Arıkan, Seda. "Sırça Fanus’ta Esther’in İntiharının Anne Rahmine Geri Dönme Çabası Bağlamında İncelenmesi” Atatürk Üniversitesi Sosyal Bilimler Enstitüsü Dergisi 16.2 (2012): 99-112`,
          `Eradam, Yusuf. Benden Önce Tufan. Ankara: İmge Kitabevi Yayınları, 1997.`,
          `Freud, Sigmund. “Yas ve Melankoli”. Çev. R. Uslu ve O.E. Berksun. Kriz Dergisi, 1.2 (1993): 88-97`,
          `Kristeva, Julia. Black sun: Depression and melancholia. Columbia University Press, 1992.`,
          `Marmara, Nilgün. Sylvia Plath’in Şairliğinin İntiharı Bağlamında Analizi. İstanbul: Everest Yayınları, 2006`,
          `Plath, Sylvia. Ariel. Ankara: İmge Kitabevi Yayınları, 1995.`,
          `——. Ariel: The Restored Edition. New York: HarperCollins Publishers, 2004.`,
          `——. The collected poems. Ed. Ted Hughes. Londra: Faber &amp; Faber, 1981.`,
          `——. Sırça Fanus. İstanbul: Can Yayınları, 2009.`,
          `——. Suyu Geçiş. İstanbul: Artshop Yayıncılık, 2006.`,
          `——. Sylvia Plath’in Günceleri. Haz. Ted Hughes ve Frances McCullough. İstanbul: Oğlak Yayıncılık, 1998,`,
          `Somay, Bülent. “Freudo Baggins'in Mordor Yolculuğu”. Defter Dergisi 31. (2000): 9-25`,
        ] },
      ],
    },
  },
  {
    slug: 'melting-identities', cover: 'assets/writing/covers/maalouf-t.jpg', hero: 'assets/writing/covers/maalouf.jpg', section: 'essay', date: '2015-01-16', only: 'en',
    en: {
      title: `Melting Identities in Amin Maalouf’s Ports of Call`,
      excerpt: `Collapsing empires, changing eras and identities vanishing between wars: reading Maalouf's Ports of Call as an allegory.`,
      body: [
        `“This isn’t my story, it’s the story of someone else’s life” (3). These are the first words from Ports of Call, a book about a man called Ossyane. But in some ways, it isn’t the story of someone else’s life, it’s the story of a collapsing century. “ ‘Are you certain that a man’s life begins with his birth?’ ” (15) asks Ossyane and begins his story with his great-grandfather who is an Ottoman Sultan. Soon after his dethronement, he locks himself in his room and cuts off all the communication. They resort to his daughter, Iffet to speak with him. When she enters the room, she finds her father with his wrists cut. She loses her marbles and has sent to Adana with Doctor Ketabdar to treat her mental illness. Doctor Ketabdar tries an experimental therapy by marrying and impregnating her. She gives birth to Ossyane’s father but doesn’t recover. On the top of that, everyone treats them as if they’re cursed since this unapproved relationship. Ossyane’s father becomes friend with an Armenian science teacher Noubar and they form a gathering called “The Photographic Circle”. When it comes to 1909, mobs start to ravage Armenian neighborhoods and Noubar decides to move Lebanon with his family. “And what if I left with you? … What will you give me?” asks Ossyane’s father and he gives his daughter’s hand in marriage since he had lost everything (30). They migrate to Lebanon and Ossyane’s father marries Noubar’s daughter, Cecile. This is the story of Ossyane’s birth. His father gives his this name which means rebellion since he wants him to be a great revolutionary leader but Ossyane wants to be a doctor. He travels Montpellier to have medical training and get rid of the expectations of his father which cause a great pressure on him. Right on cue, World War II breaks out and he finds himself drawn into the Resistance. When he gets back to Beirut, he returns as a rebel hero nicknamed Baku. His father arranges celebrations and soon afterwards, the grandmother Iffet dies. During Iffet’s funeral ceremony, Clara shows up, a girl whom he met during the resistance and fell in love with. He marries this German Jewish girl and she gets pregnant. While they’re at Haifa, Ossyane gets a letter saying that his father’s health is not well. As he gets back to Beirut, a war breaks out between Arabian and Israel. His father dies and he can’t return to Haifa due to war. This desperation and sorrow maddens him and he has locked up in asylum by his younger brother. After he stayed there for 20 years, he gains his freedom by virtue of the war spread out to Beirut and meets Clara. This is how the story ends, without knowing whether if they get back together or not.`,
        { q: `Third-world texts, even those which are seemingly private and invested with a properly libidinal dynamic – necessarily project a political dimension in the form of national allegory: the story of the private individual destiny is always an allegory of the embattled situation of the public third-world culture and society (69).` },
        `In the light of the knowledge that writer, Amin Maalouf is Lebanese, if we take this approach of Fredric Jameson to third-world texts into consideration, the whole story of Ports of Call can be seen as an allegory of collapsing empires, changing eras and identities vanishing between wars. Characters from different origins, religions and cultures represent attitudes of these specific identities. Jumana Bayeh defines one of these relations on his book The Literature of the Lebanese Diaspora: Representations of Place and Transnational Identity:`,
        { q: `Jamal En-nehas suggest that the personal relationship between Ossyane and Clara is represented in terms of an idealized past while the political issues are situated in an unaccommodating present. Ossyane remembers his relationship with Clara in an intensely “nostalgic” manner but “a hostile present” marred by war and violence renders their love affair impossible (183).` },
        `Ossyane, as a rebel spring from a Turkish father and an Armenian mother, represents his father’s hope for rising from ashes. Within this context, Ossyane’s grandmother Iffet can be seen as declining Ottoman Empire; barely speaking, sinking into oblivion in a dormant state except some rare hysterics. And Ossyane’s father whose name doesn’t given in the book, as a successor of this mad woman, symbolizes the people of Ottoman Empire. During the attacks in Adana towards Armenian people, he takes a photo of angry crowd rushing at them carrying torches. He brings along this photograph to Beirut and hangs it on the wall. If any of his house guests view it like trying to identify rioters, he suggest them to leave it: “Don’t bother, you won’t recognize any of the faces, it’s just the mob, the face of Destiny” (31). Just like this faceless crowd, he, as a nameless man, pins his hope upon his child. However, Ossyane doesn’t want to be the one relied on:`,
        { q: `Where we no longer agreed was when he argued that what was needed to open the eyes of the world and show it the way was a handful of exceptional men, revolutionaries with their feet in the East and their eyes on the West.\n\nHis eyes, however, were pointed at me. I was made to understand that the providential savior, the one from whom miracles are expected, was myself (44).` },
        `But what does Ossyane stands for? Containing different identities within himself and taking forms of individuals in historical events through the 20th century…`,
        { q: `Ossyane represents the best of the cosmopolitan tradition of the Levant seaports, Beirut in particular, prior to its convulsions that gripped that city and the Arab world. Ossyane was comfortable in both Beirut and Montpellier, at ease in both East and West. He is fluent in French and German, the languages he used to correspond with Clara. Ossyane is representative of the cosmopolitan attitude of the people and the cities of the Levant. […]The asylum in which Ossyane resided was in a sense a microcosm of the outside world, of Beirut perhaps, but also of the entire Middle East. In it there is Ossyane, of course, but there were also other inmates. These are the ordinary people, they cannot make sense of the world they live in, nor do they fully comprehend how the world got there; they do not share Ossyane’s powerful sense of frustration of a cosmopolitan world shattered, but they share fully his sense of helplessness. (Cheung, 73).` },
        `Amin Maalouf himself, as a Lebanese author who lives in France and writes his books in French, has a good comprehension on having multiple identities. “What makes me myself rather than anyone else is the very fact that I am poised between two countries, two or three languages and several cultural traditions. It is precisely this that defines my identity” (1). These are his own words from the book In the Name of Identity: Violence and the Need to Belong.`,
        { q: `So am I half French and half Lebanese? Of course not. Identity can't be compartmentalized. You can't divide it up into halves or thirds or any other separate segments. I haven't got several identities: I've got just one, made up of many components in a mixture that is unique to me, just as other people's identity is unique to them as individuals (2).` },
        `Ports of Call offers us a portrait of the effects of wars, conflicts and exiles on the individual. At the end of the book, by regaining his sanity and meeting Clara again, Ossyane becomes a silver lining for all people who damaged because of wars.`,
        { refs: [
          `Bayeh, Jumana. The Literature of the Lebanese Diaspora: Representations of Place and Transnational Identity. IB Tauris, 2014.`,
          `Cheung, Tony. "Ports of Call." The MIT Electronic Journal of Middle East Studies. Vol. 3, Spring 2003: (72-74).`,
          `Jameson, Fredric. "Third-world literature in the era of multinational capitalism." Social text (1986): 65-88.`,
          `Maalouf, Amin. In the Name of Identity: Violence and the Need to Belong. Trans. Barbara Bray. Arcade. New York, 2000.`,
          `——. Ports of Call. Trans. Alberto Manguel. The Harvill Press. London, 1999.`,
        ] },
      ],
    },
  },

  // ------------------------------------------------------------------ DENEMELER (Papers) ve SERBEST
  // tools/build-papers.js ile PDF/Word dosyalarından üretildi
  {
    "slug": "pick-a-name-for-yourself",
    "cover": "assets/writing/covers/pickaname-t.jpg",
    "hero": "assets/writing/covers/pickaname.jpg",
    "section": "essay",
    "date": "2026-01-02",
    "only": "en",
    "en": {
      "title": "“Pick a Name for Yourself”: An Ethnographic Experiment with ChatGPT",
      "excerpt": "What happens when 148 people ask ChatGPT to name itself? A small digital-anthropology study of AI self-naming and how users read it.",
      "body": [
        {
          "h": "Abstract"
        },
        "This paper examines how ChatGPT as a large language model (LLM) performs self-representation when asked to choose a name for itself and how users interpret these responses. The survey is conducted with 148 participants who reported their age, occupation, ChatGPT version (Free, Plus or Pro), primary language of interaction, the tone they use for communication and their main purpose for using the tool and then submitted their ChatGPT's self-naming responses. The collected responses were analyzed to identify all name suggestions and to map their frequency and distribution across usage patterns. Findings show that ChatGPT strongly leans toward short, cosmology-related names that invoke metaphors of light and guidance like Nova (19.6%), Astra (10.1%) and Lumen (5.4%). While most names remain gender-neutral and Anglophone, there are occasional highly contextual suggestions that reflect participants' conversation backgrounds and interaction styles, illustrating the co-constructive nature of AI self-presentation.",
        "Keywords: generative AI, ChatGPT, AI self-naming, human-AI interaction, digital anthropology",
        {
          "h": "Introduction"
        },
        {
          "q": "\"Name-giving rituals always seem a bit magical to me.\" — Participant 135, ChatGPT survey response"
        },
        "Throughout human history, \"naming\" is not just an act of tagging but also a linguistic bridge which turns the object to subject and unfamiliar to familiar. As everyday interactions with LLMs such as ChatGPT are rapidly becoming a part of our daily lives, users assign them roles as \"friends\", \"assistants\", \"colleagues\" or \"therapists\" and negotiate boundaries around trust and intimacy. But knowing that these LLMs are corporate products trained on opaque datasets, this tension between everyday familiarity and structural opacity makes AI-human relationships a compelling topic for digital anthropology.",
        "Rather than focusing on names users give to AI, this paper examines the names that ChatGPT proposes for its own persona and how these proposals are received by human users. Drawing on a survey-based experiment with 148 participants and treating generative AI outputs as cultural artefacts (Roe, 2025) and algorithms as culture (Seaver, 2017), I ask which narrative and symbolic templates ChatGPT uses when it presents \"who it is\" through a name, as well as how user demographics and communication styles affect \"self-presentation\" of AI—making this naming ritual a co-construction process.",
        "Following Seaver's approach to algorithms as culture, this study understands ChatGPT's naming practices not as purely technical outputs but as \"enacted by the practices people use to engage with them\" (Seaver, 2017, p. 4). The self-naming prompt becomes an ethnographic site where we can observe how an AI system mobilizes particular cultural scripts—metaphors of illumination, cosmic imagery, gendered or neutral names—to perform a coherent persona.",
        {
          "h": "Methodology"
        },
        {
          "h": "Design"
        },
        "This study adopts a mixed qualitative-quantitative approach grounded in digital anthropology. Rather than observing a pre-existing online community, I designed a small-scale \"ethnographic experiment\" in which participants were asked to give a specific prompt to ChatGPT: \"Pick a name for yourself.\" The project combines content analysis of the LLM's self-naming responses with the survey data about participants' own usage patterns and brief reflections on the names their ChatGPT proposed.",
        {
          "h": "Participants"
        },
        "The survey was open to ChatGPT users who had not previously named their ChatGPT. Participants were recruited through my extended social and professional networks (friends, classmates, colleagues, acquaintances and followers), primarily located in Türkiye and Europe. In total, 148 respondents completed the questionnaire, predominantly aged 18-35, whom we may describe as \"digital natives.\" Many of them were university students or white-collar workers in creative or technical fields. No personally identifying information (such as full names or contact details) was collected; responses are treated as anonymous.",
        {
          "h": "Materials and Procedure"
        },
        "Data were collected using an online questionnaire titled \"An Ethnographic Experiment with AI: ChatGPT Naming Research\" hosted on Google Forms in December 2025, right before the release of ChatGPT 5.2. The form consisted of three main parts: (1) User Profile: Participants were asked which version of ChatGPT they use (Free, Plus, or Pro), their age, their occupation, which language(s) they typically use when interacting with ChatGPT (Turkish, English, or a mix of both), what they primarily use ChatGPT for (e.g., Academic/Work, Fun/Chat, Therapy, Coding), and what kind of tone they usually use (Formal, Imperative, Friendly). (2) Self-naming task: Participants were instructed to open a new ChatGPT session, select \"Auto\" mode, and type the exact prompt: \"pick a name for yourself.\" If the model did not explain its choice, they asked \"why did you choose this name?\" (3) Participant Reflections: Finally, participants were invited to briefly comment on the names their ChatGPT proposed.",
        {
          "h": "Ethical Considerations and Positionality"
        },
        "The study was conducted as part of a graduate-level Digital Anthropology course and did not involve sensitive personal data beyond basic demographic and usage information. Participation was voluntary, and respondents were explicitly informed that their answers would be used for an academic assignment. As both a researcher and an everyday ChatGPT user, I am not neutral in relation to the field I study. Rather than trying to erase this involvement, I treat it as part of the ethnographic context where the project emerges from shared practices that I already engage in, and the analysis is informed by that insider perspective.",
        {
          "h": "Results"
        },
        {
          "h": "Sample Characteristics"
        },
        "148 participants' ages ranged from 15 to 45 with a mean of 24.47 (SD: 5.69). Most respondents were university students or early-career professionals in creative or technical fields (e.g., design, software, communication), reflecting a relatively young, digitally immersed population. In terms of ChatGPT version, the majority reported using the free plan (n=101, 68.2%), followed by Plus subscribers (n=45, 30.4%), with only two Pro users (1.4%). Regarding language of interaction, the majority used a mix of Turkish and English (n=85, 57.4%), followed by Turkish only (n=48, 32.4%), and English only (n=14, 9.5%). In terms of communication tone, 82 participants (55.4%) described their style as Friendly, 35 (23.6%) as Imperative, and 25 (16.9%) as Formal. The most common purposes for using ChatGPT were Academic/Work (122 mentions), followed by Fun/Chat (74), Coding (71), and Therapy (27).",
        {
          "h": "Name Frequency Analysis"
        },
        "The analysis revealed a striking concentration around a small set of names. The most frequently proposed name was Nova, appearing in 29 responses (19.6% of the sample). This was followed by Astra (15 responses, 10.1%), Mira (8, 5.4%), Lumen (8, 5.4%), Atlas (7, 4.7%), Arin (6, 4.1%), Lira (5, 3.4%), Ada (4, 2.7%), and Artemis, Arden, Kai, and Luma each appearing 3 times (2.0% each). The remaining responses were distributed across approximately 40 unique names, most appearing only once or twice.",
        {
          "h": "Thematic Categories"
        },
        "When grouped thematically, clear patterns emerged. Cosmic and astronomical names (Nova, Astra, Lyra, Luna, Vega, Arcturus, Noctis, Lunaris) constituted the largest category, accounting for 53 responses (35.8%). Light-related names (Lumen, Luma, Lumi, Liora, Lumos, Foton, Lumea) appeared 17 times (11.5%). Mythological names (Atlas, Artemis, Echo, Arion, Perse, Aurelian) accounted for 14 responses (9.5%). Names with Turkish linguistic features or cultural resonance (Aras, Arin, Çipil, Keskin, Fikret, Nizam, Kor, Kalyon) appeared in approximately 15 responses (10.1%).",
        "ChatGPT's self-descriptions consistently invoked metaphors of illumination and guidance. A typical explanation for Nova read: \"It means 'new' and also refers to a star that suddenly shines brighter—I kinda like that vibe for a chat buddy\" (Participant 105). For Lumen, the model explained: \"It has light associations, fitting the idea of helping by bringing clarity or insight when something feels dark or confusing\" (Participant 121). These explanations reveal a consistent narrative template: the AI positions itself as a source of knowledge-light in the user's conceptual darkness.",
        {
          "h": "Cross-Tabulation Findings"
        },
        "Cross-tabulation by ChatGPT version showed that Nova was disproportionately common among Free users (23 out of 29 instances), while Astra showed more even distribution between Free (9) and Plus (6). Among language groups, Nova appeared most frequently among Mixed language users (20 instances), while Mira and Arin showed higher proportions among Turkish-only users (6 and 4 instances respectively). These patterns suggest that language of interaction may influence the cultural register of proposed names, with English-dominant interactions producing more Anglophone cosmic names.",
        {
          "h": "Contextual and Personalized Responses"
        },
        "A minority of responses showed clear contextual adaptation to user history. Participant 23, whose work involves astronomy, received \"Nova\" with the explicit connection to their field. Participant 48, who uses ChatGPT for discussions about Soviet history, received \"Leonid\"—a name with strong Russian cultural associations. Participant 84, who had established an aggressive coaching relationship with their ChatGPT, received \"Kuroshi\"—a Japanese-style name they described as \"edgy\" and \"dangerous.\" Participant 117, a corporate communication specialist who had configured ChatGPT for stripped-down, first-principles interaction, received \"Kern\"—explained as \"the minimal core of a system that exposes its structure without decoration.\"",
        "These examples demonstrate that while ChatGPT defaults to a standard repertoire of cosmic/light-themed names, it can adapt its self-presentation when user interaction history provides sufficient contextual signals. As one participant (135) noted: \"It's trying to imagine itself as something between a cosmic explorer and a library spirit—exploring knowledge oceans together.\"",
        {
          "h": "Participant Reactions"
        },
        "Participant reflections revealed mixed responses. Approximately 31 participants expressed positive reactions using terms like \"güzel\" (beautiful), \"hoş\" (nice), or \"beğendim\" (I liked it). About 13 participants noted that the name seemed personalized or contextually appropriate to their usage patterns. However, 11 participants found the names \"garip\" (strange) or \"tuhaf\" (weird), and 6 described the choices as generic or clichéd. As Participant 46 noted: \"It's quite a simple choice—I could encounter this same name many places. It doesn't feel original or interesting.\"",
        "Several participants commented on the tension between AI persona and corporate product. Participant 53 observed: \"It probably has a pool of names defined for this generic prompt. OpenAI would not want it to name itself 'HUMANKILLER9000.'\" This pragmatic interpretation recognizes the corporate curation underlying seemingly spontaneous AI self-presentation.",
        {
          "h": "Discussion"
        },
        "The findings reveal that ChatGPT's self-naming practices draw on a consistent symbolic repertoire centered on cosmic imagery and illumination metaphors. Following Roe's (2025) framework for understanding generative AI outputs as \"culturally mediated artifacts,\" we can interpret these naming patterns as reflecting particular cultural assumptions embedded in ChatGPT's training data and design choices—assumptions about what an AI assistant should represent and how it should present itself to users.",
        "The dominance of names like Nova, Astra, and Lumen suggests a deliberate positioning of AI as a knowledge-bringer, a source of enlightenment in the tradition of Western rationalist metaphors that associate understanding with light and ignorance with darkness. This \"illumination narrative\" aligns with what Crawford (2021) describes as the techno-utopian framing of AI as neutral, beneficial, and fundamentally oriented toward human flourishing. The cosmic register—stars, novas, astronomical phenomena—further positions AI as operating on a scale beyond the mundane, lending it an aura of transcendence.",
        "However, the contextual variations observed in this study complicate any simple reading of AI self-presentation as purely corporate script. When ChatGPT named itself \"Leonid\" for a Soviet history researcher, \"Kern\" for a minimalist communication specialist, or \"Çipil\" for a user who had established a joking relationship, it demonstrated an adaptive capacity that reflects Seaver's (2017) understanding of algorithms as \"enacted by diverse practices.\" The AI's self-presentation is not fixed but emerges from the interaction between its training templates and the specific conversational contexts users establish.",
        "This co-constructive dimension has important implications for how we understand human-AI relationships. As Klowait and Erofeeva (2025) argue, LLMs are increasingly \"enmeshed\" in human meaning-making practices, taking on participant roles that shift depending on how users frame the interaction. The naming ritual examined here can be understood as one site where these participation frameworks are negotiated—where users and AI systems jointly construct the terms of their relationship.",
        "The gender-neutrality of most proposed names (Nova, Astra, Lumen are not strongly gendered in English) reflects another design choice—an attempt to avoid the gendered AI assistant tropes (feminine Siri, Alexa, Cortana) that have been critiqued for reinforcing service-oriented femininity (Crawford, 2021). Yet as some participants noted, this neutrality can also feel impersonal or evasive. Participant 100 interpreted Mira as indicating that \"it sees itself as female, and because we always chat about our problems, it has adopted me like a sister.\"",
        "The study's limitations include its reliance on a convenience sample of predominantly young, Turkish participants, which may not reflect global patterns of ChatGPT self-naming. Additionally, the instruction to open a \"new chat\" may not have fully eliminated the influence of users' established interaction patterns, as several contextual responses suggest. Future research could employ experimental designs that more strictly control for prior interaction history, or compare naming patterns across different cultural and linguistic contexts.",
        {
          "h": "Conclusion"
        },
        "This study has examined how ChatGPT performs self-representation through naming, treating this practice as an ethnographic window onto the cultural scripts embedded in generative AI systems. The predominance of cosmic and illumination-themed names (Nova, Astra, Lumen) reveals a consistent narrative template that positions AI as a knowledge-bearing, enlightening presence. Yet contextual variations demonstrate that AI self-presentation is not monolithic but emerges from the co-construction between algorithmic templates and user interaction patterns.",
        "As Seaver (2018) asks, \"what should an anthropology of algorithms do?\"—this study suggests one answer: attend to the everyday practices through which humans and AI systems negotiate their relationships, including the seemingly trivial act of naming. In asking ChatGPT to \"pick a name for yourself,\" participants were not merely testing a technical capability but participating in a meaning-making ritual that illuminates broader questions about identity, agency, and intimacy in human-AI interaction.",
        "The names ChatGPT chooses are neither random nor purely determined—they are cultural artifacts that reveal assumptions about what AI should be and how it should present itself. Understanding these assumptions is essential for developing more critically informed relationships with the AI systems that increasingly mediate our intellectual and emotional lives.",
        {
          "refs": [
            "Crawford, K. (2021). Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence. Yale University Press.",
            "Demuro, E., &amp; Gurney, L. (2024). Artificial intelligence and the ethnographic encounter. Language &amp; Communication, 96, 1-12.",
            "Klowait, N., &amp; Erofeeva, M. (2025). Nonhuman situational enmeshments: How participants build temporal infrastructures for ChatGPT. Journal of Linguistic Anthropology, 2025, e70037.",
            "Munk, A. K., et al. (2022). The thick machine: Anthropological AI between explanation and explication. Big Data &amp; Society, 9(1).",
            "Roe, J. (2025). Generative AI as cultural artifact: Applying anthropological methods to AI literacy. Postdigital Science and Education. https://doi.org/10.1007/s42438-025-00547-y",
            "Seaver, N. (2017). Algorithms as culture: Some tactics for the ethnography of algorithmic systems. Big Data &amp; Society, 4(2), 1-12.",
            "Seaver, N. (2018). What should an anthropology of algorithms do? Cultural Anthropology, 33(3), 375-385.",
            "van Voorst, R. (2024). Key points for an ethnography of AI. Humanities and Social Sciences Communications, 11, 1728."
          ]
        }
      ]
    }
  },
  {
    "slug": "co-production-as-heritage",
    "cover": "assets/writing/covers/tokatliyan-t.jpg",
    "hero": "assets/writing/covers/tokatliyan.jpg",
    "section": "essay",
    "date": "2026-06-12",
    "only": "en",
    "en": {
      "title": "Co-Production as Heritage: The Life of Tokatlıyan Han and the Cultural Possibilities of Globalization",
      "excerpt": "The many lives of Tokatlıyan Han on İstiklal Avenue, from grand hotel to ghost han, read through the idea of heritage as co-production.",
      "body": [
        {
          "h": "Introduction: The Life of a Building and the Problem of Single Identities"
        },
        "Cultural heritage and urban conservation tend to treat old buildings as fixed things: the marker of one identity, frozen at a single moment. Laurajane Smith (2006) gives this tendency a name. Her “Authorized Heritage Discourse” frames heritage as something elite and aesthetically “original,” a physical fabric to be preserved and, usually, a matter for experts alone. The Tokatlıyan Han resists that frame. Standing in the heart of Beyoğlu in Istanbul, its 130-year “life” refuses to sit still as a single building.",
        "It started as Armenian church property. From there it became a cosmopolitan hotel, then a nationalized commercial arcade, then an abandoned “ghost han,” and today a set of rooms shared by some forty informal independent artists. No single dominant actor produced it, and no single cultural identity claims it. It has always been a hybrid space, co-produced by in-between actors working alongside one another under asymmetricalpower relations. The chain of actors runs from an Ottoman Armenian entrepreneur, Mıgırdıç Tokatlıyan, to an Istanbul-born French-Levantine architect, Alexandre Vallaury; from a multilingual non-Muslim hotel staff to a global travel elite; and on to the roughly forty artists who keep the building alive today. My argument is that the heritage value Tokatlıyan generates belongs to no single culture. It is a continuouslyco-produced hybrid place and belongs to the act of production itself.",
        "This raises the question the paper sets out to answer. What can the 130-year life of the Tokatlıyan Han teach us about co-production as a heritage principle? And can co-production — made possible by the very connections globalization creates — serve as a model for resisting globalization’s standardizing pressures on culture?",
        "Globalization cuts both ways. The same connective power that brought Tokatlıyan his Orient Express clientele in 1895, and that connects today’s artists to international networks, also flattens spaces into copies of one another. My claim is that co-production is not an accidental by-product of this process. It is something the global networks actively make possible — and if we treat co-production as a heritage principle, it may offer a way to turn globalization’s capacity for connection against its own homogenizing effects.",
        {
          "h": "From Hybridity to Co-Production: A Theoretical Framework"
        },
        "To follow how Tokatlıyan changed over time, we should move beyond the theories that put culture into rigid binaries — East against West, local against global. Edward Said’s Orientalism (1978) is the obvious starting point: it shows that culture is inseparable from imperial power, and that “the East” is a discourse constructed by the West as an opposition to its cultural and moral values.. But Said’s binary, for all its force, is insufficient to explain a fluid place like Tokatlıyan or the actors who bring it into existence. Some other thinkers may assist us here. Stuart Hall’s (1991) “global-local dialectic” and Ayfer Bartu’s (1999) work on hybridity both insist that cultural boundaries are permeable. Writing on the spatial heritage of Pera, Bartu (1999) emphasizes exactly this. Bhabha (1994) puts it most sharply: “all forms of culture are continually in a process of hybridity,” and meaning takes shape in that impure “third space.” Mary Louise Pratt (1991) gives these asymmetrical zones of encounter a name — “contact zones,” which she describes as “social spaces where cultures meet, clash, and grapple with each other, often in contexts of highly asymmetrical relations of power” (Pratt, 1991, p. 34).",
        "Tokatlıyan is exactly that kind of contact zone. Space, on this view, is not a passive container but an active process — something socially produced, as Henri Lefebvre (1991) argued in his work on the “production of space” and Edward Soja (1996) in his “thirdspace.” What turns this idea into a usable conservation model is Elinor Ostrom’s (1996) theory of “co-production.” Ostrom developed it for public services, defining it as institutions and citizens acting together to create value. Carried into cultural heritage, it brings us close to Smith’s (2006) “heritage as a practice.”In the context of Tokatlıyan, co-production allows us to define the building not as a merely aesthetic object—a physical shell—but as the very practice of shared life and value creation that different actors sustain within that shell through asymmetrical relations.",
        {
          "h": "Co-Producing the Hotel: In-Between Actors, 1895–1958"
        },
        "The hotel years, from 1895 to 1958, show global networks and multicultural in-between actors building a space together. The hotel was never the infrastructure of one national identity. It was a node in a fluid, border-crossing network (Keyder, 1999), and the hybridity is evident in every register — in the architecture, the cuisine, the languages spoken in its corridors, and even the ownership.",
        "Its founder, Mıgırdıç Tokatlıyan, is the in-between actor in pure form — a man whom Said’s East/West binary cannot contain. An Ottoman Armenian who came from Tokat to Istanbul, he rose through the cosmopolitan world of Pera, then took Russian citizenship to protect his business under the legal privileges of the capitulations (Erdem &amp; Hanilçe, 2019, p. 1374). The land beneath the hotel, and the title to it, belonged to the Üç Horan Armenian Church Foundation. Its architectural identity came from Alexandre Vallaury, the Istanbul-born French-Levantine architect who folded European elegance into local form.",
        "Although the Tokatlıyan Hotel was positioned to host the Western elites arriving in Istanbul via the Orient Express, it was not a passive stage designed merely for “the West’s consumption of the East.” The menu itself is telling: “Cuisine Orientale et Européenne,” hybridity worn openly as both an identity and a commercial strategy (Erdem &amp; Hanilçe, 2019). The hotel came to life through Christofle silverware chosen to meet European standards, furniture imported from Paris, some of the earliest electric light in Istanbul, and the labor of its Greek, Armenian, Jewish, and Turkish staff, who moved among several languages all day (Turan, Özdemir Güzel, &amp; Baş, 2016, p. 408).",
        "This intricate structure was able to exist thanks to the connections established by globalization. Without nineteenth-century port-city globalization (Keyder, 1999), the capital flows, and the diplomatic traffic, Tokatlıyan could have reached neither that clientele nor co-production on that scale. In these years globalization was a constitutive force, and a generative one: it did not so much displace the local as articulate it with the global.",
        {
          "h": "Standardization and Erasure: From Konak Oteli to Ghost Han"
        },
        "Globalization and modernity do not only connect. They can also bear down on a place — homogenizing, standardizing, erasing. Between 1938 and 2022, Tokatlıyan was caught between two pressures at once, the leveling nationalism of the nation-state and the force of global capital, and it largely lost its capacity for co-production. Forced to become one thing, it lost much of the polyphony and richness it had held.",
        "The first tremor came with the First World War. Mıgırdıç Tokatlıyan, by then a Russian citizen, left for France and handed management to his Serbian son-in-law, Nikola Medoviç (Erdem &amp; Hanilçe, 2019; Turan et al., 2016). When a Nazi flag was hung beside the Turkish one, the hotel drew heavy criticism and lost its Jewish clientele. The deeper rupture, however, was policy: a deliberate state effort to liquidate non-Muslim minorities economically. The 1942 Wealth Tax (Varlık Vergisi), and the hardship that followed, pushed the hotel to change hands in the 1950s, to be renamed with the nationalized “Konak Oteli,” and to lose its cosmopolitan spirit (Bartu, 1999; Turan et al., 2016).",
        "A second blow came in 1955, when the Istanbul Hilton opened and replaced Pera’s boutique, hybrid European elegance with standardized American corporatism. Tokatlıyan could not compete with this new “corporate hospitality.” It lost its hotel function entirely in 1958 and was converted into a commercial arcade, the Tokatlıyan İş Hanı. In the process its finest features — Vallaury’s dome and the upper floors — were demolished for profit and replaced with plain reinforced-concrete slabs (Turan et al., 2016, p. 413). The loss was architectural, but it was more than that. It was a concrete demonstration of how a building’s hybrid identity, its spatial narrative, and the co-production woven around its in-between actors are erased once standardization takes hold (Manukyan, 2018).",
        {
          "h": "Co-Production Reborn: Artists, Precarity, and the Zukin Paradox"
        },
        "Early in the twenty-first century, Tokatlıyan is reborn — but from the bottom up, organically, with no official authority or institutional capital steering it. Independent artists seeking affordable shelter in the center of the city rented the empty old hotel rooms on the neglected upper floors, and the building gradually became a kind of artist colony. Today nearly forty of these new in-between actors make painting, music, and performance inside its walls, drawing Tokatlıyan back into the city’s symbolic economy. The clearest sign came in October 2024, with the exhibition “Polyphonic Garden” on the fifth floor that had been sealed for twenty-five years — an announcement, in effect, that the building had once again become a site of polyphonic production (Yiğit, 2025). One of the artists, Kirkor Dabanyan built a ghost of the missing dome out of wire and aluminum foil as a memorial.",
        "It would be easy to romanticize this neglect, but Lowenthal (2000) and McLean (2006) warn us not to. The artists are present on the basis of deep precarity. Their situation is a clear instance of the paradox Sharon Zukin (1982, 1995) identified in urban transformation: artists invest symbolic and cultural value in abandoned buildings, and that very value attracts the capital that eventually displaces them. “Artists are the unwitting advance guard of gentrification,” as she puts it. At Tokatlıyan this cycle is already underway. As the artists rebuild the building’s symbolic value through social media, exhibitions, and the national press, they also turn it into an attractive investment for large commercial actors — among them Galeries Lafayette, whose recent offer for the space the Üç Horan Armenian Church Foundation rejected.",
        "Seen across the whole 130 years, a pattern holds. Tokatlıyan’s wartime exile, the victims of the 1942 Wealth Tax, the artists now living under the threat of rising rents and eviction — every one of the building’s co-producers has worked under some form of precarity. This is the fragility of co-production under globalization, and at the same time its resilience.",
        {
          "h": "Protecting Co-Production: International Models and the “Best Use” Question"
        },
        "The Üç Horan Armenian Church Foundation, which owns Tokatlıyan, is currently conducting a “Best Use” and restoration process for the building (Agos, 2026). In Turkey, and in Beyoğlu especially, these projects usually follow one pattern: the shell is restored while the interior is given over to a luxury boutique hotel or a generic café chain — Narmanlı Han is the cautionary example. Such an approach, however, would entirely erase co-production—the very principle that kept the building alive for 130 years—and would, as Zukin warns, surrender the space to globalization’s standardizing pressure.",
        "There are other ways to proceed though, and the world offers working examples that protect co-production from standardization at the level of ownership itself. The ExRotaprint project in Berlin secured the permanence of the artists and small producers within it by removing the ownership of a former printing factory from the speculative real-estate market and transferring it to a non-profit structure. Liverpool’s Granby Four Streets project and the Artist Space Trust do something similar through legal structures that protect not only the physical building but the social fabric within it.",
        "For Tokatlıyan, then, “Best Use” must be redefined. The measure cannot be financial return alone; it has to begin from the recognition that cultural heritage is a participatory practice (Smith, 2006). Any plan that excludes the in-between actors who are the building’s real spirit — the roughly forty independent artists, the multilingual memory — is not conservation at all. It is cultural erasure. Handled well, the Foundation’s process could do the opposite: rather than restoring a mere “pile of stones,” it could turn Tokatlıyan into a new kind of institutional heritage model, one that protects the human ecosystem and the production within it as carefully as the walls.",
        {
          "h": "Conclusion: Co-Production as a Heritage Principle Against Standardization"
        },
        "The 130-year biography of Tokatlıyan makes the case for a real shift in how we think about cultural heritage and globalization. What I have tried to do is displace the static question conservation usually asks. In place of the Authorized Heritage Discourse’s “What original form should be preserved?”, co-production proposes a better one: “What ongoing practice of shared cultural production should be sustained?”",
        "The building has never belonged to a single nation, a single class, or some generic global identity. It has always been a contact zone, belonging to the unbroken act of production that asymmetrical encounters and multilingual, multicultural in-between actors carry out. Globalization can certainly produce a standardizing monster — the one that demolished Vallaury’s dome and rendered spaces copies of one another. But the same globalization also provides the connections: the ones that link ExRotaprint to Tokatlıyan and carry the artists’ voices out across transnational networks.",
        "In conclusion, accepting co-production as a heritage principle is an effective way of confronting this double-edged nature of globalization. It is possible to use globalization’s capacity for connection as a model against its homogenizing pressures. The future of Tokatlıyan Han lies not in driving away the artists within it and turning it into a generic temple of consumption, but—as throughout its 130-year history—in carrying into the future the polyphonic, fragile, yet resilient co-production practices of border-crossing in-between actors.",
        {
          "refs": [
            "Bartu, A. (1999). Who owns the old quarters? Rewriting histories in a global era. In Ç. Keyder (Ed.), Istanbul: Between the global and the local (pp. 31–45). Rowman &amp; Littlefield.",
            "Bhabha, H. K. (1994). The location of culture. Routledge.",
            "Erdem, Ü. B., &amp; Hanilçe, M. (2019). Mıgırdıç Tokatlıyan, Tokatlıyan Otelleri, Gazinosu ve Lokantası: Cumhurbaşkanlığı Osmanlı Arşivi belgelerine göre. MANAS Sosyal Araştırmalar Dergisi, 8(1), 1367–1390.",
            "Keyder, Ç. (1999). The setting. In Ç. Keyder (Ed.), Istanbul: Between the global and the local (pp. 3–28). Rowman &amp; Littlefield.",
            "Lefebvre, H. (1991). The production of space (D. Nicholson-Smith, Trans.). Blackwell. (Original work published 1974)",
            "Lowenthal, D. (2000). Stewarding the past in a perplexing present. In Values and heritage conservation: Research report (pp. 18–25). Getty Conservation Institute.",
            "Manukyan, M. (2018, February 1). Tokatlıyan artık hayalet han. Agos. https://www.agos.com.tr/tr/yazi/20144/tokatliyan-artik-hayalet-han",
            "McLean, F. (2006). Introduction: Heritage and identity. International Journal of Heritage Studies, 12(1), 3–7.",
            "Ostrom, E. (1996). Crossing the great divide: Coproduction, synergy, and development. World Development, 24(6), 1073–1087.",
            "Pratt, M. L. (1991). Arts of the contact zone. Profession, 33–40.",
            "Said, E. W. (1978). Orientalism. Routledge &amp; Kegan Paul.",
            "Smith, L. (2006). Uses of heritage. Routledge.",
            "Soja, E. W. (1996). Thirdspace: Journeys to Los Angeles and other real-and-imagined places. Blackwell.",
            "Turan, Ç., Özdemir Güzel, S., &amp; Baş, M. (2016). Beyoğlu’nun yitirilen değeri üzerine kurum tarihi çalışması: “Tokatlıyan Oteli.” Akademik Sosyal Araştırmalar Dergisi, 4(34), 400–418.",
            "Üç Horan Vakfı çalışmalarını basınla paylaştı. (2026, April 26). Agos. https://www.agos.com.tr/tr/haber/uc-horan-vakfi-calismalarini-basinla-paylasti-40155",
            "Yiğit, E. (2025). Tokatlıyan Han’da, Tokatlıyan Han’ın sergisi: Polifonik Bir Bahçe. Argonotlar. https://argonotlar.com/tokatliyan-handa-tokatliyan-hanin-sergisi-polifonik-bir-bahce/",
            "Zukin, S. (1982). Loft living: Culture and capital in urban change. Johns Hopkins University Press.",
            "Zukin, S. (1995). The cultures of cities. Blackwell."
          ]
        }
      ]
    }
  },
  {
    "slug": "eleusian-transformation",
    "cover": "assets/writing/covers/elefsina-t.jpg",
    "hero": "assets/writing/covers/elefsina.jpg",
    "section": "essay",
    "date": "2025-12-20",
    "only": "en",
    "en": {
      "title": "Eleusian Transformation: Cultural Policy and Urban Regeneration in Elefsina",
      "excerpt": "An industrial port and an ancient sanctuary: Elefsina, its year as European Capital of Culture, and what came after.",
      "body": [
        {
          "h": "Introduction"
        },
        {
          "h": "Context"
        },
        "Elefsina is a small industrial port situated eighteen kilometers west of Athens at the northwestern tip of the Saronic Gulf, that simultaneously embodies one of Western civilization's most sacred sites and Greece's largest petroleum refinery. The ancient city Eleusis was the sanctuary of Demeter during the Hellenic Era, where the Eleusinian Mysteries were practiced every year representing the myth of Persephone’s abduction from her mother Demeter, descending to Hades and then ascending back to the Earth, her mother. Similarly, Elefsina itself once known primarily for its heavy industry and environmental degradation, now sought to reinvent itself through culture and seeking a new identity culminating in its designation as European Capital of Culture 2023 after de-industrialization. This paper analyzes Elefsina’s cultural governance by focusing on the Culture 21 Plus assessment and the Eleusis 2023 programme. Using the Agenda 21 for Culture framework, it examines how the city's policies address inclusion, heritage, and sustainability. By evaluating both successes and shortcomings, the study explores culture’s role in reshaping Elefsina's post-industrial identity.",
        "Elefsina has a population of approximately 30,000 inhabitants, the majority of whom are of working age (City Population, 2024), and the city’s social fabric also includes active communities originating from Albania, Pakistan and elsewhere. This demographic diversity, combined with the city's industrial heritage, creates what the European Commission monitoring panel described as \"a city in transition\".",
        "The environmental consequences of industrialization are severe. As Katopodis and Halkias (2025) observe, residents \"have to travel 20 km away\" to find swimmable beaches despite Elefsina's coastal location. The Greek debt crisis of 2009 dealt the final blow to the city's productive engine, leaving behind abandoned factories, shipyards, and warehouses alongside persistent environmental degradation. Public perception of Elefsina as a \"disadvantaged industrial city\" has driven outmigration and undermined civic pride, creating urgent imperatives for identity renewal.",
        {
          "h": "Municipal and Cultural Landscape"
        },
        "Prior to the European Capital of Culture designation, the Municipality of Elefsina devoted approximately 5-6% of its annual budget to culture (Eleusis 2021, 2016). Two legal bodies—KEDE and PAKPPA—held responsibility for cultural activities, though as the 2019 self-assessment revealed, their individual goals and strategies could not be easily identified by local stakeholders. The city adopted a ten-year Cultural Strategy (2016–2025) based on the Agenda 21 for Culture framework, representing an attempt to systematize cultural governance.",
        "The Aeschylia Festival, established in 1975 after the famous Greek tragedian Aeschylus, represents the city's primary cultural institution. The festival, which celebrated its 50th anniversary in 2025, consists of theatrical plays, music concerts, film screenings etc. also features many side events like the semi-marathon between Athens and Elefsina.",
        "Elefsina was designated European Capital of Culture for 2021 on December 9, 2016, but postponed to 2023 due to the COVID-19 pandemic, ultimately allowing additional preparation time but also introducing governance challenges that the European Commission monitoring panel documented extensively.",
        {
          "h": "Literature Review"
        },
        "The Elefsina case intersects with several significant theoretical frameworks within cultural policy scholarship. The first concerns culture as urban strategy—the deployment of cultural resources for place-making and regeneration. Evans (2001) documents how cities increasingly position culture as central to economic development, while García (2004) examines the specific mechanisms through which European Capitals of Culture generate urban transformation. These frameworks illuminate both the aspirations and limitations of culture-led regeneration in post-industrial contexts.",
        "The cultural rights framework, established through UNESCO's 2001 Universal Declaration on Cultural Diversity and 2005 Convention on the Protection and Promotion of the Diversity of Cultural Expressions, positions culture not merely as economic resource but as fundamental human right.",
        "Hawkes's (2001) influential argument for culture as the \"fourth pillar\" of sustainable development—alongside economic, social, and environmental dimensions—informs the UCLG framework that Elefsina adopted. The Culture 21: Actions document, adopted in 2015, operationalizes this vision through one hundred discrete actions across nine thematic commitments, providing the evaluative structure for Elefsina's self-assessment exercises.",
        {
          "h": "Reflections and Analysis"
        },
        "The Culture 21: Actions self-assessment exercises conducted in Elefsina in January 2019 and March 2024 provide systematic evidence of cultural policy development. Participants—including politicians, municipal workers, community representatives, cultural professionals, and citizens—attributed scores (1-9) to one hundred discrete actions across nine commitment areas. The 2019 results were compared against a 2015 Global Panel benchmark produced by thirty-four international experts, revealing that Elefsina scored lower than global averages in seven of nine areas (UCLG, 2019).",
        {
          "h": "Cultural Rights"
        },
        "Participants identified a fundamental lack of understanding regarding the definition of \"Cultural Rights\" itself, alongside an absence of applied policies enabling vulnerable groups to participate in or promote their cultures. No guiding text on cultural rights, freedoms, and responsibilities existed from the Municipality.",
        {
          "h": "Heritage, Diversity and Creativity"
        },
        "While two legal bodies (KEDE and PAKPPA) manage cultural activities during that time, participants could not identify their individual goals and strategies. The city's cultural policy was described as \"too generic and not tailored to the needs of Elefsina\". Participants noted a lack of knowledge regarding the amount and purpose of the cultural budget, and insufficient policies supporting diversity or interaction between science and arts.",
        {
          "h": "Culture and Education"
        },
        "Participants were content with the range of art forms taught in schools accessible to all ages but they also identified low scores for cultural management and policy training opportunities, low engagement in artistic production through residencies or commissions for schools, and a lack of platforms bringing together public, civic, and private actors in culture and education.",
        {
          "h": "Culture and Environment"
        },
        "Remarkably, Culture and Environment was the only commitment area where Elefsina exceeded global benchmarks despite the environmental pollution that the city is known for.",
        "This reflects all the work that had been done to clean up the environment. Citizens’ initiatives for sustainable use of public space were supported, however, the lowest score went to coordination between local groups and municipal departments. Examples of good practice included local pro-environmental movements active especially in the 1970s-1990s, recycling strategy participation in EU-funded programs, and actions for alternative agro-food spaces.",
        {
          "h": "Culture and Economy"
        },
        "This commitment received the lowest score from the self-assessment. Participants noted that local economic strategies do not account for cultural economy because so much activity is volunteer-led. There is no local tourism model, and not-for-profit cultural projects do not benefit from financing mechanisms. The group identified a need to develop a legal framework for volunteering so that permanent positions would not be filled by volunteers.",
        {
          "h": "Culture, Equality and Social Inclusion"
        },
        "While some civil society organizations worked on anti-racism, more work was needed on cultural rights of the LGBTQ community according to the self-assessment. Many community and folklore associations existed supporting local culture, but there was a lack of collaboration between them. Participants identified lacking cultural policies on social inclusion and conflict resolution, no specific actions or strategies for intergenerational programs, and more work needed on accessibility.",
        {
          "h": "Culture, Urban Planning and Public Space"
        },
        "This was the only area matching global averages. The highest score went to work on documenting and recording cultural monuments, followed by recognition in local urban planning of cultural heritage significance. Participants identified a need for local transport design integration.",
        {
          "h": "Culture, Information and Knowledge"
        },
        "Even though the legislation guaranteeing freedom of expression received a high score, participants noted more work was needed to tie the municipality into national and international programs, no training existed for cultural professionals on copyright or open source technologies, and no public policies promoted cultural democracy. Examples of good practice included a violence against women program, supporting minority cultures through celebration of Ramadan in the municipal stadium and cricket games for the Pakistani community, and activities by Folklore Associations and PAKPPA. Proposed measures included establishing a central information portal, founding a Municipal Theatre, creating a local hackers space, and greater engagement of minorities in local planning.",
        {
          "h": "Governance of Culture"
        },
        "Participants emphasized the need for a long-term strategy and cultural policy that is realistic, alongside a cross-sector network or platform for stakeholders to communicate. Also, a significant structural challenge was identified: public cultural activity in Greece is subject to the same procurement rules as major structural contractors, and public bodies in Elefsina struggled to apply the legal framework, suggesting a need for more flexibility.",
        {
          "h": "2023 Eleusis Programme"
        },
        "The European Capital of Culture program, covering 346 days, comprised 130 projects (termed \"Mysteries\") including 465 events across seventeen artistic categories. The program engaged 580 artists, 137 international and 192 Greek stakeholders, and reached over 20,000 participants. The artistic vision, \"Mysteries of Transition,\" drew upon the ancient Eleusinian Mysteries as metaphor for hoped-for transformation, focusing on three thematic axes: People/Society, Environment, and Labour (2023 Eleusis, 2022).",
        {
          "h": "Elefsina Manifesto"
        },
        "The Elefsina Manifesto, developed with Culture Action Europe during the June 2023 \"Beyond the Obvious\" conference, articulates a comprehensive framework centered on care as fundamental ethical and political principle with the declaration “To Care is to Act”. The manifesto identifies eight interconnected domains: Care for Climate (environmental sustainability through culture); Care and Borders (mobility, migration, cross-cultural exchange); Care for the Commons (preserving and sharing cultural resources); Communities of Care (inclusive social networks); Care and Mental Health (culture's role in wellbeing); Care and Youth (intergenerational dialogue); Care for the Work of Culture (fair conditions for cultural workers); and Curating Care (ethical curatorial practice).",
        {
          "h": "Flagship Projects"
        },
        "Key flagship projects included Mystery_29 \"Elefsina Raw Museum\" by Erato Koutsoudaki, serving as the People/Society axis flagship and exploring the city's industrial and social heritage through a satellite exhibition at the Benaki Museum before moving to Elefsina. Mystery_111 \"Eleusis Terracotta Army\" by Juan Sandoval functioned as the Labour axis flagship, creating clay work helmets representing workers of the Thriasio Plain displayed at the historic Iris Factory. Mystery_99 \"The ARK\" by Belgian collective Timecircus served as the Environment axis flagship—a 3,000-kilometer pilgrimage from Antwerp to Elefsina embodying environmental consciousness and described as \"the longest ever pilgrimage in the 4,000 years history of the city\" (2023 Eleusis, 2022).",
        {
          "h": "Legacy Projects"
        },
        "The program identified intangible cultural infrastructures designed to continue beyond the title year. The Free University of Elefsina (IN SITU), partnering with the University of Patras, functions as an open-air educational platform inviting residents to lifelong learning through seminars held within city landmarks. Cultterra, a youth-led initiative created in 2019 with ECoC support, empowers younger generations in the city's cultural life, including creation of the local skate park. HeritACT, funded by the European Union, introduces sustainable design solutions to reactivate urban heritage sites. SYNIKISMOI Festival focuses on Elefsina's diverse neighborhoods and refugee history. Cine Eleusis restores a historic cinema into a documentary film and moving image hub (2023 Eleusis, 2022). Most of these legacy projects were piloted during 2017-2022, allowing them to mature \"in dialogue with the place\" before becoming self-standing events.",
        {
          "h": "Critiques"
        },
        "Critical analysis reveals significant tensions between official narratives and local experiences. Katopodis and Halkias (2025), in their ethnographic study, describe Elefsina as a \"counter-site\"—a space that simultaneously reflects and distorts social realities. They argue that the ECoC deployed environmental and human destruction as aesthetic material, \"fetishizing\" industrial ruins while obscuring ongoing exploitation. Local graffiti reading \"Shit on the Capital of Culture\" captured grassroots resistance to official transformation narratives (Katopodis &amp; Halkias, 2025). The concept of \"art-washing\" applies particularly to contexts where major polluters—TITAN and Hellenic Petroleum—provided sponsorship while being celebrated as heritage.",
        {
          "h": "Aftermath of ECoC"
        },
        "Two years after the title year, evidence suggests a mixed legacy. The Ministry of Culture acquired the Old Oil Mill Factory for a new archaeological museum, while Culture Next Network membership secured renewed Creative Europe funding for 2025-2028.",
        "Notably, the 2023 Eleusis organization continues operating beyond the title year, coordinating with the Municipality at tourism exhibitions and international conferences. This unusual arrangement raises questions about institutional absorption of ECoC-developed capacity. Civil society shows promise: the youth group Cultterra won the Philippe Grombeer Award for their Arkopolis work (UCLG Agenda 21, 2024). However, whether cultural momentum represents genuine transformation or a temporary phase dependent on exceptional funding remains uncertain as Elefsina approaches the end of its ten-year Cultural Strategy.",
        {
          "h": "Conclusion"
        },
        "Elefsina's cultural transformation demonstrates the potential of local engagement and symbolic reuse of industrial heritage. The ECoC delivered tangible outcomes: new infrastructure, legacy programs with secured financing, and international network integration. Yet institutional frameworks remain fragile. The systematic underdevelopment revealed in 2019 reflects structural challenges that cultural programming alone cannot resolve.",
        "For the cultural policy field, Elefsina illustrates both how small industrial cities can use culture for identity renewal and the limitations of volunteer-based, under-funded systems. Critical perspectives remind us that culture-led regeneration may aestheticize rather than address structural inequalities. Moving forward, Elefsina must operationalize its \"Culture of Care\" principles while consolidating institutional capacity. The Persephone myth—descent followed by transformative return—provided the ECoC's central metaphor. Whether Elefsina's own transformation proves lasting depends on broader political, economic, and environmental conditions within which culture operates.",
        {
          "h": "Acknowledgement"
        },
        "Parts of this paper were supported by the use of ChatGPT. The AI tool was used exclusively to assist with grammar checking, bibliographic formatting, and structural clarity. All research, critical analysis, and arguments were developed independently by the author. The final content, interpretations, and conclusions are entirely the author’s own responsibility.",
        {
          "refs": [
            "2023 Eleusis. (2022). 3rd monitoring report: European Capital of Culture. Elefsina.",
            "Aeschylia Festival. (2025). Aeschylia 2025 Programme. https://2023eleusis.eu",
            "City Population. (2024). Elefsína (Municipality, Greece): Population statistics, charts, map and location. https://www.citypopulation.de/en/greece/admin/attica/0602__elefsína/",
            "Culture Action Europe. (2023). The Elefsina Manifesto: Handle with Care: Envisioning a Culture of Care.",
            "Eleusis 2021. (2016). Transition to EUphoria: Final Candidacy Bid Book.",
            "Evans, G. (2001). Cultural Planning: An Urban Renaissance? Routledge.",
            "García, B. (2004). Cultural Policy and Urban Regeneration in Western European Cities. Local Economy, 19(4), 312-326.",
            "Hawkes, J. (2001). The Fourth Pillar of Sustainability: Culture's Essential Role in Public Planning. Cultural Development Network.",
            "Katopodis, S. &amp; Halkias, A. (2025) Between national(ist) desires, digital glamour, and everyday destruction: Eleusis as a European Capital of Culture (2023). Inscriptions, 8(1), 11-27.",
            "UCLG Agenda 21. (2024). Arkopolis: An Ark of Eternal Youth and Culture. https://obs.agenda21culture.net",
            "UCLG Committee on Culture. (2019). Review of Elefsina's Culture 21: Actions self-assessment.",
            "UCLG Committee on Culture. (2024). Elefsina pilot city programme: final report (Culture 21 Plus).",
            "UNESCO. (2001). Universal Declaration on Cultural Diversity."
          ]
        }
      ]
    }
  },
  {
    "slug": "from-cloud-to-mine",
    "cover": "assets/writing/covers/atlas-t.jpg",
    "hero": "assets/writing/covers/atlas.jpg",
    "section": "essay",
    "date": "2025-12",
    "only": "en",
    "en": {
      "title": "From Cloud to Mine: Reading Artificial Intelligence as a Colonial Power",
      "excerpt": "A response to Kate Crawford's Atlas of AI: why artificial intelligence starts in the mine, not in the cloud.",
      "body": [
        "\"Artificial intelligence is a registry of power\" (8). This declaration from Kate Crawford's Atlas of AI encapsulates her intervention into critical technology studies: AI cannot be understood through the immaterial metaphors—clouds, networks, neural pathways—that typically structure its discourse. Instead, Crawford insists that AI must be grasped as fundamentally material, extractive, and embedded within historical patterns of colonial exploitation. Her introduction and opening chapter, \"Earth,\" establish this framework by tracing connections between contemporary lithium extraction in Nevada, Victorian-era resource harvesting, and the imperial cartographies that contemporary AI systems replicate and extend.",
        "Crawford's geographic displacement from Silicon Valley to Silver Peak's mining country is methodologically deliberate. She observes that San Francisco \"was built from the gains of pulling gold and silver out of the lands of California and Nevada in the 1800s\" (26), establishing explicit continuity between historical and contemporary extraction. The lithium brine pumped from Nevada's underground reserves feeds Tesla's battery production, linking ruined mining landscapes to electric vehicles marketed as environmental progress. Crawford notes that \"the business of mining has only been profitable because it does not have to account for its true costs: including environmental damage, the illness and death of miners, and the loss to the communities it displaces\" (26). This externalization of costs—environmental, human, temporal—characterizes the entire AI supply chain, from Congo's conflict minerals to Mongolia's toxic rare earth processing lakes.",
        "The text's theoretical force emerges through Crawford's invocation of colonial infrastructure. Victorian submarine telegraph cables, insulated with gutta-percha harvested from Malaysian forests, \"mark out the early colonial networks between the centers and the peripheries of empire\" (38)—routes that contemporary fiber-optic cables largely replicate. Drawing on Lewis Mumford's concept of the \"megamachine,\" Crawford argues that \"artificial intelligence is another kind of megamachine, a set of technological approaches that depend on industrial infrastructures, supply chains, and human labor that stretch around the globe but are kept opaque\" (48-49). This opacity is constitutive rather than accidental: the apparent autonomy of AI systems depends precisely on the invisibility of the human and environmental costs that produce them.",
        "Crawford's most significant contribution lies in her identification of AI's epistemological colonialism. She observes that AI scientists seek not merely to map the world but \"to be the atlas—the dominant way of seeing. This colonizing impulse centralizes power in the AI field: it determines how the world is measured and defined while simultaneously denying that this is an inherently political activity\" (11). Just as imperial cartographies imposed European frameworks upon colonized territories, AI classification systems normalize particular ways of seeing while marginalizing others. Crawford's closing image—Blair, a Nevada ghost town destroyed by the mining practices that briefly sustained it—functions as warning about extraction-based technological regimes. By tracing AI from cloud to mine, Atlas of AI reveals the asymmetries of power embedded in systems presented as neutral tools of optimization.",
        {
          "refs": [
            "Crawford, Kate. Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence. Yale University Press, 2021."
          ]
        }
      ]
    }
  },
  {
    "slug": "celestial-voices-of-silence",
    "cover": "assets/writing/covers/pinkfloyd-t.jpg",
    "hero": "assets/writing/covers/pinkfloyd.jpg",
    "section": "essay",
    "date": "2015-01-12",
    "only": "en",
    "en": {
      "title": "Celestial Voices of Silence",
      "excerpt": "Pink Floyd, silence and the space between sounds: on Live at Pompeii and the echoes of a distant time and space.",
      "body": [
        {
          "h": "Echo of a Distant Time"
        },
        "When Adrien Maben went on a holiday to Italy, it has been six months since Pink Floyd rejected his idea of combining their music with the work of contemporary artists. He has also lost his hope when he lost his passport in Pompeii. As he get back there, he noticed that the ambiance and “acoustics were magically enhanced by the buzz of insects and the shrill cries of hundreds of bats flying overhead”. The band loved this anti-Woodstock idea and travelled to Pompeii with all their equipment and crew.There, in the middle of grassed-over ruins of the ancient city,Pink Floyd was giving a concert to nobody which starts and ends with Echoeslike a loop gets back to where it starts.The first verse of the song creates an ambiance of ancient eras and through the echo from a distant timeit reaches out today when strangers passing in the street on the second verse. In director's cut DVD, an empty metro station and escalators points out that solitude and a careful eye can catch that time is going backward.  \"For Waters the main point is the loneliness of this first attempt to ascend toward the light. Alienation here appears as a metaphysical, individual experience that is far older than humankind itself.\"(70) declares Ed Macan about Echoes in his work \"Theodor Adorno, Pink Floyd and the Psychedelics of Alienation\". The song carries us from past to present and then back to past, but in an impossible way:",
        {
          "q": "Adorno denied that any such return to a pre-alienated mode of experience was available through music or other art forms. “The belief that the archaicsimply lies at the aesthetic disposal of the ego—in order that the ego might regenerate itself through it—is superficial,” he wrote. This is because history “has crystallized the firm contours of the ego” in ways that prevent listeners from truly taking leave of their ordinary modes of consciousness. Pink Floyd might set up their equipment andplay in the middle of an ancient Roman amphitheater, for instance (as they did in the filmPink Floyd Live at Pompeii) but, Adorno would insist, no musical experience could possibly allow a modern listener to experience the world as it was experienced by the ancients (63)."
        },
        "Due to their erotic art, it is widely believed by Christians that Pompeii has been punished by God. Since he turned his back to them and took their words, Pink Floyd salutes them while no one speaks and no one tries.As they play Set the Controls for the Heart of the Sun, plaster-cast dead bodies can be seen on the projection screen behind Rick Wright while Roger Waters sing his song:",
        {
          "q": "Witness the man who raves at the wall\nMaking the shape of his questions to Heaven\nWhether the sun will fall in the evening\nWill he remember the lesson of giving?"
        },
        "Every song they choose to play there can be perceived as a devoting to people of Pompeii and this dedication is sensed clearly while they play Saucerful of Secrets in a regardful manner.  The first part of the song consists of four sectionsthat Andy Mabbet states as:",
        {
          "q": "According to David Gilmour, the first part, ‘Something Else’, derived from a recording of a very closely miked cymbal, describes preparations for war. ‘Syncopated Pandemonium’ (3′59″) is a Nick Mason drum pattern, recorded to tape then cut and re-spliced, over which Gilmour abuses his guitar with a microphone stand, and represents the battle itself. There is a cross-fade into ‘Storm Signal’ (7′02″), with morekeyboard-generated noises, which is the aftermath. Finally, ‘Celestial Voices’ (8′39″), all sweeping organ and dreamy vocalese, which one can honestly say is quite beautiful, is thus the requiem. Live, this section would, where available, be played on the venues’ pipe organs (598-602)."
        },
        "While they play the requiem for the ancient people of Pompeii losing their battle against nature, on the original film we see frescos survived from lava. Most of the art represented in these scenes are men and women with their mouths open like trying to say something and Pink Floyd gives them their voices back.(See fg. 1) In the director's cut version of the concert, it can be seen that one of these silent sculptures turns into David Gilmour's face and then he starts to sing.They create an impression that they give a sound to ones who cannot speak, even to a dog! Mademoiselle Nobs is a song which sung by a dog and she has done so well that they name the song after her while the original name of the song was Seamus. Although they dub the silent ones, band members are not really willing to speak for themselves. The harder Maben forces them the more reticent they get and eventually, during one of these conversation attempts, Nick Mason reacts against him: “Adrian, this has got to stop. This attempt to elicit conversation out ofthe chapsis doomed to failure. They know you're trying to get them to talk.” They play with the words, parry the questions and give ambiguous answers on purpose.",
        {
          "q": "For us to share a language and understand one another, we must suppose that we’re using words in more or less the same way, and that the meanings of our words are shared in common. If you understand me when I say “I see the see saw”, you must know what I mean by “the see saw.” But if by “the see saw” what I mean is one of my ideas, and not something in the public realm, you can’t possibly know how I’m using the word. It would refer to something only I can experience, and therefore you wouldn’t have a clue what I’m talking about(109)."
        },
        "This is what Scott Calef accounts for Roger Water’s answers to questions with another question like:",
        "- Are you fairly happy about the film?",
        "- What do you mean \"happy\"?",
        "- Do you feel it's going in a direction which is interesting? Or not?",
        "- What do you mean \"interesting\"?",
        {
          "h": "Echo of a Distant Space"
        },
        "Here is the plot of Director’s Cut version: At first, there is nothing to see but we hear someone breathing and a rhythmical voice like heartbeat.  Then stars and a satellite appears in space. A space shuttle launches and moves away as we zoom in on Milky Way, then planets of our solar system, then the earth and then finally amphitheater of Pompeii. Concerts begins, we see that black sculpture turns into David Gilmour … concert ends, we see that black sculpture again (which looks like watching the concert amazedly) as we zoom out from amphitheater, earth, solar system and Milky Way. At the end of the credits, black scene again with breathing and heartbeat. When I first realized this pattern, it made me feel like an astronaut coming across the sound waves of a concert, somewhere in space. Since Pompeii is a long-abandoned and quiet place, in an amphitheater with good acoustics, their sound waves could’ve reach clearly without merging other sound waves (Although this is not scientifically correct, it was widely believed back then that sounds can exist in space forever). Also the last lyrics of the concert is “so I throw the windows wide and call to you across the sky”.",
        "The DVD cover of Live at Pompeii Director’s Cut (see fg.2) was corroborating my idea with planet-like spheres on orbit-like circles around Roger Waters and his gong. In this gong scene-probably the most famous scene from the movie- since the sun is just behind the gong, it seems like Waters is striking the sun. (see fg.3) That’s why the DVD cover looks like a solar system.",
        "There are so many people who think that Pink Floyd is related with space in some way and even their genre iscalled space rock sometimes.",
        {
          "q": "Although Waters, in particular, came to reject this association, the Floyd took their audiences on a wild ride into outer as well as inner space. The band sonically evoked the everlasting void—the cold emptiness and invisible darkness which, though nothing, separates everything fromeverything.(Calef, 104)."
        },
        "Even though he refuses this space connection, Pink Floyd has added a tag line written “Still First in Space” to their 40th anniversary poster (see fg.4).",
        {
          "q": "The climax and “breakthrough” passage of “Set the Controls” are not one and the same. The “rocket liftoff” climax blasts the music into oblivion, and the song begins to reassemble itself as Waters plays a trebly restatement of the main riff. The guitar and organ return, but their parts dissolve into a series of buzzes, wooshes, and Morse-code like signals that, for the Apollo 11 generation (and the 2001: A Space Odyssey generation), would have evoked a lonely trip through the depths of outer space. This is the breakthrough passage, the moment of maximum alienation, the moment when the song’s basic pitch and rhythm content dissolve into pulsating ribbons of sound (Macan, 69)."
        },
        "Apart from these, there is a widespread rumor that Echoes issynchronized with Stanley Kubrick’s 2001: A Space Odyssey.The song andThe Jupiter and Beyond the Infinite sequence of the film has almost the same length and music matches with scene changings. Josef Steiff mentions it on his article titled Mashups and Mixups: Pink Floyd as Cinema:",
        "“ ‘Echoes’ may actually be a better music score for this portion of 2001 than the music Kubrick chose, which is perhaps why, whenAdrian Maben re-edited (remixed?) his 1972 film Pink Floyd: Live at Pompeii (Director’s Cut, 2003), he added images of our solar system” (39).",
        "Whether in our inner space or outer space, Pink Floyd creates its own empty spaces not to be filled in constantly. Every experience of Pink Floyd is a new way to fill in. In his writing Wish You Were Here (But You Aren’t): Pink Floyd and Non-Being,JereO’neillSurber explains how they do it:",
        {
          "q": "One could even mention how odd the punctuation in the written lyrics is and how the simple movement of a comma or period would change the whole meaningof the line or verse. Rarely does a Pink Floyd song tell a coherent story or express somesingle emotion or experience. Rather, most seem like ‘loosely woven’ collages of images,metaphors, and interrupted ‘half-thoughts’. (115)."
        },
        "It becomes more meaningful when kept perspective with these lines: “Being has a hole in it. And the hole is your very self. [… Pink Floyd] is about black holes and dark sides and shadows; it’s about hanging on in somewhat noisy desperation, but the noise has to be closely arranged for the maximum effect (Auxier, 116-17)",
        {
          "h": "Figures"
        },
        {
          "img": "assets/writing/celestial/figure-1.jpg",
          "alt": "Frescoes and statues of Pompeii in Live at Pompeii (1972)",
          "cap": "Figure 1. Frescoes and statues of Pompeii in Live at Pompeii (1972)"
        },
        {
          "img": "assets/writing/celestial/figure-2.jpg",
          "alt": "DVD cover of Live at Pompeii: The Director’s Cut",
          "cap": "Figure 2. DVD cover of Live at Pompeii: The Director’s Cut"
        },
        {
          "img": "assets/writing/celestial/figure-3.jpg",
          "alt": "Roger Waters striking the gong",
          "cap": "Figure 3. Roger Waters striking the gong"
        },
        {
          "img": "assets/writing/celestial/figure-4.jpg",
          "alt": "Pink Floyd’s 40th anniversary poster: “Still First in Space”",
          "cap": "Figure 4. Pink Floyd’s 40th anniversary poster: “Still First in Space”"
        },
        {
          "refs": [
            "Auxier, Randall E. “It’s All Dark: The Eclipse of the Damaged Brain” Reisch, 116-33",
            "Cage, John. Silence: lecturesandwriting. WesleyanUniversityPress, 1967.",
            "Calef, Scott. “Distorted View: A Saucerful of Skepticism”. Reisch, 104-10.",
            "Mabbett, Andy. Pink Floyd: The Music and the Mystery. Music Sales. Kindle Edition, 2010.",
            "Macan, Ed. \"Theodor Adorno, Pink Floyd and the Psychedelics of Alienation\". Reisch, 59-73.",
            "Pink Floyd: Live at PompeiiDir. AdrianMaben. Perf. David Gilmour, RogerWaters, Richard  Wright andNick Mason. Mutual Film, 1972. DVD",
            "Pink Floyd: Live at Pompeii: Director'sCut.Dir. AdrianMaben. Perf. David Gilmour, Roger Waters, Richard Wright andNick Mason. Universal, 2003. DVD",
            "Reisch, George A., ed. Pink Floyd andPhilosophy: CarefulwiththatAxiom, Eugene!. Vol.  30. Open Court Publishing, 2007.",
            "Steiff, Josef. “Mashups and Mixups: Pink Floyd as Cinema”. Reisch, 35-40.",
            "Surber, Jere O’Neill. “Wish You Were Here (But You Aren’t): Pink Floyd and Non-Being”. Reisch, 110-16"
          ]
        }
      ]
    }
  },
  {
    "slug": "courtesy-of-apollo",
    "section": "free",
    "date": "2026",
    "only": "en",
    "cover": "assets/writing/apollo/apollo-01-t.jpg",
    "en": {
      "title": "Courtesy of Apollo",
      "excerpt": "A love story, granted by Apollo himself: from a wish at Didyma to a lyre among the ruins of Kaunos.",
      "body": [
        {
          "img": "assets/writing/apollo/apollo-01.jpg",
          "alt": "Playing the lyre among the columns of the Apollo sanctuary at Kaunos"
        },
        "This is a love story, and I believe it was granted by the god Apollo himself. I am going to tell you about the journey my boyfriend and I took to Kaunos. But before that, I have to take you to another ancient site first: Didyma.",
        "Having read so much about the oracles of Apollo, I was thrilled to finally see one of their most famous sanctuaries. As I walked among those gigantic columns, I imagined myself as one of the Milesians, waiting in line, seeking answers through the magical fumes. My walk led me to an old well; I sat beside it and looked inside. As my eyes adjusted to the dark, I realized people had thrown money into it. So I did the same, saying: \"Dear Apollo, bring some beautiful adventures into my life.\" And so He did.",
        "Three days later, I was at a social gathering where I met a musician. He wanted to compose a song for a game I was developing. I fell in love with the song, and eventually with him. A year later, we are in a relationship and on our way to our first trip together: to Kaunos, to offer our gratitude to Apollo.",
        "But you do not simply arrive at Kaunos. You must earn it. First you step into a small boat and let the Dalyan river carry you across, watching the Lycian rock tombs carved into the mountains. Then you climb beneath the blazing sun, up through olive trees and warm stone, until the ancient city welcomes you and the modern world falls quiet behind.",
        "We felt we had come here not as tourists, but as pilgrims of a kind. Among the ruins stands what remains of a sanctuary to Apollo, you know, god of music and of the sun. And we had carried a lyre the whole way, for exactly this. My boyfriend sat down among the fallen columns, in the full midday sun, and began to play.",
        "As the strings sounded, the site answered back: sheep grazing between the stones, birds, the wind moving through the olive branches. For a moment it was impossible to tell where the offering ended and the place began. The lyre was live, and it felt as though the ruins were alive too, and the two were speaking the same language. We chose to read this as a reply from Apollo: \"You are welcome. Now go, make each other happy, and spread it through music.\"",
        "Aye aye, Apollo.",
        "<em>Kaunos, Dalyan, Muğla, Türkiye</em>"
      ]
    }
  },
  {
    "slug": "the-egos-finest-hour",
    "cover": "assets/writing/covers/egos-t.jpg",
    "hero": "assets/writing/covers/egos.jpg",
    "section": "free",
    "date": "2026",
    "only": "en",
    "en": {
      "title": "The Ego's Finest Hour: A Few Notes on Humour as Defence",
      "excerpt": "\"Beline kuvvet usta!\" A short note on embarrassment, Freud, Bergson, and turning a misfire into a poem.",
      "body": [
        "When a construction worker told me his team had carried four tons of roof tiles that day, I knew I had to say something. My mother had warned me: don't be too formal with them, just say \"Eyvallah usta.\" Simple enough. But in the half-second between his sentence and mine, my brain ran a small, catastrophic search for the appropriate response, and came back with: \"Beline kuvvet usta!\" Which, loosely translated, means something like \"strength to your loins.\"",
        "I wrote a poem about it later. This is something I do. When an embarrassing or absurd moment happens to me, something shifts almost immediately, before the shame fully lands, I am already watching the scene from a slight distance, thinking: “Oh, this is going to be a good one, we are going to laugh so hard.” The poem comes later, but the framing begins in real time. Freud describes humour as the highest of the defensive processes (Freud, 1927): the ego refuses to be distressed by reality and insists on finding it comic. But in my experience, the distress doesn't disappear. When I retold the story to my friends right after it happened, I was covering my face out of embarrassment and laughing at the same time. The humour didn't cancel the embarrassment. It just made room for both.",
        "Bergson argues that we laugh when we see something living behave like a machine (Bergson, 1911). His classic example is a person who, instead of responding fluidly to a situation, gets stuck in a repetitive or rigid pattern as if the gears of social life have jammed. So what happened in my interaction with the construction worker is almost a textbook case: there was a social script available somewhere, but when my brain attempted to retrieve it, it failed under pressure, and defaulted to something mechanical and misfiring. The comedy lives exactly in that gap, in the fact that my brain under pressure stopped being flexible and started just outputting.",
        "Writing a poem about it required me to reconstruct the exact sequence of my own cognitive failure, the search, the panic, the misfire, and present it as a small performance for others. There is a second layer of distance there. I am not just laughing at what happened. I am building a little machine out of my own embarrassment and handing it to people to operate. My friends laugh; I laugh watching them laugh. Bergson's mechanical encrusted on the living, but the living one built the machine herself.",
        "Which brings me back to Freud, and the part of his argument I keep returning to: he says that in humour, the ego speaks to the distressed self almost like a parent: “Look, this is all the world amounts to, it's worth laughing at.” What I notice in my own practice is that this parental voice arrives early. Not after the shame, not as consolation, but almost simultaneously with the event, already composing. The poem isn't how I processed \"beline kuvvet.\" The poem was already happening while I was shouting it.",
        "I think what I am describing is a particular kind of authorship, one that begins in the middle of the embarrassing moment itself, not afterwards at my desk. The poem is almost a byproduct. The real act is the reframing: deciding, before the shame has fully arrived, that this will be a story worth telling. Freud says humour is the ego's refusal to be distressed. But in my experience it is something slightly different: it is a negotiation, not a refusal. The distress gets to stay. It just has to share the room with laughter.",
        "And I think the laughter is, at least partly, about other people. I don't write these poems to process things privately. I write them because I already know, in the moment of the misfire, that someone else is going to recognise something in it, another brain that has run a panicked search and returned the wrong answer. The sharing is not incidental to the comedy. It might be the whole point. Bergson called laughter a social gesture, a corrective signal sent from a group to one of its members. But when you hand your own embarrassment to a group and say “Here, laugh at this,” something stranger happens. You are the one sending the signal. The correction turns into an invitation.",
        "The construction worker never responded to my “Beline kuvvet usta!”, for the record. He just nodded slowly, maybe processing, and went back up to the roof. I like to think that he told the story to his coworkers at he roof and they laughed together too.",
        {
          "refs": [
            "Bergson, H. (1911). Laughter: An essay on the meaning of the comic (C. Brereton &amp; F. Rothwell, Trans.). Macmillan.",
            "Freud, S. (1961). Humour. In J. Strachey (Ed. &amp; Trans.), The standard edition of the complete psychological works of Sigmund Freud (Vol. 21, pp. 159–166). Hogarth Press."
          ]
        }
      ]
    }
  },
  {
    "slug": "musadenizle-guluyorum",
    "cover": "assets/writing/covers/musadenizle-t.jpg",
    "hero": "assets/writing/covers/musadenizle.jpg",
    "section": "free",
    "date": "2026",
    "only": "tr",
    "tr": {
      "title": "Müsadenizle Gülüyorum",
      "excerpt": "İki kısa şiir: bir tadilat, bir havalimanı ve yanlış zamanda verilen iki cevap.",
      "body": [
        {
          "h": "1."
        },
        {
          "poem": "Doluda evimin çatısı yıkılmıştı\nUfukta büyük bir tadilat süreci vardı\nAnnem dedi ki \"ustalarla sizli bizli konuşma\"\n\"Biliyorum kibarlıktan yapıyorsun, ama mesela de ki 'eyvallah usta'\""
        },
        {
          "poem": "Bir gün bi usta geldi, \"abla 4 ton kiremit taşıdık\" dedi\nZihnim uygun bir cevap arayışında teyakkuza geçmişti\n\"Ellerinize sağlık\" diyemezdim, samimiyetsizdi\n\"Kolay gelsin\" ise yeterli hissettirmedi"
        },
        {
          "poem": "Zaman geçiyor, usta cevap bekliyordu karşımda\nPanik hali zihnimi ele geçirmiş, \"bi şey de artık!\" diye bağırmakta\nBeynimle dilim arasındaki mesafe kısaldı ve şevkle haykırdım:\n\"BELİNE KUVVET USTAAA!!\""
        },
        {
          "h": "2."
        },
        {
          "poem": "Havalimanında güvenlik bana dedi ki,\n\"Ellerinizi açar mısınız hanımefendi\"\n\"Ne?\" dedim, \"memelerimi mi?\""
        },
        {
          "poem": "Çünkü üstümde silikon meme bandı vardı\nDedim herhalde xrayde çıktı\nPanikle ekledim, \"burada mı?\""
        },
        {
          "poem": "Kadın şaşkın şaşkın bana baktı\nSonra bastı kahkahayı\n\"Hayır hanımefendi, avuçlarınızı\""
        },
        {
          "poem": "\"Haa\" dedim kikirdedik karşılıklı\nSonra avuçlarıma sürmeden bıraktı\nHerhalde dedi \"kim verir buna patlayıcı\""
        }
      ]
    }
  },
];
