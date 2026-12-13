// Edit your birthday wording here. Replace files in public/images to change photos.
export const content = {
  opening: 'HEY BABE, I HAVE A MESSAGE FOR YOU', openingButton: 'CLICK HERE',
  surprise: 'ARE YOU READY FOR A SURPRISE?', yes: 'YES', birthday: 'HAPPY BIRTHDAY, JAANU!',
  letterTitle: 'To my favourite person,',
  letter: `You make my world a little brighter and my heart a little fuller.\n\nI hope you see yourself through my eyes: someone strong, beautiful, special and irreplaceable.\n\nHappy Birthday, BABE. Here’s to many more memories together.`,
  question: 'WILL YOU BE MY DATE TONIGHT?', final: "YEY! LET'S GO, BABY!",
  finalNote: 'THIS DAY IS ALL ABOUT YOU. ♥', finalBirthday: 'HAPPY BIRTHDAY, MY FAVOURITE HUMAN!',
  photos: Array.from({ length: 19 }, (_, i) => `/images/photo${String(i + 1).padStart(2, '0')}.jpeg`),
}
