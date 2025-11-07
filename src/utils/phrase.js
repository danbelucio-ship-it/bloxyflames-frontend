// src/utils/phrase.js
export const randomPhrase = () => {
  const w1 = [
    "Pine","Pear","Wolf","Storm","Fire","Ice","Swift","Iron","Dark","Light",
    "Lucky","Smart","Gold","Blue","Sharp","Crimson","Solar","Neon","Ghost","Ultra"
  ];
  const w2 = [
    "Bear","Apple","Eagle","Ghost","Star","Fox","Lion","Moon","Knight","Sword",
    "Rain","Root","Dog","Rose","Leaf","Raven","Lotus","Phantom","Falcon","Quartz"
  ];
  const a = w1[Math.floor(Math.random()*w1.length)];
  const b = w2[Math.floor(Math.random()*w2.length)];
  return `BloxyFlames | ${a.toLowerCase()} ${b.toLowerCase()}`;
};
