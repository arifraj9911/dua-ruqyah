import { DuaCategory } from "@/types/category-props";
import duaImg1 from "@/assets/images/1.svg";
import duaImg2 from "@/assets/images/2.svg";

export const duaCategories: DuaCategory[] = [
  {
    id: 1,
    title: "Dua's Importance",
    image: duaImg1.src,
    subCategories: [
      {
        id: 1,
        name: "The servant is dependent on his Lord",
        duas: [
          {
            id: 1,
            title: "We Are in Need of Allah's Help (Surah Al-Fatir)",
            arabic: "يَا أَيُّهَا النَّاسُ أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ",
            translation: "O mankind, you are those in need of Allah...",
            reference: "Surah Al-Fatir 35:15",
          },
          {
            id: 2,
            title: "Dua After Prayer for Rizq and Help",
            arabic: "اللهم لا مانع لما أعطيت ولا معطي لما منعت",
            translation: "O Allah, no one can withhold what You give...",
            reference: "Sahih al-Bukhari",
          },
          {
            id: 3,
            title: "Power of La Ilaha Illallah (Freeing of slave)",
            arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ",
            translation: "There is no god but Allah...",
            reference: "Hadith - Sahih al-Bukhari",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "The most important thing to ask Allah for",
    image: duaImg2.src,
    subCategories: [
      {
        id: 2,
        name: "Ask for paradise & protection from fire",
        duas: [
          {
            id: 4,
            title: "Asking for Paradise and Protection from Fire",
            arabic: "اللهم إني أسألك الجنة وأعوذ بك من النار",
            translation: "O Allah, I ask You for Paradise...",
            reference: "Sunan Abi Dawood 792",
          },
        ],
      },
      {
        id: 3,
        name: "Dua to remain steadfast on the religion",
        duas: [
          {
            id: 5,
            title: "Dua for Steadfastness",
            arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
            translation: "O Turner of hearts, keep my heart firm...",
            reference: "Jami` at-Tirmidhi 2140",
          },
        ],
      },
      {
        id: 4,
        name: "Dua of good outcome in all deeds",
        duas: [],
      },
      {
        id: 5,
        name: "Seeking whatever good Allah can bestow",
        duas: [],
      },
    ],
  },
];
