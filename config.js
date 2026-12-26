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
  fromName: "Otis",            // you (fallback; each language can set its own below)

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


  // Faces on the stick figures of the "Enter your name" page (square photos, face centred)
  groomHead: "assets/photos/head-groom.jpg",
  brideHead: "assets/photos/head-bride.jpg",


  /* ---------- WRONG-NAME SCREENS ------------------------------------ */
  incorrectGif: "",            // e.g. "assets/gifs/me-crossing-arms.gif" ("" = built-in drawing)
  helpAfterTries: 5,           // after this many wrong tries → "call Mr. Otis"
  helpPhone: "",                 // phone number as a tap-to-call link ("" = hidden)
  helpGif: "",                   // e.g. "assets/gifs/calling.gif" ("" = built-in drawing)


  /* ---------- OPTIONAL BACKGROUND MUSIC ----------------------------- */
  // Put an .mp3 in assets/music/ and set e.g. "assets/music/song.mp3". "" = none.
  music: "",


  /* ---------- ALL TEXT, IN BOTH LANGUAGES --------------------------- */
  text: {

    en: {
      fromName: "Otis",          // your name in English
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

      // 3. Surprise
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
      // one wish per photo in galleryPhotos, same order
      galleryCaptions: [
        "Wishing you a lifetime of happiness",
        "May you always hold hands like this",
        "The most beautiful bride — my sister",
        "Bro, take good care of my sister!",
        "May your home always be full of laughter",
        "Go see the world together"
      ],
      endingText: "And they lived happily ever after.",
      restartButtonText: "Watch again from the start"
    },

    vi: {
      fromName: "Sang",          // tên của bạn bằng tiếng Việt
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

      // 3. Bất ngờ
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
      // mỗi ảnh một câu chúc, cùng thứ tự với galleryPhotos
      galleryCaptions: [
        "Chúc anh chị trăm năm hạnh phúc",
        "Mong anh chị luôn nắm tay nhau như thế này",
        "Chị gái em là cô dâu xinh nhất",
        "Anh rể nhớ chăm chị em thật tốt nha",
        "Chúc nhà mình lúc nào cũng đầy tiếng cười",
        "Chúc anh chị đi thật nhiều nơi cùng nhau"
      ],
      endingText: "Và họ sống hạnh phúc mãi mãi về sau.",
      restartButtonText: "Xem lại từ đầu"
    }
  }
};
