export type ExerciseType =
  | 'pick_image'
  | 'translate_to_en'
  | 'translate_to_he'
  | 'listen_pick'
  | 'word_bank'
  | 'match_pairs';

export interface VocabWord {
  id: string;
  en: string;
  he: string;
  pronunciationHe: string; // Friendly Hebrew phonetic guide for kids
  category:
    | 'animals'
    | 'colors'
    | 'numbers'
    | 'food'
    | 'family'
    | 'phrases'
    | 'body_clothes'
    | 'school_toys'
    | 'nature'
    | 'actions';
  artworkKey: string;
  exampleEn: string;
  exampleHe: string;
}

export interface ExerciseOption {
  id: string;
  labelEn?: string;
  labelHe?: string;
  artworkKey?: string;
}

export interface MatchPair {
  id: string;
  en: string;
  he: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  promptHe: string;
  promptEn?: string;
  audioText?: string;
  artworkKey?: string;
  options?: ExerciseOption[];
  correctOptionId?: string;
  // For word_bank exercises
  targetWords?: string[];
  bankWords?: string[];
  // For match_pairs exercises
  pairs?: MatchPair[];
  // Tip shown gently on answer
  tipHe?: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  indexInUnit: number;
  titleHe: string;
  subtitleHe: string;
  xpReward: number;
  wordIds: string[];
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  number: number;
  titleHe: string;
  subtitleHe: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  accentLight: string;
  bannerImage?: string;
  lessons: Lesson[];
}

export interface StickerBadge {
  id: string;
  titleHe: string;
  descriptionHe: string;
  artworkKey: string;
  conditionLabelHe: string;
}

export const ASSETS = {
  pikoHappy: '/src/assets/images/mascot_piko_happy_1797924341567.jpg',
  pikoCelebrate: '/src/assets/images/mascot_piko_celebrate_1797924340467.jpg',
  unitAnimals: '/src/assets/images/unit_animals_banner_1797924342965.jpg',
  unitColors: '/src/assets/images/unit_colors_banner_1797924342500.jpg',
  unitFood: '/src/assets/images/unit_food_banner_1797924343069.jpg',
  unitFamily: '/src/assets/images/unit_family_banner_1797924828121.jpg',
  unitClothes: '/src/assets/images/unit_clothes_banner_1797924828830.jpg',
  unitSchool: '/src/assets/images/unit_school_banner_1797924830659.jpg',
  unitNature: '/src/assets/images/unit_nature_banner_1797924831346.jpg',
  unitActions: '/src/assets/images/unit_actions_banner_1797924830025.jpg',
} as const;

