/* =====================================================================
   💍  EDIT THIS FILE TO PERSONALIZE THE WEBSITE
   ---------------------------------------------------------------------
   Everything your sister sees (names, messages, photos, gifs)
   is set here. You don't need to touch index.html, style.css or main.js.

   Tips
   - Keep the quotes "..." around text. Put a comma after each item.
   - Use \n inside a message for a line break.
   - {bride} and {groom} get replaced with the display names below.
   ===================================================================== */

window.WEDDING_CONFIG = {

  /* ---------- NAMES ------------------------------------------------- */
  brideName: "Bride",          // how her name is DISPLAYED
  groomName: "Groom",          // how his name is DISPLAYED
  fromName: "Otis",            // you

  // Answers accepted on the "Enter your name" page.
  // Matching ignores UPPER/lower case, Vietnamese accents and extra spaces,
  // so "Nguyễn Thị Hoa" = "nguyen thi hoa". Add every version you'd accept.
  acceptedBrideNames: ["bride"],
  acceptedGroomNames: ["groom"],


  /* ---------- 1. LANDING: THE MARRIAGE GUIDE ------------------------ */
  landingKicker: "A little surprise from {from}",
  landingTitle: "The Marriage Guide",
  landingSubtitle: "for {bride} & {groom}",
  // Wedding photos shown on the TV (put files in assets/photos/)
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
  openButtonText: "Open",


  /* ---------- 2. ENTER YOUR NAME ------------------------------------ */
  namesTitle: "Enter your name",
  groomLabel: "Groom",
  brideLabel: "Bride",
  namesButtonText: "Continue",

  // Wrong name
  incorrectTitle: "Incorrect",
  incorrectMessage: "Incorrect, please try again!",
  incorrectGif: "",            // e.g. "assets/gifs/me-crossing-arms.gif" ("" = built-in drawing)
  tryAgainText: "Try again",

  // After this many wrong tries, show the "call for help" message instead
  helpAfterTries: 5,
  helpMessage: "Please call Mr. {from} (a little handsome boy) for help!",
  helpPhone: "+84 000 000 000",  // shown as a tap-to-call link
  helpGif: "",                   // e.g. "assets/gifs/calling.gif" ("" = built-in drawing)


  /* ---------- 3. SURPRISE ------------------------------------------- */
  surpriseSign: "Surprise?",
  warningText: "Warning",        // the blinking "Warning ↓" button → scroll down

  // Scrolling down…
  noGuideTitle: "There's no guide!",
  noGuideMessage: "Just a surprise gift for you!",
  noGuideDedication: "My dearest sister!\nand my brother-in-law =))",


  /* ---------- 4. THE FINAL CHAPTER (letter) ------------------------- */
  letterKicker: "The final chapter",
  letterGreeting: "Dear anh & chị,",
  letterHeadline: "Cứ yêu nhau như hôm nay, thật lâu nhé.",
  letterBody:
    "Cuộc sống phía trước sẽ có rất nhiều chương mới. Em mong trong mỗi chương ấy, " +
    "anh chị vẫn chọn nhau — bằng sự dịu dàng, kiên nhẫn và chân thành như ngày đầu.",
  letterSignoff: "Always cheering for you,",


  /* ---------- 5. OUR FAVORITE MOMENTS (gallery) --------------------- */
  galleryLabel: "Our favorite moments",
  galleryPhotos: [
    "assets/photos/moment-01-studio.jpg",
    "assets/photos/moment-02-lake.jpg",
    "assets/photos/moment-03-bride.jpg",
    "assets/photos/moment-04-groom.jpg",
    "assets/photos/moment-05-garden.jpg",
    "assets/photos/moment-06-beach.jpg"
  ],


  /* ---------- 6. THE END -------------------------------------------- */
  endingText: "And they lived happily ever after.",
  restartButtonText: "Xem lại từ đầu",


  /* ---------- OPTIONAL BACKGROUND MUSIC ----------------------------- */
  // Put an .mp3 in assets/music/ and set e.g. "assets/music/song.mp3". "" = none.
  // It starts after the first button press.
  music: ""
};
