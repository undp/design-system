import preview from "#.storybook/preview";
import { Canvas, DocsPage, DocsContainer } from "@storybook/addon-docs/blocks";
import { GlobalHomePage } from "./GlobalHomepage";
import { getCaptionForLocale as footerData } from "../../Organism/Footer/FooterUtils.js";
import { getCaptionForLocale as featuredcarddata } from "../../Organism/Blocks/FeaturedContentCard/FeaturedCard/FeaturedContentCardUtils.js";
import { getCaptionForLocale as ourexpertisedata } from "../../Organism/Blocks/OurExpertise/OurExpertiseUtils.js";
import { getCaptionForLocale as textctadata } from "../../Molecules/Text/TextCta/TextCtaUtils.js";
import { getCaptionForLocale as textbackgrounddata } from "../../Molecules/Text/TextBackground/TextBackgroundUtils.js";
import { statsArray as statsdata } from "../../Organism/Stats/StatsUtils.js";
import { statsArray as fixedcarouseldata } from "../../Components/UIcomponents/Carousel/FixedSizeCarousel/FixedSizeCarouselUtils.js";
import { getCaptionForLocale as tweetdata } from "../../Organism/Blocks/TweetPanel/TweetPanelUtils.js";
import { getCaptionForLocale as homepagesplit } from "../../Components/UIcomponents/Hero/HomePageHero/HomePageHeroUtils.js";
import img from "../../assets/images/card2.jpg";

import { getCaptionForLocale as Languageswitcher } from "../../Components/UIcomponents/LanguageSwitcher/LanguageSwitcherUtils.js";
import {
  getNavLinks,
  menuData,
  getSiteTitle,
  getLocationDataForLocale,
  getBackForLocale,
  getSelectlanguage,
} from "../../Components/Navigationcomponents/Mainnavigation/GlobalHeader/GlobalHeaderUtils.js";

const getCaptionForLocale = (locale) => {
  switch (locale) {
    case "english":
      const engText = {
        groupcontentdata: [
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            imgback: img,
            type: "image",
            scale: "large",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "small",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            imgback: img,
            type: "image",
            scale: "small",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "small",
          },
        ],
        headertext: ["Related", <br />, "Posts"],
        label: "Publications",
        whatwedoheader: ["Our", <br />, "Mission"],
        whatwedodescription:
          "On the ground in about 170 countries and territories, UNDP works to eradicate poverty while protecting the planet. We help countries develop strong policies, skills, partnerships and institutions so they can sustain their progress.",
        img: img,
      };
      return engText;
    case "arabic":
      const arabicText = {
        groupcontentdata: [
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            imgback: img,
            type: "image",
            scale: "large",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "small",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            imgback: img,
            type: "image",
            scale: "small",
          },
          {
            contenttile: "علامة المحتوى",
            contentname: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            descriptionText: " عنوان المشاركة يظهر هنا ويتكون من سطرين",
            button: "اقرأ أكث",
            type: "color",
            scale: "small",
          },
        ],
        headertext: ["علامة", <br />, "المحتو"],
        label: "المنشورات",
        whatwedoheader: ["بعثة", <br />, "لنا"],
        whatwedodescription:
          "على الأرض في حوالي 170 دولة وإقليم ، يعمل برنامج الأمم المتحدة الإنمائي على القضاء على الفقر مع حماية كوكب الأرض. نحن نساعد البلدان على تطوير سياسات ومهارات وشراكات ومؤسسات قوية حتى تتمكن من الحفاظ على تقدمها.",
        img: img,
      };
      return arabicText;
    case "burmese":
      const burmeseText = {
        groupcontentdata: [
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            imgback: img,
            type: "image",
            scale: "large",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "small",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            imgback: img,
            type: "image",
            scale: "small",
          },
          {
            contenttile: "အကြောင်းအရာ TAG",
            contentname:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            descriptionText:
              "ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ၊ နာမည်က ပို့စ်ခေါင်းစဉ်ကဒီမှာပါ၊ အဲဒါကစာကြောင်းနှစ်ကြောင်းပါ",
            button: "ပိုပြီးဖတ်ပါ",
            type: "color",
            scale: "small",
          },
        ],
        headertext: ["အကြောင်", <br />, "အကြောင်"],
        label: "စာစောင်များ",
        whatwedoheader: ["ကျွန်တော်တို့ရဲ့", <br />, "သာသနာ"],
        whatwedodescription:
          "နိုင်ငံနှင့် နယ်မြေပေါင်း ၁၇၀ ခန့်ရှိ မြေပြင်တွင် UNDP သည် ကမ္ဘာမြေကို ကာကွယ်ရင်း ဆင်းရဲမွဲတေမှု ပပျောက်ရေး လုပ်ဆောင်နေပါသည်။ နိုင်ငံများ၏ ခိုင်မာသောမူဝါဒများ၊ ကျွမ်းကျင်မှု၊ မိတ်ဖက်များနှင့် အင်စတီကျူးရှင်းများ ဖွံ့ဖြိုးတိုးတက်စေရန် ကျွန်ုပ်တို့သည် ၎င်းတို့၏တိုးတက်မှုကို ထိန်းထားနိုင်စေရန် ကူညီပေးပါသည်။",
        img: img,
      };
      return burmeseText;
    case "japanese":
      const japaneseText = {
        groupcontentdata: [
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            imgback: img,
            type: "image",
            scale: "large",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "small",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            imgback: img,
            type: "image",
            scale: "small",
          },
          {
            contenttile: "コンテンツタグ",
            contentname: "投稿のタイトルはここにあり、2行です",
            descriptionText: "投稿のタイトルはここにあり、2行です",
            button: "続きを読む",
            type: "color",
            scale: "small",
          },
        ],
        headertext: ["コンテン", <br />, "ツタグ"],
        label: "出版物",
        whatwedoheader: ["私たちの", <br />, "ミッション"],
        whatwedodescription:
          "UNDPは、約170の国と地域で、地球を守りながら貧困を根絶するために活動しています。私たちは、各国が進歩を維持できるように、強力な政策、スキル、パートナーシップ、制度を開発するのを支援します。",
        img: img,
      };
      return japaneseText;
    default:
      const dummy = {
        groupcontentdata: [
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            imgback: img,
            type: "image",
            scale: "large",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "medium",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "small",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            imgback: img,
            type: "image",
            scale: "small",
          },
          {
            contenttile: "CONTENT TAG",
            contentname:
              "Mongolia receives new $23.1 million GCF grant to strengthen climate resilience",
            descriptionText:
              "With the new Green Climate Fund grant, UNDP-supported project will benefit close to one million vulnerable population.",
            button: "READ MORE",
            type: "color",
            scale: "small",
          },
        ],
        headertext: ["Related", <br />, "Posts"],
        label: "Publications",
        whatwedoheader: ["Our", <br />, "Mission"],
        img: img,
        whatwedodescription:
          "On the ground in about 170 countries and territories, UNDP works to eradicate poverty while protecting the planet. We help countries develop strong policies, skills, partnerships and institutions so they can sustain their progress.",
      };
      return dummy;
  }
};