export const VOCABULARY: VocabWord[] = [
  // Unit 1: Animals & Greetings
  { id: 'cat', en: 'Cat', he: 'חתול', pronunciationHe: 'קֶאט', category: 'animals', artworkKey: 'cat', exampleEn: 'A cute cat', exampleHe: 'חתול חמוד' },
  { id: 'dog', en: 'Dog', he: 'כלב', pronunciationHe: 'דוֹג', category: 'animals', artworkKey: 'dog', exampleEn: 'A happy dog', exampleHe: 'כלב שמח' },
  { id: 'bird', en: 'Bird', he: 'ציפור', pronunciationHe: 'בֵּרְד', category: 'animals', artworkKey: 'bird', exampleEn: 'A blue bird', exampleHe: 'ציפור כחולה' },
  { id: 'fish', en: 'Fish', he: 'דג', pronunciationHe: 'פִישׁ', category: 'animals', artworkKey: 'fish', exampleEn: 'A little fish', exampleHe: 'דג קטן' },
  { id: 'frog', en: 'Frog', he: 'צפרדע', pronunciationHe: 'פְרוֹג', category: 'animals', artworkKey: 'frog', exampleEn: 'A green frog', exampleHe: 'צפרדע ירוקה' },
  { id: 'duck', en: 'Duck', he: 'ברווז', pronunciationHe: 'דַאק', category: 'animals', artworkKey: 'duck', exampleEn: 'A yellow duck', exampleHe: 'ברווז צהוב' },
  { id: 'hello', en: 'Hello', he: 'שלום', pronunciationHe: 'הֶלוֹ', category: 'phrases', artworkKey: 'hello', exampleEn: 'Hello, friend!', exampleHe: 'שלום, חבר!' },
  { id: 'bye', en: 'Bye', he: 'להתראות', pronunciationHe: 'בַּאי', category: 'phrases', artworkKey: 'bye', exampleEn: 'Bye bye!', exampleHe: 'ביי ביי!' },

  // Unit 2: Colors & Numbers
  { id: 'red', en: 'Red', he: 'אדום', pronunciationHe: 'רֶד', category: 'colors', artworkKey: 'red', exampleEn: 'A red apple', exampleHe: 'תפוח אדום' },
  { id: 'blue', en: 'Blue', he: 'כחול', pronunciationHe: 'בְּלוּ', category: 'colors', artworkKey: 'blue', exampleEn: 'The blue sky', exampleHe: 'השמיים הכחולים' },
  { id: 'yellow', en: 'Yellow', he: 'צהוב', pronunciationHe: 'יֶלוֹ', category: 'colors', artworkKey: 'yellow', exampleEn: 'A yellow sun', exampleHe: 'שמש צהובה' },
  { id: 'green', en: 'Green', he: 'ירוק', pronunciationHe: 'גְרִין', category: 'colors', artworkKey: 'green', exampleEn: 'A green frog', exampleHe: 'צפרדע ירוקה' },
  { id: 'orange', en: 'Orange', he: 'כתום', pronunciationHe: 'אוֹרֶנְג׳', category: 'colors', artworkKey: 'orange', exampleEn: 'An orange cat', exampleHe: 'חתול כתום' },
  { id: 'purple', en: 'Purple', he: 'סגול', pronunciationHe: 'פֵּרְפֶּל', category: 'colors', artworkKey: 'purple', exampleEn: 'A purple star', exampleHe: 'כוכב סגול' },
  { id: 'one', en: 'One', he: 'אחת', pronunciationHe: 'וַואן', category: 'numbers', artworkKey: 'num1', exampleEn: 'One dog', exampleHe: 'כלב אחד' },
  { id: 'two', en: 'Two', he: 'שתיים', pronunciationHe: 'טוּ', category: 'numbers', artworkKey: 'num2', exampleEn: 'Two cats', exampleHe: 'שני חתולים' },
  { id: 'three', en: 'Three', he: 'שלוש', pronunciationHe: 'תְ׳רִי', category: 'numbers', artworkKey: 'num3', exampleEn: 'Three birds', exampleHe: 'שלוש ציפורים' },
  { id: 'four', en: 'Four', he: 'ארבע', pronunciationHe: 'פוֹר', category: 'numbers', artworkKey: 'num4', exampleEn: 'Four apples', exampleHe: 'ארבעה תפוחים' },
  { id: 'five', en: 'Five', he: 'חמש', pronunciationHe: 'פַיְיב', category: 'numbers', artworkKey: 'num5', exampleEn: 'Five stars', exampleHe: 'חמישה כוכבים' },

  // Unit 3: Yummy Food
  { id: 'apple', en: 'Apple', he: 'תפוח', pronunciationHe: 'אֶפֶּל', category: 'food', artworkKey: 'apple', exampleEn: 'I like apples', exampleHe: 'אני אוהב תפוחים' },
  { id: 'banana', en: 'Banana', he: 'בננה', pronunciationHe: 'בָּנָנָה', category: 'food', artworkKey: 'banana', exampleEn: 'A yellow banana', exampleHe: 'בננה צהובה' },
  { id: 'milk', en: 'Milk', he: 'חלב', pronunciationHe: 'מִילְק', category: 'food', artworkKey: 'milk', exampleEn: 'Cold milk', exampleHe: 'חלב קר' },
  { id: 'water', en: 'Water', he: 'מים', pronunciationHe: 'ווֹטֶר', category: 'food', artworkKey: 'water', exampleEn: 'Drink water', exampleHe: 'לשתות מים' },
  { id: 'bread', en: 'Bread', he: 'לחם', pronunciationHe: 'בְּרֶד', category: 'food', artworkKey: 'bread', exampleEn: 'Fresh bread', exampleHe: 'לחם טרי' },
  { id: 'cake', en: 'Cake', he: 'עוגה', pronunciationHe: 'קֵייק', category: 'food', artworkKey: 'cake', exampleEn: 'Birthday cake', exampleHe: 'עוגת יום הולדת' },
  { id: 'pizza', en: 'Pizza', he: 'פיצה', pronunciationHe: 'פִּיצָה', category: 'food', artworkKey: 'pizza', exampleEn: 'Yummy pizza', exampleHe: 'פיצה טעימה' },
  { id: 'ice_cream', en: 'Ice cream', he: 'גלידה', pronunciationHe: 'אַיְיס קְרִים', category: 'food', artworkKey: 'ice_cream', exampleEn: 'Sweet ice cream', exampleHe: 'גלידה מתוקה' },

  // Unit 4: Family & Home
  { id: 'mom', en: 'Mom', he: 'אמא', pronunciationHe: 'מָאם', category: 'family', artworkKey: 'mom', exampleEn: 'I love Mom', exampleHe: 'אני אוהב את אמא' },
  { id: 'dad', en: 'Dad', he: 'אבא', pronunciationHe: 'דֶאד', category: 'family', artworkKey: 'dad', exampleEn: 'I love Dad', exampleHe: 'אני אוהב את אבא' },
  { id: 'house', en: 'House', he: 'בית', pronunciationHe: 'הַאוּס', category: 'family', artworkKey: 'house', exampleEn: 'A big house', exampleHe: 'בית גדול' },
  { id: 'sun', en: 'Sun', he: 'שמש', pronunciationHe: 'סַאן', category: 'family', artworkKey: 'sun', exampleEn: 'The yellow sun', exampleHe: 'השמש הצהובה' },
  { id: 'moon', en: 'Moon', he: 'ירח', pronunciationHe: 'מוּן', category: 'family', artworkKey: 'moon', exampleEn: 'Good night moon', exampleHe: 'לילה טוב ירח' },
  { id: 'book', en: 'Book', he: 'ספר', pronunciationHe: 'בּוּק', category: 'family', artworkKey: 'book', exampleEn: 'A fun book', exampleHe: 'ספר כיפי' },
  { id: 'star', en: 'Star', he: 'כוכב', pronunciationHe: 'סְטָאר', category: 'family', artworkKey: 'star', exampleEn: 'A bright star', exampleHe: 'כוכב זוהר' },
  { id: 'happy', en: 'Happy', he: 'שמח', pronunciationHe: 'הֶאפִּי', category: 'phrases', artworkKey: 'happy', exampleEn: 'I am happy!', exampleHe: 'אני שמח!' },

  // Unit 5: Body & Clothes
  { id: 'eyes', en: 'Eyes', he: 'עיניים', pronunciationHe: 'אַייז', category: 'body_clothes', artworkKey: 'eyes', exampleEn: 'Two big eyes', exampleHe: 'שתי עיניים גדולות' },
  { id: 'nose', en: 'Nose', he: 'אף', pronunciationHe: 'נוֹז', category: 'body_clothes', artworkKey: 'nose', exampleEn: 'A cute nose', exampleHe: 'אף חמוד' },
  { id: 'hand', en: 'Hand', he: 'יד', pronunciationHe: 'הֶאנְד', category: 'body_clothes', artworkKey: 'hand', exampleEn: 'Wave your hand', exampleHe: 'נופפו ביד' },
  { id: 'foot', en: 'Foot', he: 'כף רגל', pronunciationHe: 'פוּט', category: 'body_clothes', artworkKey: 'foot', exampleEn: 'One little foot', exampleHe: 'כף רגל קטנה' },
  { id: 'hat', en: 'Hat', he: 'כובע', pronunciationHe: 'הֶאט', category: 'body_clothes', artworkKey: 'hat', exampleEn: 'A red hat', exampleHe: 'כובע אדום' },
  { id: 'shirt', en: 'Shirt', he: 'חולצה', pronunciationHe: 'שֵׁרְט', category: 'body_clothes', artworkKey: 'shirt', exampleEn: 'A green shirt', exampleHe: 'חולצה ירוקה' },
  { id: 'shoes', en: 'Shoes', he: 'נעליים', pronunciationHe: 'שׁוּז', category: 'body_clothes', artworkKey: 'shoes', exampleEn: 'My blue shoes', exampleHe: 'הנעליים הכחולות שלי' },
  { id: 'coat', en: 'Coat', he: 'מעיל', pronunciationHe: 'קוֹט', category: 'body_clothes', artworkKey: 'coat', exampleEn: 'A warm coat', exampleHe: 'מעיל חם' },

  // Unit 6: School & Playtime
  { id: 'bag', en: 'Bag', he: 'תיק', pronunciationHe: 'בֶּאג', category: 'school_toys', artworkKey: 'bag', exampleEn: 'My school bag', exampleHe: 'התיק שלי לבית הספר' },
  { id: 'pencil', en: 'Pencil', he: 'עיפרון', pronunciationHe: 'פֶּנְסִיל', category: 'school_toys', artworkKey: 'pencil', exampleEn: 'A yellow pencil', exampleHe: 'עיפרון צהוב' },
  { id: 'ball', en: 'Ball', he: 'כדור', pronunciationHe: 'בּוֹל', category: 'school_toys', artworkKey: 'ball', exampleEn: 'Kick the ball', exampleHe: 'לבעוט בכדור' },
  { id: 'car', en: 'Car', he: 'מכונית', pronunciationHe: 'קָאר', category: 'school_toys', artworkKey: 'car', exampleEn: 'A fast red car', exampleHe: 'מכונית אדומה מהירה' },
  { id: 'bike', en: 'Bike', he: 'אופניים', pronunciationHe: 'בַּייק', category: 'school_toys', artworkKey: 'bike', exampleEn: 'Ride a bike', exampleHe: 'לרכוב על אופניים' },
  { id: 'toy', en: 'Toy', he: 'צעצוע', pronunciationHe: 'טוֹי', category: 'school_toys', artworkKey: 'toy', exampleEn: 'A fun toy', exampleHe: 'צעצוע כיפי' },

  // Unit 7: Nature & Weather
  { id: 'tree', en: 'Tree', he: 'עץ', pronunciationHe: 'טְרִי', category: 'nature', artworkKey: 'tree', exampleEn: 'A tall tree', exampleHe: 'עץ גבוה' },
  { id: 'flower', en: 'Flower', he: 'פרח', pronunciationHe: 'פְלַאוֶור', category: 'nature', artworkKey: 'flower', exampleEn: 'A pretty flower', exampleHe: 'פרח יפה' },
  { id: 'mountain', en: 'Mountain', he: 'הר', pronunciationHe: 'מַאוּנְטֵן', category: 'nature', artworkKey: 'mountain', exampleEn: 'A big mountain', exampleHe: 'הר גדול' },
  { id: 'cloud', en: 'Cloud', he: 'ענן', pronunciationHe: 'קְלַאוּד', category: 'nature', artworkKey: 'cloud', exampleEn: 'A white cloud', exampleHe: 'ענן לבן' },
  { id: 'rain', en: 'Rain', he: 'גשם', pronunciationHe: 'רֵיין', category: 'nature', artworkKey: 'rain', exampleEn: 'I like rain', exampleHe: 'אני אוהב גשם' },
  { id: 'snow', en: 'Snow', he: 'שלג', pronunciationHe: 'סְנוֹ', category: 'nature', artworkKey: 'snow', exampleEn: 'Cold white snow', exampleHe: 'שלג לבן וקר' },
  { id: 'rainbow', en: 'Rainbow', he: 'קשת בענן', pronunciationHe: 'רֵיינְבּוֹ', category: 'nature', artworkKey: 'rainbow', exampleEn: 'I see a rainbow', exampleHe: 'אני רואה קשת בענן' },

  // Unit 8: Actions & Daily Fun
  { id: 'run', en: 'Run', he: 'לרוץ', pronunciationHe: 'רַאן', category: 'actions', artworkKey: 'run', exampleEn: 'I can run fast', exampleHe: 'אני יכול לרוץ מהר' },
  { id: 'jump', en: 'Jump', he: 'לקפוץ', pronunciationHe: 'ג׳ַאמְפּ', category: 'actions', artworkKey: 'jump', exampleEn: 'I can jump high', exampleHe: 'אני יכול לקפוץ גבוה' },
  { id: 'swim', en: 'Swim', he: 'לשחות', pronunciationHe: 'סְוִוים', category: 'actions', artworkKey: 'swim', exampleEn: 'Fish can swim', exampleHe: 'דגים יודעים לשחות' },
  { id: 'sing', en: 'Sing', he: 'לשיר', pronunciationHe: 'סִינְג', category: 'actions', artworkKey: 'sing', exampleEn: 'Sing a happy song', exampleHe: 'לשיר שיר שמח' },
  { id: 'play', en: 'Play', he: 'לשחק', pronunciationHe: 'פְּלֵיי', category: 'actions', artworkKey: 'play', exampleEn: 'I like to play', exampleHe: 'אני אוהב לשחק' },
  { id: 'sleep', en: 'Sleep', he: 'לישון', pronunciationHe: 'סְלִיפּ', category: 'actions', artworkKey: 'sleep', exampleEn: 'Time to sleep', exampleHe: 'זמן לישון' },
  { id: 'read', en: 'Read', he: 'לקרוא', pronunciationHe: 'רִיד', category: 'actions', artworkKey: 'read', exampleEn: 'I read a book', exampleHe: 'אני קורא ספר' },
];

