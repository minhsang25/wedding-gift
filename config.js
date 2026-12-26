/* =====================================================================
   💍  EDIT THIS FILE TO PERSONALIZE THE WEBSITE
   ---------------------------------------------------------------------
   Everything your sister sees (names, messages, photos, gifs) is set
   here. You don't need to touch index.html, style.css or main.js.

   Tips
   - Keep the quotes "..." around text. Put a comma after each item.
   - Use \n inside a message for a line break.
   - {bride}, {groom} and {from} get replaced with the names below.
   - Every text exists twice: in `text.en` (English) and `text.vi` (Tiếng Việt).
   ===================================================================== */

window.WEDDING_CONFIG = {

  /* ---------- NAMES ------------------------------------------------- */
  brideName: "Mai",            // how her name is DISPLAYED
  groomName: "Hà",             // how his name is DISPLAYED
  fromName: "Otis",            // you

  // Answers accepted on the "Enter your name" page.
  // Matching ignores UPPER/lower case, Vietnamese accents and extra spaces,
  // so "Hà", "ha" and "HA" all match "ha". Add every version you'd accept.
  acceptedBrideNames: ["mai"],
  acceptedGroomNames: ["ha"],


  /* ---------- LANGUAGE ---------------------------------------------- */
  // Language shown on the first visit: "en" or "vi".
  // The EN / VI button (top-right) switches it, and the choice is remembered.
  defaultLanguage: "en",


  /* ---------- PHOTOS ------------------------------------------------ */
  // Wedding photos shown on the TV (landscape 4:3 works best)
  tvPhotos: [
    "assets/photos/tv-01-cowboy.jpg",
    "assets/photos/tv-02-studio.jpg",
    "assets/photos/tv-03-cowboy.jpg",
    "assets/photos/tv-04-garden.jpg",
    "assets/photos/tv-05-cowboy.jpg",
    "assets/photos/tv-06-white-tux.jpg",
    "assets/photos/tv-07-beach.jpg",
    "assets/photos/tv-08-lotus.jpg"
  ],
  tvSecondsPerPhoto: 4,

  // "Our favorite moments" (portrait 4:5 works best)
  galleryPhotos: [
    "assets/photos/moment-01-studio.jpg",
    "assets/photos/moment-02-lake.jpg",
    "assets/photos/moment-03-bride.jpg",
    "assets/photos/moment-04-groom.jpg",
    "assets/photos/moment-05-garden.jpg",
    "assets/photos/moment-06-beach.jpg"
  ],


  /* ---------- WRONG-NAME SCREENS ------------------------------------ */
  incorrectGif: "",            // e.g. "assets/gifs/me-crossing-arms.gif" ("" = built-in drawing)
  helpAfterTries: 5,           // after this many wrong tries → "call Mr. Otis"
  helpPhone: "+84 000 000 000",  // shown as a tap-to-call link
  helpGif: "",                   // e.g. "assets/gifs/calling.gif" ("" = built-in drawing)


  /* ---------- OPTIONAL BACKGROUND MUSIC ----------------------------- */
  // Put an .mp3 in assets/music/ and set e.g. "assets/music/song.mp3". "" = none.
  music: "",


  /* ---------- ALL TEXT, IN BOTH LANGUAGES --------------------------- */
  text: {

    en: {
      pageTitle: "Marriage: A User Manual 💍",

      // 1. Landing (TV)
      landingKicker: "A little surprise from {from}",
      landingTitle: "Marriage: A User Manual",
      landingSubtitle: "for {bride} & {groom}",
      openButtonText: "Open",

      // 2. Enter your name
      namesTitle: "Enter your name",
      groomLabel: "Groom",
      brideLabel: "Bride",
      namesButtonText: "Continue",
      incorrectTitle: "Incorrect",
      incorrectMessage: "Incorrect, please try again!",
      tryAgainText: "Try again",
      helpMessage: "Please call Mr. {from} (a little handsome boy) for help!",

      // 3. The reveal (after the right names)
      manualKicker: "Now loading",
      manualTitle: "Marriage · User Manual v1.0",
      manualSteps: [
        "Chapter 1: How to argue politely…",
        "Chapter 2: Who does the dishes tonight?",
        "Chapter 3: Custody of the TV remote…",
        "Chapter 4: Saying sorry first (advanced level)…",
        "Chapter 5: Happily ever after…"
      ],
      errorTitle: "User manual not found",
      errorMsg: "Turns out marriage doesn't come with a user manual…\nbut it does come with this:",
      giftHint: "Tap to open",

      // 4. Surprise
      surpriseSign: "Surprise?",
      warningText: "Warning",
      noGuideTitle: "There's no user manual!",
      noGuideMessage: "Just a surprise gift for you!",
      noGuideDedication: "My dearest sister!\nand my brother-in-law =))",

      // 4. The final chapter (letter)
      letterKicker: "The final chapter",
      letterGreeting: "Dear sis & bro,",
      letterHeadline: "Keep loving each other like today, for a long, long time.",
      letterBody:
        "Life ahead will have many new chapters. In every one of them, I hope you " +
        "keep choosing each other — with the same tenderness, patience and sincerity as on the very first day.",
      letterSignoff: "Always cheering for you,",

      // 5. Gallery + 6. The end
      galleryLabel: "Our favorite moments",
      endingText: "And they lived happily ever after.",
      restartButtonText: "Watch again from the start"
    },

    vi: {
      pageTitle: "Hướng dẫn sử dụng hôn nhân 💍",

      // 1. Trang đầu (TV)
      landingKicker: "Một bất ngờ nhỏ từ {from}",
      landingTitle: "Hướng dẫn sử dụng hôn nhân",
      landingSubtitle: "dành cho {bride} & {groom}",
      openButtonText: "Mở",

      // 2. Nhập tên
      namesTitle: "Điền tên anh chị",
      groomLabel: "Chú rể",
      brideLabel: "Cô dâu",
      namesButtonText: "Tiếp tục",
      incorrectTitle: "Sai rồi",
      incorrectMessage: "Sai rồi, thử lại nhé!",
      tryAgainText: "Thử lại",
      helpMessage: "Gọi ngay cho Mr. {from} (một cậu bé hơi đẹp trai) để được trợ giúp!",

      // 3. Màn bất ngờ (sau khi nhập đúng tên)
      manualKicker: "Đang tải",
      manualTitle: "Hôn nhân · Hướng dẫn sử dụng v1.0",
      manualSteps: [
        "Chương 1: Cách cãi nhau văn minh…",
        "Chương 2: Tối nay ai rửa bát?",
        "Chương 3: Quyền giữ remote TV…",
        "Chương 4: Xin lỗi trước (trình độ nâng cao)…",
        "Chương 5: Hạnh phúc mãi mãi về sau…"
      ],
      errorTitle: "Không tìm thấy hướng dẫn sử dụng",
      errorMsg: "Hoá ra hôn nhân chẳng có hướng dẫn sử dụng nào…\nnhưng có cái này:",
      giftHint: "Chạm để mở",

      // 4. Bất ngờ
      surpriseSign: "Bất ngờ chưa?",
      warningText: "Cảnh báo",
      noGuideTitle: "Làm gì có hướng dẫn sử dụng nào!",
      noGuideMessage: "Chỉ là một món quà bất ngờ dành cho anh chị thôi!",
      noGuideDedication: "Gửi chị gái yêu quý nhất của em!\nvà anh rể của em =))",

      // 4. Chương cuối (lá thư)
      letterKicker: "Chương cuối",
      letterGreeting: "Gửi anh & chị,",
      letterHeadline: "Cứ yêu nhau như hôm nay, thật lâu nhé.",
      letterBody:
        "Cuộc sống phía trước sẽ có rất nhiều chương mới. Em mong trong mỗi chương ấy, " +
        "anh chị vẫn chọn nhau — bằng sự dịu dàng, kiên nhẫn và chân thành như ngày đầu.",
      letterSignoff: "Luôn cổ vũ anh chị,",

      // 5. Ảnh + 6. Kết
      galleryLabel: "Những khoảnh khắc yêu thích",
      endingText: "Và họ sống hạnh phúc mãi mãi về sau.",
      restartButtonText: "Xem lại từ đầu"
    }
  }
};