const meta = preview.meta({
  title: "Templates/Global homepage",
  tags: ["deprecated"],
  parameters: {
    docs: {
      page: () => (
        <>
          <style>
            {`
                .sbdocs-preview {display: none}
                `}
          </style>

          <h1>Global Homepage</h1>
          <p>A global page has all dynamic content lists from the website</p>

          <h3>Overview</h3>
          <p>
            A global page has all the content listed. This helps the user to get
            all the data in one place.
          </p>

          <h3>Template Structure</h3>
          <p>
            The following components are used to create the “Global Homepage”
            template in the design system:
          </p>
          <ol>
            <li>Global header</li>
            <li>
              Page Hero - Creates boxes that are usually teasing some kind of
              content like- Image, Text, Subtitle, and Breadcrumb.
            </li>
            <li>
              Group of single content cards with images along with CTA links
              (this can be just #).
            </li>
            <li>Background image(color) with text</li>
            <li>
              Our Expertise - two panels with horizontal slider and tabbed
              navigation
            </li>
            <li>Title with big image copy and also has CTA button</li>
            <li>Background image(color) with text, Header, and Description</li>
            <li>
              Stats panel - displayed as a part of a collection of similar cards
              highlighting various statistics
            </li>
            <li>
              Carousel - Shows sliders, designation, and image in a particular
              section.
            </li>
            <li>
              Group of single content cards with images along with CTA links
              (this can be just #).
            </li>
            <li>
              Tweets section - Where the user can redirect to the Twitter page
            </li>
            <li>Standard footer</li>
          </ol>

          <h3>Performance</h3>
          <p>
            The page performance will be optimized by considering the following:
          </p>
          <ul>
            <li>Lazy load</li>
            <li>
              Use appropriate media renditions based on the client’s viewpoint.
            </li>
            <li>
              Load common/static elements asynchronously (static navigation,
              menus, countries list, etc)
            </li>
            <li>
              Optimize assets loading - inline important CSS, defer bulky assets
              calls, preconnect to required origins, etc)
            </li>
            <li>
              Optimize transitions and animations so above-the-fold elements are
              always loaded first and available for viewers before the rest of
              the page is processed
            </li>
          </ul>

          <h3>Usage</h3>
          <p>
            Copy HTML from the HTML tab of Canvas and include CSS and JS file in
            ‘CSS and JS References’ section
          </p>
          <p>
            Initialize navigation, language switcher, accordion, statsHover,
            swiper effect by calling below mentioned functions when visible on
            screen:
          </p>
          <ul>
            <li>navigationInitialize();</li>
            <li>langSwitch();</li>
            <li>
              accordion('[data-accordion="mobile"]', '.footer-panel', 'active');
            </li>
            <li>statsHover();</li>
            <li>swiper('.fixed-carousel', '.fixed-carousel__button-wrap');</li>
          </ul>
          <p>
            Refer{" "}
            <a href="https://github.com/undp/design-system/wiki/Swiper-documentation">
              this document
            </a>{" "}
            for Swiper integration & options.
          </p>
          <p>
            If you want to add left-right animation then add{" "}
            <code>data-viewport="true"</code> attribute to your HTML element.
          </p>

          <h4>CSS and JS References</h4>

          <h5>CSS:</h5>
          <p>Add the base layout style from:</p>
          <ul>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/base-minimal.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/base-minimal.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/global-header.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/global-header.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/language-switcher.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/language-switcher.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/menu.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/menu.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/mega-menu.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/mega-menu.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/mobile-nav.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/mobile-nav.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/homepage-hero.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/homepage-hero.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/cta-link.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/cta-link.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/featured-content-card.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/featured-content-card.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/headingbig.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/headingbig.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/textbackground.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/textbackground.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/textcta.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/textcta.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/our-expertise.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/our-expertise.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats-cards.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats-cards.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats-panel.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats-panel.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/stats.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/fixed-size-carousel.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/fixed-size-carousel.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/tweet-card.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/tweet-card.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/tweet-panel.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/tweet-panel.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/input-group.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/input-group.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/buttons.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/buttons.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/newsletter-signup.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/newsletter-signup.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/accordion.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/accordion.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/footer.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/footer.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/templates/globalhome-page.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/templates/globalhome-page.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/templates/article-page.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/templates/article-page.min.css
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/swiper.min.css">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/css/components/swiper.min.css
              </a>
            </li>
          </ul>

          <h5>JS:</h5>
          <ul>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/swiper.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/swiper.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/our-expertise.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/our-expertise.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/navigation.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/navigation.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/undp.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/undp.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/lang-switcher.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/lang-switcher.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/accordion.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/accordion.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/sticky.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/sticky.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/stats.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/stats.min.js
              </a>
            </li>
            <li>
              <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/smooth-bg-change.min.js">
                https://cdn.jsdelivr.net/npm/@undp/design-system-assets/js/smooth-bg-change.min.js
              </a>
            </li>
          </ul>

          <p>Add the following external libraries:</p>
          <ul>
            <li>
              Swiper (
              <a href="https://swiperjs.com/get-started">
                https://swiperjs.com/get-started
              </a>
              )
            </li>
            <li>
              GSAP (
              <a href="https://greensock.com/docs/v3/Installation?checked=core,scrollTrigger,easePack,slowMo">
                https://greensock.com/docs/v3/Installation?checked=core,scrollTrigger,easePack,slowMo
              </a>
              )
            </li>
          </ul>

          <ul>
            <li>1.0 — Released component</li>
            <li>1.0.10 - Our Expertise section replaced with new rendering</li>
          </ul>

          <Canvas of={GlobalHomepageStory} />
        </>
      ),
    },
  },
});

const Template = (args, { globals: { locale } }) => {
  const caption = getCaptionForLocale(locale);
  const navigationData = getNavLinks(locale);
  const leftNavigationData = navigationData.filter(
    (item) => item.position === "left",
  );
  const rightNavigationData = navigationData.filter(
    (item) => item.position === "right",
  );
  return (
    <GlobalHomePage
      label={caption.label}
      homepagesplit={homepagesplit(locale)}
      featuredcarddata={featuredcarddata(locale)}
      textctadata={textctadata(locale)}
      textbackgrounddata={textbackgrounddata(locale)}
      statsdata={statsdata(locale)}
      ourexpertisedata={ourexpertisedata(locale)}
      fixedcarouseldata={fixedcarouseldata(locale)}
      featureddata={caption.groupcontentdata}
      headertext={caption.headertext}
      BackgroundImg={caption.img}
      tweetdata={tweetdata(locale)}
      footerData={footerData(locale)}
      languageswitcherData={Languageswitcher(locale)}
      whatwedoheader={caption.whatwedoheader}
      whatwedodescription={caption.whatwedodescription}
      locale={locale}
      leftNavigationData={leftNavigationData}
      navigationData={navigationData}
      rightNavigationData={rightNavigationData}
      menuData={menuData(locale)}
      locationData={getLocationDataForLocale(locale)}
      langSelect={getSelectlanguage(locale)}
      backcaption={getBackForLocale(locale)}
      {...args}
    ></GlobalHomePage>
  );
};

export const GlobalHomepageStory = meta.story({
  render: Template,
  name: "Global homepage",
});