export const UNITS: Unit[] = [
  {
    id: 'unit-1',
    number: 1,
    titleHe: 'שלום וחיות חמודות',
    subtitleHe: 'מילות ברכה וחיות שאוהבים להכיר',
    accentBg: 'bg-emerald-500',
    accentBorder: 'border-emerald-700',
    accentText: 'text-emerald-700',
    accentLight: 'bg-emerald-50',
    bannerImage: ASSETS.unitAnimals,
    lessons: [
      {
        id: 'u1-l1',
        unitId: 'unit-1',
        indexInUnit: 0,
        titleHe: 'חתול, כלב ושלום!',
        subtitleHe: 'המילים הראשונות שלנו באנגלית',
        xpReward: 20,
        wordIds: ['hello', 'cat', 'dog', 'bird'],
        exercises: [
          {
            id: 'u1-l1-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Cat?',
            promptEn: 'Cat',
            audioText: 'Cat',
            correctOptionId: 'cat',
            tipHe: 'Cat = חתול (קֶאט)',
            options: [
              { id: 'cat', labelEn: 'Cat', labelHe: 'חתול', artworkKey: 'cat' },
              { id: 'dog', labelEn: 'Dog', labelHe: 'כלב', artworkKey: 'dog' },
              { id: 'bird', labelEn: 'Bird', labelHe: 'ציפור', artworkKey: 'bird' },
              { id: 'fish', labelEn: 'Fish', labelHe: 'דג', artworkKey: 'fish' },
            ],
          },
          {
            id: 'u1-l1-e2',
            type: 'pick_image',
            promptHe: 'איפה ה-Dog?',
            promptEn: 'Dog',
            audioText: 'Dog',
            correctOptionId: 'dog',
            tipHe: 'Dog = כלב (דוֹג)',
            options: [
              { id: 'bird', labelEn: 'Bird', labelHe: 'ציפור', artworkKey: 'bird' },
              { id: 'dog', labelEn: 'Dog', labelHe: 'כלב', artworkKey: 'dog' },
              { id: 'cat', labelEn: 'Cat', labelHe: 'חתול', artworkKey: 'cat' },
              { id: 'frog', labelEn: 'Frog', labelHe: 'צפרדע', artworkKey: 'frog' },
            ],
          },
          {
            id: 'u1-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "שלום" באנגלית?',
            artworkKey: 'hello',
            correctOptionId: 'hello',
            tipHe: 'Hello = שלום! (הֶלוֹ)',
            options: [
              { id: 'hello', labelEn: 'Hello' },
              { id: 'cat', labelEn: 'Cat' },
              { id: 'dog', labelEn: 'Dog' },
              { id: 'bird', labelEn: 'Bird' },
            ],
          },
          {
            id: 'u1-l1-e4',
            type: 'listen_pick',
            promptHe: 'הקשיבו היטב — איזו מילה שמעתם?',
            audioText: 'Bird',
            correctOptionId: 'bird',
            tipHe: 'Bird = ציפור (בֵּרְד)',
            options: [
              { id: 'dog', labelEn: 'Dog', artworkKey: 'dog' },
              { id: 'bird', labelEn: 'Bird', artworkKey: 'bird' },
              { id: 'cat', labelEn: 'Cat', artworkKey: 'cat' },
              { id: 'hello', labelEn: 'Hello', artworkKey: 'hello' },
            ],
          },
          {
            id: 'u1-l1-e5',
            type: 'match_pairs',
            promptHe: 'התאימו בין המילים באנגלית לעברית!',
            tipHe: 'כל הכבוד! זכרתם את כל החיות והברכות!',
            pairs: [
              { id: 'p1', en: 'Cat', he: 'חתול' },
              { id: 'p2', en: 'Dog', he: 'כלב' },
              { id: 'p3', en: 'Bird', he: 'ציפור' },
              { id: 'p4', en: 'Hello', he: 'שלום' },
            ],
          },
        ],
      },
      {
        id: 'u1-l2',
        unitId: 'unit-1',
        indexInUnit: 1,
        titleHe: 'חיות במים ובאגם',
        subtitleHe: 'דג, צפרדע וברווז חמוד',
        xpReward: 20,
        wordIds: ['fish', 'frog', 'duck', 'bye'],
        exercises: [
          {
            id: 'u1-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Fish',
            promptEn: 'Fish',
            audioText: 'Fish',
            correctOptionId: 'fish',
            tipHe: 'Fish = דג (פִישׁ)',
            options: [
              { id: 'frog', labelEn: 'Frog', labelHe: 'צפרדע', artworkKey: 'frog' },
              { id: 'fish', labelEn: 'Fish', labelHe: 'דג', artworkKey: 'fish' },
              { id: 'duck', labelEn: 'Duck', labelHe: 'ברווז', artworkKey: 'duck' },
              { id: 'cat', labelEn: 'Cat', labelHe: 'חתול', artworkKey: 'cat' },
            ],
          },
          {
            id: 'u1-l2-e2',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Frog',
            promptEn: 'Frog',
            audioText: 'Frog',
            correctOptionId: 'frog',
            tipHe: 'Frog = צפרדע (פְרוֹג)',
            options: [
              { id: 'duck', labelEn: 'Duck', labelHe: 'ברווז', artworkKey: 'duck' },
              { id: 'bird', labelEn: 'Bird', labelHe: 'ציפור', artworkKey: 'bird' },
              { id: 'frog', labelEn: 'Frog', labelHe: 'צפרדע', artworkKey: 'frog' },
              { id: 'fish', labelEn: 'Fish', labelHe: 'דג', artworkKey: 'fish' },
            ],
          },
          {
            id: 'u1-l2-e3',
            type: 'translate_to_he',
            promptHe: 'מה הפירוש של המילה Duck?',
            promptEn: 'Duck',
            audioText: 'Duck',
            artworkKey: 'duck',
            correctOptionId: 'duck',
            tipHe: 'Duck = ברווז (דַאק)',
            options: [
              { id: 'duck', labelHe: 'ברווז' },
              { id: 'fish', labelHe: 'דג' },
              { id: 'dog', labelHe: 'כלב' },
              { id: 'frog', labelHe: 'צפרדע' },
            ],
          },
          {
            id: 'u1-l2-e4',
            type: 'listen_pick',
            promptHe: 'הקשיבו לפיקו ובחרו את המילה הנכונה',
            audioText: 'Bye',
            correctOptionId: 'bye',
            tipHe: 'Bye = להתראות (בַּאי)',
            options: [
              { id: 'hello', labelEn: 'Hello', artworkKey: 'hello' },
              { id: 'bye', labelEn: 'Bye', artworkKey: 'bye' },
              { id: 'duck', labelEn: 'Duck', artworkKey: 'duck' },
              { id: 'fish', labelEn: 'Fish', artworkKey: 'fish' },
            ],
          },
          {
            id: 'u1-l2-e5',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "שלום, כלב!"',
            audioText: 'Hello dog',
            targetWords: ['Hello', 'dog'],
            bankWords: ['dog', 'Hello', 'fish', 'Bye'],
            tipHe: 'Hello dog = שלום כלב!',
          },
        ],
      },
      {
        id: 'u1-l3',
        unitId: 'unit-1',
        indexInUnit: 2,
        titleHe: 'אתגר גן החיות',
        subtitleHe: 'מסכמים את כל החיות שלמדנו!',
        xpReward: 30,
        wordIds: ['cat', 'dog', 'bird', 'fish', 'frog', 'duck'],
        exercises: [
          {
            id: 'u1-l3-e1',
            type: 'match_pairs',
            promptHe: 'חברו בין כל חיה לשם שלה באנגלית',
            pairs: [
              { id: 'm1', en: 'Frog', he: 'צפרדע' },
              { id: 'm2', en: 'Fish', he: 'דג' },
              { id: 'm3', en: 'Duck', he: 'ברווז' },
              { id: 'm4', en: 'Bird', he: 'ציפור' },
            ],
          },
          {
            id: 'u1-l3-e2',
            type: 'listen_pick',
            promptHe: 'איזו חיה פיקו אומר?',
            audioText: 'Frog',
            correctOptionId: 'frog',
            options: [
              { id: 'dog', labelEn: 'Dog', artworkKey: 'dog' },
              { id: 'frog', labelEn: 'Frog', artworkKey: 'frog' },
              { id: 'duck', labelEn: 'Duck', artworkKey: 'duck' },
              { id: 'cat', labelEn: 'Cat', artworkKey: 'cat' },
            ],
          },
          {
            id: 'u1-l3-e3',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "להתראות, חתול!"',
            audioText: 'Bye cat',
            targetWords: ['Bye', 'cat'],
            bankWords: ['cat', 'Bye', 'Hello', 'bird'],
            tipHe: 'Bye cat = להתראות חתול!',
          },
          {
            id: 'u1-l3-e4',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "ברווז" באנגלית?',
            artworkKey: 'duck',
            correctOptionId: 'duck',
            options: [
              { id: 'dog', labelEn: 'Dog' },
              { id: 'duck', labelEn: 'Duck' },
              { id: 'fish', labelEn: 'Fish' },
              { id: 'frog', labelEn: 'Frog' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    number: 2,
    titleHe: 'צבעים ומספרים',
    subtitleHe: 'קשת בענן וספירה מ-1 עד 5',
    accentBg: 'bg-sky-500',
    accentBorder: 'border-sky-700',
    accentText: 'text-sky-700',
    accentLight: 'bg-sky-50',
    bannerImage: ASSETS.unitColors,
    lessons: [
      {
        id: 'u2-l1',
        unitId: 'unit-2',
        indexInUnit: 0,
        titleHe: 'קשת של צבעים',
        subtitleHe: 'אדום, כחול, צהוב וירוק',
        xpReward: 20,
        wordIds: ['red', 'blue', 'yellow', 'green'],
        exercises: [
          {
            id: 'u2-l1-e1',
            type: 'pick_image',
            promptHe: 'איזה צבע הוא Red?',
            promptEn: 'Red',
            audioText: 'Red',
            correctOptionId: 'red',
            tipHe: 'Red = אדום (רֶד)',
            options: [
              { id: 'blue', labelEn: 'Blue', labelHe: 'כחול', artworkKey: 'blue' },
              { id: 'red', labelEn: 'Red', labelHe: 'אדום', artworkKey: 'red' },
              { id: 'yellow', labelEn: 'Yellow', labelHe: 'צהוב', artworkKey: 'yellow' },
              { id: 'green', labelEn: 'Green', labelHe: 'ירוק', artworkKey: 'green' },
            ],
          },
          {
            id: 'u2-l1-e2',
            type: 'pick_image',
            promptHe: 'איזה צבע הוא Blue?',
            promptEn: 'Blue',
            audioText: 'Blue',
            correctOptionId: 'blue',
            tipHe: 'Blue = כחול (בְּלוּ)',
            options: [
              { id: 'green', labelEn: 'Green', labelHe: 'ירוק', artworkKey: 'green' },
              { id: 'yellow', labelEn: 'Yellow', labelHe: 'צהוב', artworkKey: 'yellow' },
              { id: 'blue', labelEn: 'Blue', labelHe: 'כחול', artworkKey: 'blue' },
              { id: 'red', labelEn: 'Red', labelHe: 'אדום', artworkKey: 'red' },
            ],
          },
          {
            id: 'u2-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "צהוב" באנגלית?',
            artworkKey: 'yellow',
            correctOptionId: 'yellow',
            tipHe: 'Yellow = צהוב (יֶלוֹ)',
            options: [
              { id: 'yellow', labelEn: 'Yellow' },
              { id: 'green', labelEn: 'Green' },
              { id: 'red', labelEn: 'Red' },
              { id: 'blue', labelEn: 'Blue' },
            ],
          },
          {
            id: 'u2-l1-e4',
            type: 'listen_pick',
            promptHe: 'הקשיבו ובחרו את הצבע הנכון',
            audioText: 'Green',
            correctOptionId: 'green',
            tipHe: 'Green = ירוק (גְרִין)',
            options: [
              { id: 'red', labelEn: 'Red', artworkKey: 'red' },
              { id: 'green', labelEn: 'Green', artworkKey: 'green' },
              { id: 'yellow', labelEn: 'Yellow', artworkKey: 'yellow' },
              { id: 'blue', labelEn: 'Blue', artworkKey: 'blue' },
            ],
          },
          {
            id: 'u2-l1-e5',
            type: 'match_pairs',
            promptHe: 'התאימו בין הצבעים באנגלית לעברית',
            pairs: [
              { id: 'c1', en: 'Red', he: 'אדום' },
              { id: 'c2', en: 'Blue', he: 'כחול' },
              { id: 'c3', en: 'Yellow', he: 'צהוב' },
              { id: 'c4', en: 'Green', he: 'ירוק' },
            ],
          },
        ],
      },
      {
        id: 'u2-l2',
        unitId: 'unit-2',
        indexInUnit: 1,
        titleHe: 'סופרים עד חמש!',
        subtitleHe: 'One, Two, Three, Four, Five',
        xpReward: 25,
        wordIds: ['one', 'two', 'three', 'four', 'five'],
        exercises: [
          {
            id: 'u2-l2-e1',
            type: 'pick_image',
            promptHe: 'איזה מספר הוא Three?',
            promptEn: 'Three',
            audioText: 'Three',
            correctOptionId: 'three',
            tipHe: 'Three = 3 (שלוש)',
            options: [
              { id: 'one', labelEn: 'One', labelHe: '1', artworkKey: 'num1' },
              { id: 'two', labelEn: 'Two', labelHe: '2', artworkKey: 'num2' },
              { id: 'three', labelEn: 'Three', labelHe: '3', artworkKey: 'num3' },
              { id: 'five', labelEn: 'Five', labelHe: '5', artworkKey: 'num5' },
            ],
          },
          {
            id: 'u2-l2-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו למספר ובחרו נכון',
            audioText: 'Five',
            correctOptionId: 'five',
            tipHe: 'Five = 5 (חמש)',
            options: [
              { id: 'two', labelEn: 'Two', artworkKey: 'num2' },
              { id: 'four', labelEn: 'Four', artworkKey: 'num4' },
              { id: 'five', labelEn: 'Five', artworkKey: 'num5' },
              { id: 'one', labelEn: 'One', artworkKey: 'num1' },
            ],
          },
          {
            id: 'u2-l2-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "שתיים" (2) באנגלית?',
            artworkKey: 'num2',
            correctOptionId: 'two',
            options: [
              { id: 'one', labelEn: 'One' },
              { id: 'two', labelEn: 'Two' },
              { id: 'three', labelEn: 'Three' },
              { id: 'four', labelEn: 'Four' },
            ],
          },
          {
            id: 'u2-l2-e4',
            type: 'match_pairs',
            promptHe: 'התאימו כל מספר לשם שלו',
            pairs: [
              { id: 'n1', en: 'One', he: '1 - אחת' },
              { id: 'n2', en: 'Two', he: '2 - שתיים' },
              { id: 'n3', en: 'Four', he: '4 - ארבע' },
              { id: 'n4', en: 'Five', he: '5 - חמש' },
            ],
          },
        ],
      },
      {
        id: 'u2-l3',
        unitId: 'unit-2',
        indexInUnit: 2,
        titleHe: 'חיות צבעוניות!',
        subtitleHe: 'מחברים צבעים וחיות יחד',
        xpReward: 30,
        wordIds: ['orange', 'purple'],
        exercises: [
          {
            id: 'u2-l3-e1',
            type: 'pick_image',
            promptHe: 'בחרו את הצבע Orange',
            promptEn: 'Orange',
            audioText: 'Orange',
            correctOptionId: 'orange',
            tipHe: 'Orange = כתום (אוֹרֶנְג׳)',
            options: [
              { id: 'purple', labelEn: 'Purple', labelHe: 'סגול', artworkKey: 'purple' },
              { id: 'orange', labelEn: 'Orange', labelHe: 'כתום', artworkKey: 'orange' },
              { id: 'green', labelEn: 'Green', labelHe: 'ירוק', artworkKey: 'green' },
              { id: 'blue', labelEn: 'Blue', labelHe: 'כחול', artworkKey: 'blue' },
            ],
          },
          {
            id: 'u2-l3-e2',
            type: 'translate_to_he',
            promptHe: 'מה הצבע Purple?',
            promptEn: 'Purple',
            audioText: 'Purple',
            artworkKey: 'purple',
            correctOptionId: 'purple',
            options: [
              { id: 'purple', labelHe: 'סגול' },
              { id: 'orange', labelHe: 'כתום' },
              { id: 'yellow', labelHe: 'צהוב' },
              { id: 'red', labelHe: 'אדום' },
            ],
          },
          {
            id: 'u2-l3-e3',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "צפרדע ירוקה"',
            audioText: 'A green frog',
            targetWords: ['A', 'green', 'frog'],
            bankWords: ['frog', 'A', 'green', 'red', 'cat'],
            tipHe: 'באנגלית הצבע בא לפני החיה: A green frog!',
          },
          {
            id: 'u2-l3-e4',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "שני כלבים"',
            audioText: 'Two dogs',
            targetWords: ['Two', 'dogs'],
            bankWords: ['dogs', 'Two', 'One', 'blue'],
            tipHe: 'Two dogs = שני כלבים!',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-3',
    number: 3,
    titleHe: 'פיקניק ואוכל טעים',
    subtitleHe: 'פירות, משקאות ומאכלים אהובים',
    accentBg: 'bg-amber-500',
    accentBorder: 'border-amber-700',
    accentText: 'text-amber-700',
    accentLight: 'bg-amber-50',
    bannerImage: ASSETS.unitFood,
    lessons: [
      {
        id: 'u3-l1',
        unitId: 'unit-3',
        indexInUnit: 0,
        titleHe: 'פירות ושתייה',
        subtitleHe: 'תפוח, בננה, חלב ומים',
        xpReward: 20,
        wordIds: ['apple', 'banana', 'milk', 'water'],
        exercises: [
          {
            id: 'u3-l1-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Apple?',
            promptEn: 'Apple',
            audioText: 'Apple',
            correctOptionId: 'apple',
            tipHe: 'Apple = תפוח (אֶפֶּל)',
            options: [
              { id: 'apple', labelEn: 'Apple', labelHe: 'תפוח', artworkKey: 'apple' },
              { id: 'banana', labelEn: 'Banana', labelHe: 'בננה', artworkKey: 'banana' },
              { id: 'milk', labelEn: 'Milk', labelHe: 'חלב', artworkKey: 'milk' },
              { id: 'water', labelEn: 'Water', labelHe: 'מים', artworkKey: 'water' },
            ],
          },
          {
            id: 'u3-l1-e2',
            type: 'listen_pick',
            promptHe: 'מה פיקו רוצה לשתות?',
            audioText: 'Milk',
            correctOptionId: 'milk',
            tipHe: 'Milk = חלב (מִילְק)',
            options: [
              { id: 'water', labelEn: 'Water', artworkKey: 'water' },
              { id: 'milk', labelEn: 'Milk', artworkKey: 'milk' },
              { id: 'apple', labelEn: 'Apple', artworkKey: 'apple' },
              { id: 'banana', labelEn: 'Banana', artworkKey: 'banana' },
            ],
          },
          {
            id: 'u3-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "מים" באנגלית?',
            artworkKey: 'water',
            correctOptionId: 'water',
            options: [
              { id: 'milk', labelEn: 'Milk' },
              { id: 'water', labelEn: 'Water' },
              { id: 'apple', labelEn: 'Apple' },
              { id: 'banana', labelEn: 'Banana' },
            ],
          },
          {
            id: 'u3-l1-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין האוכל לשם שלו',
            pairs: [
              { id: 'f1', en: 'Apple', he: 'תפוח' },
              { id: 'f2', en: 'Banana', he: 'בננה' },
              { id: 'f3', en: 'Milk', he: 'חלב' },
              { id: 'f4', en: 'Water', he: 'מים' },
            ],
          },
        ],
      },
      {
        id: 'u3-l2',
        unitId: 'unit-3',
        indexInUnit: 1,
        titleHe: 'פיצה, עוגה וגלידה!',
        subtitleHe: 'מסיבת הפינוקים הגדולה',
        xpReward: 25,
        wordIds: ['bread', 'cake', 'pizza', 'ice_cream'],
        exercises: [
          {
            id: 'u3-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Cake',
            promptEn: 'Cake',
            audioText: 'Cake',
            correctOptionId: 'cake',
            tipHe: 'Cake = עוגה (קֵייק)',
            options: [
              { id: 'bread', labelEn: 'Bread', labelHe: 'לחם', artworkKey: 'bread' },
              { id: 'pizza', labelEn: 'Pizza', labelHe: 'פיצה', artworkKey: 'pizza' },
              { id: 'cake', labelEn: 'Cake', labelHe: 'עוגה', artworkKey: 'cake' },
              { id: 'ice_cream', labelEn: 'Ice cream', labelHe: 'גלידה', artworkKey: 'ice_cream' },
            ],
          },
          {
            id: 'u3-l2-e2',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "גלידה" באנגלית?',
            artworkKey: 'ice_cream',
            correctOptionId: 'ice_cream',
            tipHe: 'Ice cream = גלידה (אַיְיס קְרִים)',
            options: [
              { id: 'cake', labelEn: 'Cake' },
              { id: 'bread', labelEn: 'Bread' },
              { id: 'ice_cream', labelEn: 'Ice cream' },
              { id: 'pizza', labelEn: 'Pizza' },
            ],
          },
          {
            id: 'u3-l2-e3',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "אני אוהב פיצה"',
            audioText: 'I like pizza',
            targetWords: ['I', 'like', 'pizza'],
            bankWords: ['pizza', 'I', 'like', 'milk', 'cat'],
            tipHe: 'I like = אני אוהב/אוהבת!',
          },
          {
            id: 'u3-l2-e4',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "תפוח אדום"',
            audioText: 'A red apple',
            targetWords: ['A', 'red', 'apple'],
            bankWords: ['apple', 'red', 'A', 'blue', 'cake'],
            tipHe: 'A red apple = תפוח אדום!',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-4',
    number: 4,
    titleHe: 'המשפחה והעולם שלי',
    subtitleHe: 'אמא, אבא, בית, שמש וכוכבים',
    accentBg: 'bg-violet-500',
    accentBorder: 'border-violet-700',
    accentText: 'text-violet-700',
    accentLight: 'bg-violet-50',
    bannerImage: ASSETS.unitFamily,
    lessons: [
      {
        id: 'u4-l1',
        unitId: 'unit-4',
        indexInUnit: 0,
        titleHe: 'אמא, אבא ובית חם',
        subtitleHe: 'האנשים והדברים הכי קרובים',
        xpReward: 25,
        wordIds: ['mom', 'dad', 'house', 'book'],
        exercises: [
          {
            id: 'u4-l1-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-House',
            promptEn: 'House',
            audioText: 'House',
            correctOptionId: 'house',
            tipHe: 'House = בית (הַאוּס)',
            options: [
              { id: 'book', labelEn: 'Book', labelHe: 'ספר', artworkKey: 'book' },
              { id: 'house', labelEn: 'House', labelHe: 'בית', artworkKey: 'house' },
              { id: 'mom', labelEn: 'Mom', labelHe: 'אמא', artworkKey: 'mom' },
              { id: 'dad', labelEn: 'Dad', labelHe: 'אבא', artworkKey: 'dad' },
            ],
          },
          {
            id: 'u4-l1-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו ובחרו את המילה',
            audioText: 'Book',
            correctOptionId: 'book',
            tipHe: 'Book = ספר (בּוּק)',
            options: [
              { id: 'house', labelEn: 'House', artworkKey: 'house' },
              { id: 'book', labelEn: 'Book', artworkKey: 'book' },
              { id: 'mom', labelEn: 'Mom', artworkKey: 'mom' },
              { id: 'dad', labelEn: 'Dad', artworkKey: 'dad' },
            ],
          },
          {
            id: 'u4-l1-e3',
            type: 'match_pairs',
            promptHe: 'התאימו בין המשפחה והבית',
            pairs: [
              { id: 'h1', en: 'Mom', he: 'אמא' },
              { id: 'h2', en: 'Dad', he: 'אבא' },
              { id: 'h3', en: 'House', he: 'בית' },
              { id: 'h4', en: 'Book', he: 'ספר' },
            ],
          },
          {
            id: 'u4-l1-e4',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "שלום אמא!"',
            audioText: 'Hello Mom',
            targetWords: ['Hello', 'Mom'],
            bankWords: ['Mom', 'Hello', 'Dad', 'Book'],
          },
        ],
      },
      {
        id: 'u4-l2',
        unitId: 'unit-4',
        indexInUnit: 1,
        titleHe: 'שמש, ירח וכוכבים',
        subtitleHe: 'בוקר טוב, לילה טוב ואני שמח!',
        xpReward: 30,
        wordIds: ['sun', 'moon', 'star', 'happy'],
        exercises: [
          {
            id: 'u4-l2-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Sun?',
            promptEn: 'Sun',
            audioText: 'Sun',
            correctOptionId: 'sun',
            tipHe: 'Sun = שמש (סַאן)',
            options: [
              { id: 'moon', labelEn: 'Moon', labelHe: 'ירח', artworkKey: 'moon' },
              { id: 'star', labelEn: 'Star', labelHe: 'כוכב', artworkKey: 'star' },
              { id: 'sun', labelEn: 'Sun', labelHe: 'שמש', artworkKey: 'sun' },
              { id: 'happy', labelEn: 'Happy', labelHe: 'שמח', artworkKey: 'happy' },
            ],
          },
          {
            id: 'u4-l2-e2',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "ירח" באנגלית?',
            artworkKey: 'moon',
            correctOptionId: 'moon',
            options: [
              { id: 'sun', labelEn: 'Sun' },
              { id: 'moon', labelEn: 'Moon' },
              { id: 'star', labelEn: 'Star' },
              { id: 'happy', labelEn: 'Happy' },
            ],
          },
          {
            id: 'u4-l2-e3',
            type: 'word_bank',
            promptHe: 'סדרו את המשפט: "אני שמח!"',
            audioText: 'I am happy',
            targetWords: ['I', 'am', 'happy'],
            bankWords: ['happy', 'I', 'am', 'sun', 'moon'],
            tipHe: 'I am happy = אני שמח / אני שמחה!',
          },
          {
            id: 'u4-l2-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין השמיים לרגשות',
            pairs: [
              { id: 's1', en: 'Sun', he: 'שמש' },
              { id: 's2', en: 'Moon', he: 'ירח' },
              { id: 's3', en: 'Star', he: 'כוכב' },
              { id: 's4', en: 'Happy', he: 'שמח' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-5',
    number: 5,
    titleHe: 'הגוף שלי והבגדים',
    subtitleHe: 'איברי הגוף, כובע, חולצה ונעליים',
    accentBg: 'bg-rose-500',
    accentBorder: 'border-rose-700',
    accentText: 'text-rose-700',
    accentLight: 'bg-rose-50',
    bannerImage: ASSETS.unitClothes,
    lessons: [
      {
        id: 'u5-l1',
        unitId: 'unit-5',
        indexInUnit: 0,
        titleHe: 'עיניים, אף ויד',
        subtitleHe: 'מכירים את הגוף שלנו באנגלית',
        xpReward: 25,
        wordIds: ['eyes', 'nose', 'hand', 'foot'],
        exercises: [
          {
            id: 'u5-l1-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Eyes?',
            promptEn: 'Eyes',
            audioText: 'Eyes',
            correctOptionId: 'eyes',
            tipHe: 'Eyes = עיניים (אַייז)',
            options: [
              { id: 'eyes', labelEn: 'Eyes', labelHe: 'עיניים', artworkKey: 'eyes' },
              { id: 'nose', labelEn: 'Nose', labelHe: 'אף', artworkKey: 'nose' },
              { id: 'hand', labelEn: 'Hand', labelHe: 'יד', artworkKey: 'hand' },
              { id: 'foot', labelEn: 'Foot', labelHe: 'כף רגל', artworkKey: 'foot' },
            ],
          },
          {
            id: 'u5-l1-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו לפיקו ובחרו את איבר הגוף',
            audioText: 'Hand',
            correctOptionId: 'hand',
            tipHe: 'Hand = יד (הֶאנְד)',
            options: [
              { id: 'nose', labelEn: 'Nose', artworkKey: 'nose' },
              { id: 'hand', labelEn: 'Hand', artworkKey: 'hand' },
              { id: 'foot', labelEn: 'Foot', artworkKey: 'foot' },
              { id: 'eyes', labelEn: 'Eyes', artworkKey: 'eyes' },
            ],
          },
          {
            id: 'u5-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "אף" באנגלית?',
            artworkKey: 'nose',
            correctOptionId: 'nose',
            tipHe: 'Nose = אף (נוֹז)',
            options: [
              { id: 'eyes', labelEn: 'Eyes' },
              { id: 'hand', labelEn: 'Hand' },
              { id: 'nose', labelEn: 'Nose' },
              { id: 'foot', labelEn: 'Foot' },
            ],
          },
          {
            id: 'u5-l1-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין איברי הגוף באנגלית לעברית',
            pairs: [
              { id: 'b1', en: 'Eyes', he: 'עיניים' },
              { id: 'b2', en: 'Nose', he: 'אף' },
              { id: 'b3', en: 'Hand', he: 'יד' },
              { id: 'b4', en: 'Foot', he: 'כף רגל' },
            ],
          },
        ],
      },
      {
        id: 'u5-l2',
        unitId: 'unit-5',
        indexInUnit: 1,
        titleHe: 'מה לובשים היום?',
        subtitleHe: 'כובע, חולצה, נעליים ומעיל',
        xpReward: 25,
        wordIds: ['hat', 'shirt', 'shoes', 'coat'],
        exercises: [
          {
            id: 'u5-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Hat',
            promptEn: 'Hat',
            audioText: 'Hat',
            correctOptionId: 'hat',
            tipHe: 'Hat = כובע (הֶאט)',
            options: [
              { id: 'shirt', labelEn: 'Shirt', labelHe: 'חולצה', artworkKey: 'shirt' },
              { id: 'hat', labelEn: 'Hat', labelHe: 'כובע', artworkKey: 'hat' },
              { id: 'shoes', labelEn: 'Shoes', labelHe: 'נעליים', artworkKey: 'shoes' },
              { id: 'coat', labelEn: 'Coat', labelHe: 'מעיל', artworkKey: 'coat' },
            ],
          },
          {
            id: 'u5-l2-e2',
            type: 'pick_image',
            promptHe: 'איפה ה-Shoes?',
            promptEn: 'Shoes',
            audioText: 'Shoes',
            correctOptionId: 'shoes',
            tipHe: 'Shoes = נעליים (שׁוּז)',
            options: [
              { id: 'coat', labelEn: 'Coat', labelHe: 'מעיל', artworkKey: 'coat' },
              { id: 'hat', labelEn: 'Hat', labelHe: 'כובע', artworkKey: 'hat' },
              { id: 'shoes', labelEn: 'Shoes', labelHe: 'נעליים', artworkKey: 'shoes' },
              { id: 'shirt', labelEn: 'Shirt', labelHe: 'חולצה', artworkKey: 'shirt' },
            ],
          },
          {
            id: 'u5-l2-e3',
            type: 'translate_to_he',
            promptHe: 'מה הפירוש של Coat?',
            promptEn: 'Coat',
            audioText: 'Coat',
            artworkKey: 'coat',
            correctOptionId: 'coat',
            tipHe: 'Coat = מעיל (קוֹט)',
            options: [
              { id: 'coat', labelHe: 'מעיל' },
              { id: 'hat', labelHe: 'כובע' },
              { id: 'shirt', labelHe: 'חולצה' },
              { id: 'shoes', labelHe: 'נעליים' },
            ],
          },
          {
            id: 'u5-l2-e4',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "כובע אדום"',
            audioText: 'A red hat',
            targetWords: ['A', 'red', 'hat'],
            bankWords: ['hat', 'A', 'red', 'coat', 'blue'],
            tipHe: 'A red hat = כובע אדום!',
          },
        ],
      },
      {
        id: 'u5-l3',
        unitId: 'unit-5',
        indexInUnit: 2,
        titleHe: 'אתגר הארון הצבעוני',
        subtitleHe: 'מחברים צבעים ובגדים במשפטים!',
        xpReward: 30,
        wordIds: ['hat', 'shirt', 'shoes', 'coat'],
        exercises: [
          {
            id: 'u5-l3-e1',
            type: 'listen_pick',
            promptHe: 'הקשיבו ובחרו את הבגד הנכון',
            audioText: 'Shirt',
            correctOptionId: 'shirt',
            options: [
              { id: 'shirt', labelEn: 'Shirt', artworkKey: 'shirt' },
              { id: 'shoes', labelEn: 'Shoes', artworkKey: 'shoes' },
              { id: 'hat', labelEn: 'Hat', artworkKey: 'hat' },
              { id: 'coat', labelEn: 'Coat', artworkKey: 'coat' },
            ],
          },
          {
            id: 'u5-l3-e2',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "הנעליים הכחולות שלי"',
            audioText: 'My blue shoes',
            targetWords: ['My', 'blue', 'shoes'],
            bankWords: ['shoes', 'My', 'blue', 'hat', 'red'],
            tipHe: 'My = שלי! My blue shoes = הנעליים הכחולות שלי.',
          },
          {
            id: 'u5-l3-e3',
            type: 'match_pairs',
            promptHe: 'התאימו בין הבגדים לשמות שלהם',
            pairs: [
              { id: 'cl1', en: 'Hat', he: 'כובע' },
              { id: 'cl2', en: 'Shirt', he: 'חולצה' },
              { id: 'cl3', en: 'Shoes', he: 'נעליים' },
              { id: 'cl4', en: 'Coat', he: 'מעיל' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-6',
    number: 6,
    titleHe: 'בבית הספר ובמשחקים',
    subtitleHe: 'תיק, עיפרון, כדור, מכונית ואופניים',
    accentBg: 'bg-indigo-500',
    accentBorder: 'border-indigo-700',
    accentText: 'text-indigo-700',
    accentLight: 'bg-indigo-50',
    bannerImage: ASSETS.unitSchool,
    lessons: [
      {
        id: 'u6-l1',
        unitId: 'unit-6',
        indexInUnit: 0,
        titleHe: 'מה יש בתיק שלי?',
        subtitleHe: 'תיק, עיפרון, ספר וכדור',
        xpReward: 25,
        wordIds: ['bag', 'pencil', 'ball', 'toy'],
        exercises: [
          {
            id: 'u6-l1-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Bag?',
            promptEn: 'Bag',
            audioText: 'Bag',
            correctOptionId: 'bag',
            tipHe: 'Bag = תיק (בֶּאג)',
            options: [
              { id: 'pencil', labelEn: 'Pencil', labelHe: 'עיפרון', artworkKey: 'pencil' },
              { id: 'bag', labelEn: 'Bag', labelHe: 'תיק', artworkKey: 'bag' },
              { id: 'ball', labelEn: 'Ball', labelHe: 'כדור', artworkKey: 'ball' },
              { id: 'book', labelEn: 'Book', labelHe: 'ספר', artworkKey: 'book' },
            ],
          },
          {
            id: 'u6-l1-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו ובחרו את החפץ',
            audioText: 'Pencil',
            correctOptionId: 'pencil',
            tipHe: 'Pencil = עיפרון (פֶּנְסִיל)',
            options: [
              { id: 'bag', labelEn: 'Bag', artworkKey: 'bag' },
              { id: 'ball', labelEn: 'Ball', artworkKey: 'ball' },
              { id: 'pencil', labelEn: 'Pencil', artworkKey: 'pencil' },
              { id: 'toy', labelEn: 'Toy', artworkKey: 'toy' },
            ],
          },
          {
            id: 'u6-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "כדור" באנגלית?',
            artworkKey: 'ball',
            correctOptionId: 'ball',
            tipHe: 'Ball = כדור (בּוֹל)',
            options: [
              { id: 'bag', labelEn: 'Bag' },
              { id: 'ball', labelEn: 'Ball' },
              { id: 'toy', labelEn: 'Toy' },
              { id: 'pencil', labelEn: 'Pencil' },
            ],
          },
          {
            id: 'u6-l1-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין החפצים',
            pairs: [
              { id: 'sc1', en: 'Bag', he: 'תיק' },
              { id: 'sc2', en: 'Pencil', he: 'עיפרון' },
              { id: 'sc3', en: 'Ball', he: 'כדור' },
              { id: 'sc4', en: 'Toy', he: 'צעצוע' },
            ],
          },
        ],
      },
      {
        id: 'u6-l2',
        unitId: 'unit-6',
        indexInUnit: 1,
        titleHe: 'מכונית ואופניים!',
        subtitleHe: 'יוצאים לטיול ולשחק בחוץ',
        xpReward: 25,
        wordIds: ['car', 'bike', 'ball', 'toy'],
        exercises: [
          {
            id: 'u6-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Car',
            promptEn: 'Car',
            audioText: 'Car',
            correctOptionId: 'car',
            tipHe: 'Car = מכונית (קָאר)',
            options: [
              { id: 'bike', labelEn: 'Bike', labelHe: 'אופניים', artworkKey: 'bike' },
              { id: 'car', labelEn: 'Car', labelHe: 'מכונית', artworkKey: 'car' },
              { id: 'ball', labelEn: 'Ball', labelHe: 'כדור', artworkKey: 'ball' },
              { id: 'toy', labelEn: 'Toy', labelHe: 'צעצוע', artworkKey: 'toy' },
            ],
          },
          {
            id: 'u6-l2-e2',
            type: 'translate_to_he',
            promptHe: 'מה הפירוש של Bike?',
            promptEn: 'Bike',
            audioText: 'Bike',
            artworkKey: 'bike',
            correctOptionId: 'bike',
            tipHe: 'Bike = אופניים (בַּייק)',
            options: [
              { id: 'bike', labelHe: 'אופניים' },
              { id: 'car', labelHe: 'מכונית' },
              { id: 'bag', labelHe: 'תיק' },
              { id: 'ball', labelHe: 'כדור' },
            ],
          },
          {
            id: 'u6-l2-e3',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "מכונית צהובה"',
            audioText: 'A yellow car',
            targetWords: ['A', 'yellow', 'car'],
            bankWords: ['car', 'yellow', 'A', 'bike', 'green'],
            tipHe: 'A yellow car = מכונית צהובה!',
          },
          {
            id: 'u6-l2-e4',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "האופניים שלי"',
            audioText: 'My bike',
            targetWords: ['My', 'bike'],
            bankWords: ['bike', 'My', 'car', 'ball'],
          },
        ],
      },
      {
        id: 'u6-l3',
        unitId: 'unit-6',
        indexInUnit: 2,
        titleHe: 'אלופי הכיתה והמגרש',
        subtitleHe: 'סיכום יחידת בית הספר והמשחקים',
        xpReward: 30,
        wordIds: ['bag', 'pencil', 'ball', 'car', 'bike', 'toy'],
        exercises: [
          {
            id: 'u6-l3-e1',
            type: 'listen_pick',
            promptHe: 'איזה צעצוע פיקו אמר?',
            audioText: 'Bike',
            correctOptionId: 'bike',
            options: [
              { id: 'car', labelEn: 'Car', artworkKey: 'car' },
              { id: 'bike', labelEn: 'Bike', artworkKey: 'bike' },
              { id: 'ball', labelEn: 'Ball', artworkKey: 'ball' },
              { id: 'toy', labelEn: 'Toy', artworkKey: 'toy' },
            ],
          },
          {
            id: 'u6-l3-e2',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "עיפרון צהוב"',
            audioText: 'A yellow pencil',
            targetWords: ['A', 'yellow', 'pencil'],
            bankWords: ['pencil', 'A', 'yellow', 'bag', 'red'],
          },
          {
            id: 'u6-l3-e3',
            type: 'match_pairs',
            promptHe: 'התאימו בין כל המילים שלמדנו',
            pairs: [
              { id: 'g1', en: 'Car', he: 'מכונית' },
              { id: 'g2', en: 'Bike', he: 'אופניים' },
              { id: 'g3', en: 'Pencil', he: 'עיפרון' },
              { id: 'g4', en: 'Bag', he: 'תיק' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-7',
    number: 7,
    titleHe: 'טבע ומזג אוויר',
    subtitleHe: 'עצים, פרחים, גשם, שלג וקשת בענן',
    accentBg: 'bg-teal-500',
    accentBorder: 'border-teal-700',
    accentText: 'text-teal-700',
    accentLight: 'bg-teal-50',
    bannerImage: ASSETS.unitNature,
    lessons: [
      {
        id: 'u7-l1',
        unitId: 'unit-7',
        indexInUnit: 0,
        titleHe: 'מטיילים בגינה וביער',
        subtitleHe: 'עץ, פרח, הר וענן',
        xpReward: 25,
        wordIds: ['tree', 'flower', 'mountain', 'cloud'],
        exercises: [
          {
            id: 'u7-l1-e1',
            type: 'pick_image',
            promptHe: 'איפה ה-Tree?',
            promptEn: 'Tree',
            audioText: 'Tree',
            correctOptionId: 'tree',
            tipHe: 'Tree = עץ (טְרִי)',
            options: [
              { id: 'tree', labelEn: 'Tree', labelHe: 'עץ', artworkKey: 'tree' },
              { id: 'flower', labelEn: 'Flower', labelHe: 'פרח', artworkKey: 'flower' },
              { id: 'mountain', labelEn: 'Mountain', labelHe: 'הר', artworkKey: 'mountain' },
              { id: 'cloud', labelEn: 'Cloud', labelHe: 'ענן', artworkKey: 'cloud' },
            ],
          },
          {
            id: 'u7-l1-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו היטב ובחרו מה שמעתם',
            audioText: 'Flower',
            correctOptionId: 'flower',
            tipHe: 'Flower = פרח (פְלַאוֶור)',
            options: [
              { id: 'cloud', labelEn: 'Cloud', artworkKey: 'cloud' },
              { id: 'tree', labelEn: 'Tree', artworkKey: 'tree' },
              { id: 'flower', labelEn: 'Flower', artworkKey: 'flower' },
              { id: 'mountain', labelEn: 'Mountain', artworkKey: 'mountain' },
            ],
          },
          {
            id: 'u7-l1-e3',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "ענן" באנגלית?',
            artworkKey: 'cloud',
            correctOptionId: 'cloud',
            tipHe: 'Cloud = ענן (קְלַאוּד)',
            options: [
              { id: 'tree', labelEn: 'Tree' },
              { id: 'cloud', labelEn: 'Cloud' },
              { id: 'flower', labelEn: 'Flower' },
              { id: 'mountain', labelEn: 'Mountain' },
            ],
          },
          {
            id: 'u7-l1-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין מראות הטבע',
            pairs: [
              { id: 'nt1', en: 'Tree', he: 'עץ' },
              { id: 'nt2', en: 'Flower', he: 'פרח' },
              { id: 'nt3', en: 'Mountain', he: 'הר' },
              { id: 'nt4', en: 'Cloud', he: 'ענן' },
            ],
          },
        ],
      },
      {
        id: 'u7-l2',
        unitId: 'unit-7',
        indexInUnit: 1,
        titleHe: 'גשם, שלג וקשת בענן',
        subtitleHe: 'מה קורה היום בשמיים?',
        xpReward: 25,
        wordIds: ['rain', 'snow', 'rainbow', 'cloud'],
        exercises: [
          {
            id: 'u7-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את ה-Rainbow',
            promptEn: 'Rainbow',
            audioText: 'Rainbow',
            correctOptionId: 'rainbow',
            tipHe: 'Rainbow = קשת בענן (רֵיינְבּוֹ)',
            options: [
              { id: 'rain', labelEn: 'Rain', labelHe: 'גשם', artworkKey: 'rain' },
              { id: 'snow', labelEn: 'Snow', labelHe: 'שלג', artworkKey: 'snow' },
              { id: 'rainbow', labelEn: 'Rainbow', labelHe: 'קשת בענן', artworkKey: 'rainbow' },
              { id: 'cloud', labelEn: 'Cloud', labelHe: 'ענן', artworkKey: 'cloud' },
            ],
          },
          {
            id: 'u7-l2-e2',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "שלג" באנגלית?',
            artworkKey: 'snow',
            correctOptionId: 'snow',
            tipHe: 'Snow = שלג (סְנוֹ)',
            options: [
              { id: 'rain', labelEn: 'Rain' },
              { id: 'snow', labelEn: 'Snow' },
              { id: 'cloud', labelEn: 'Cloud' },
              { id: 'rainbow', labelEn: 'Rainbow' },
            ],
          },
          {
            id: 'u7-l2-e3',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "אני רואה קשת בענן"',
            audioText: 'I see a rainbow',
            targetWords: ['I', 'see', 'a', 'rainbow'],
            bankWords: ['rainbow', 'I', 'a', 'see', 'snow'],
            tipHe: 'I see = אני רואה!',
          },
          {
            id: 'u7-l2-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין מזג האוויר לשם שלו',
            pairs: [
              { id: 'w1', en: 'Rain', he: 'גשם' },
              { id: 'w2', en: 'Snow', he: 'שלג' },
              { id: 'w3', en: 'Rainbow', he: 'קשת בענן' },
              { id: 'w4', en: 'Sun', he: 'שמש' },
            ],
          },
        ],
      },
      {
        id: 'u7-l3',
        unitId: 'unit-7',
        indexInUnit: 2,
        titleHe: 'חוקרי הטבע',
        subtitleHe: 'משפטים קסומים בטבע',
        xpReward: 30,
        wordIds: ['tree', 'flower', 'rain', 'rainbow'],
        exercises: [
          {
            id: 'u7-l3-e1',
            type: 'listen_pick',
            promptHe: 'מה פיקו רואה בחוץ?',
            audioText: 'Rain',
            correctOptionId: 'rain',
            options: [
              { id: 'rain', labelEn: 'Rain', artworkKey: 'rain' },
              { id: 'snow', labelEn: 'Snow', artworkKey: 'snow' },
              { id: 'tree', labelEn: 'Tree', artworkKey: 'tree' },
              { id: 'flower', labelEn: 'Flower', artworkKey: 'flower' },
            ],
          },
          {
            id: 'u7-l3-e2',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "עץ ירוק"',
            audioText: 'A green tree',
            targetWords: ['A', 'green', 'tree'],
            bankWords: ['tree', 'green', 'A', 'flower', 'red'],
          },
          {
            id: 'u7-l3-e3',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "אני אוהב שלג"',
            audioText: 'I like snow',
            targetWords: ['I', 'like', 'snow'],
            bankWords: ['snow', 'I', 'like', 'rain', 'cloud'],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-8',
    number: 8,
    titleHe: 'פעולות וכיף כל היום!',
    subtitleHe: 'לרוץ, לקפוץ, לשחות, לשיר ולשחק',
    accentBg: 'bg-orange-500',
    accentBorder: 'border-orange-700',
    accentText: 'text-orange-700',
    accentLight: 'bg-orange-50',
    bannerImage: ASSETS.unitActions,
    lessons: [
      {
        id: 'u8-l1',
        unitId: 'unit-8',
        indexInUnit: 0,
        titleHe: 'זזים, קופצים ושוחים!',
        subtitleHe: 'Run, Jump, Swim, Sing',
        xpReward: 25,
        wordIds: ['run', 'jump', 'swim', 'sing'],
        exercises: [
          {
            id: 'u8-l1-e1',
            type: 'pick_image',
            promptHe: 'איזו תמונה היא Jump?',
            promptEn: 'Jump',
            audioText: 'Jump',
            correctOptionId: 'jump',
            tipHe: 'Jump = לקפוץ (ג׳ַאמְפּ)',
            options: [
              { id: 'run', labelEn: 'Run', labelHe: 'לרוץ', artworkKey: 'run' },
              { id: 'jump', labelEn: 'Jump', labelHe: 'לקפוץ', artworkKey: 'jump' },
              { id: 'swim', labelEn: 'Swim', labelHe: 'לשחות', artworkKey: 'swim' },
              { id: 'sing', labelEn: 'Sing', labelHe: 'לשיר', artworkKey: 'sing' },
            ],
          },
          {
            id: 'u8-l1-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו לפעולה ובחרו נכון',
            audioText: 'Swim',
            correctOptionId: 'swim',
            tipHe: 'Swim = לשחות (סְוִוים)',
            options: [
              { id: 'sing', labelEn: 'Sing', artworkKey: 'sing' },
              { id: 'swim', labelEn: 'Swim', artworkKey: 'swim' },
              { id: 'run', labelEn: 'Run', artworkKey: 'run' },
              { id: 'jump', labelEn: 'Jump', artworkKey: 'jump' },
            ],
          },
          {
            id: 'u8-l1-e3',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "אני יכול לקפוץ"',
            audioText: 'I can jump',
            targetWords: ['I', 'can', 'jump'],
            bankWords: ['jump', 'I', 'can', 'swim', 'run'],
            tipHe: 'I can = אני יכול / אני יכולה!',
          },
          {
            id: 'u8-l1-e4',
            type: 'match_pairs',
            promptHe: 'התאימו בין הפעולות',
            pairs: [
              { id: 'ac1', en: 'Run', he: 'לרוץ' },
              { id: 'ac2', en: 'Jump', he: 'לקפוץ' },
              { id: 'ac3', en: 'Swim', he: 'לשחות' },
              { id: 'ac4', en: 'Sing', he: 'לשיר' },
            ],
          },
        ],
      },
      {
        id: 'u8-l2',
        unitId: 'unit-8',
        indexInUnit: 1,
        titleHe: 'לשחק, לקרוא ולישון',
        subtitleHe: 'הרגעים הכי כיפיים ביום',
        xpReward: 25,
        wordIds: ['play', 'read', 'sleep'],
        exercises: [
          {
            id: 'u8-l2-e1',
            type: 'pick_image',
            promptHe: 'בחרו את Read',
            promptEn: 'Read',
            audioText: 'Read',
            correctOptionId: 'read',
            tipHe: 'Read = לקרוא (רִיד)',
            options: [
              { id: 'play', labelEn: 'Play', labelHe: 'לשחק', artworkKey: 'play' },
              { id: 'sleep', labelEn: 'Sleep', labelHe: 'לישון', artworkKey: 'sleep' },
              { id: 'read', labelEn: 'Read', labelHe: 'לקרוא', artworkKey: 'read' },
              { id: 'sing', labelEn: 'Sing', labelHe: 'לשיר', artworkKey: 'sing' },
            ],
          },
          {
            id: 'u8-l2-e2',
            type: 'translate_to_en',
            promptHe: 'איך אומרים "לישון" באנגלית?',
            artworkKey: 'sleep',
            correctOptionId: 'sleep',
            tipHe: 'Sleep = לישון (סְלִיפּ)',
            options: [
              { id: 'play', labelEn: 'Play' },
              { id: 'read', labelEn: 'Read' },
              { id: 'sleep', labelEn: 'Sleep' },
              { id: 'run', labelEn: 'Run' },
            ],
          },
          {
            id: 'u8-l2-e3',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "אני אוהב לשחק"',
            audioText: 'I like to play',
            targetWords: ['I', 'like', 'to', 'play'],
            bankWords: ['play', 'to', 'I', 'like', 'sleep'],
            tipHe: 'I like to play = אני אוהב לשחק!',
          },
          {
            id: 'u8-l2-e4',
            type: 'word_bank',
            promptHe: 'סדרו באנגלית: "אני קורא ספר"',
            audioText: 'I read a book',
            targetWords: ['I', 'read', 'a', 'book'],
            bankWords: ['book', 'read', 'I', 'a', 'sing'],
          },
        ],
      },
      {
        id: 'u8-l3',
        unitId: 'unit-8',
        indexInUnit: 2,
        titleHe: 'הגמר הגדול של פיקו!',
        subtitleHe: 'מסכמים את כל המסע המופלא שלנו',
        xpReward: 40,
        wordIds: ['run', 'jump', 'swim', 'sing', 'play', 'read', 'sleep'],
        exercises: [
          {
            id: 'u8-l3-e1',
            type: 'match_pairs',
            promptHe: 'התאימו בין כל הפעולות האהובות',
            pairs: [
              { id: 'fn1', en: 'Play', he: 'לשחק' },
              { id: 'fn2', en: 'Read', he: 'לקרוא' },
              { id: 'fn3', en: 'Sleep', he: 'לישון' },
              { id: 'fn4', en: 'Sing', he: 'לשיר' },
            ],
          },
          {
            id: 'u8-l3-e2',
            type: 'listen_pick',
            promptHe: 'הקשיבו לפיקו ובחרו את המילה',
            audioText: 'Run',
            correctOptionId: 'run',
            options: [
              { id: 'run', labelEn: 'Run', artworkKey: 'run' },
              { id: 'jump', labelEn: 'Jump', artworkKey: 'jump' },
              { id: 'swim', labelEn: 'Swim', artworkKey: 'swim' },
              { id: 'play', labelEn: 'Play', artworkKey: 'play' },
            ],
          },
          {
            id: 'u8-l3-e3',
            type: 'word_bank',
            promptHe: 'בנו את המשפט המנצח: "אני יכול לשיר!"',
            audioText: 'I can sing',
            targetWords: ['I', 'can', 'sing'],
            bankWords: ['sing', 'can', 'I', 'sleep', 'jump'],
            tipHe: 'אלופים! אתם כבר יודעים לבנות משפטים שלמים באנגלית!',
          },
          {
            id: 'u8-l3-e4',
            type: 'word_bank',
            promptHe: 'בנו באנגלית: "אני אוהב לרוץ"',
            audioText: 'I like to run',
            targetWords: ['I', 'like', 'to', 'run'],
            bankWords: ['run', 'like', 'I', 'to', 'read'],
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = UNITS.flatMap((u) => u.lessons);

export const STICKERS: StickerBadge[] = [
  {
    id: 'first-lesson',
    titleHe: 'הצעד הראשון',
    descriptionHe: 'השלמתם את השיעור הראשון שלכם באנגלית!',
    artworkKey: 'star',
    conditionLabelHe: 'השלמת שיעור 1',
  },
  {
    id: 'perfect-score',
    titleHe: 'אלופי הדיוק',
    descriptionHe: 'סיימתם שיעור שלם בלי אף טעות!',
    artworkKey: 'happy',
    conditionLabelHe: 'שיעור מושלם (100%)',
  },
  {
    id: 'animal-friend',
    titleHe: 'חבר החיות',
    descriptionHe: 'השלמתם את כל יחידת החיות והברכות!',
    artworkKey: 'cat',
    conditionLabelHe: 'סיום יחידה 1',
  },
  {
    id: 'rainbow-artist',
    titleHe: 'אמן הצבעים',
    descriptionHe: 'השלמתם את יחידת הצבעים והמספרים!',
    artworkKey: 'purple',
    conditionLabelHe: 'סיום יחידה 2',
  },
  {
    id: 'super-chef',
    titleHe: 'שף הפיקניק',
    descriptionHe: 'השלמתם את יחידת האוכל הטעים!',
    artworkKey: 'cake',
    conditionLabelHe: 'סיום יחידה 3',
  },
  {
    id: 'style-star',
    titleHe: 'כוכב הסטייל',
    descriptionHe: 'השלמתם את יחידת הגוף והבגדים!',
    artworkKey: 'hat',
    conditionLabelHe: 'סיום יחידה 5',
  },
  {
    id: 'school-champ',
    titleHe: 'אלוף הכיתה',
    descriptionHe: 'השלמתם את יחידת בית הספר והמשחקים!',
    artworkKey: 'bike',
    conditionLabelHe: 'סיום יחידה 6',
  },
  {
    id: 'nature-explorer',
    titleHe: 'חוקר הטבע',
    descriptionHe: 'השלמתם את יחידת הטבע ומזג האוויר!',
    artworkKey: 'rainbow',
    conditionLabelHe: 'סיום יחידה 7',
  },
  {
    id: 'xp-100',
    titleHe: 'צייד כוכבים',
    descriptionHe: 'צברתם 100 נקודות ניסיון (XP)!',
    artworkKey: 'sun',
    conditionLabelHe: '100 נקודות XP',
  },
  {
    id: 'lingo-champion',
    titleHe: 'אלוף לינגו-קיד',
    descriptionHe: 'השלמתם את כל 8 היחידות במסלול הלמידה!',
    artworkKey: 'trophy',
    conditionLabelHe: 'סיום כל 8 היחידות',
  },
];
