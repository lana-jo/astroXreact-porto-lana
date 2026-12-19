export interface WordItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  type: string;
  hsk: number;
}

export const hsk1Words: WordItem[] = [
  { id: '1', hanzi: '爱', pinyin: 'ài', meaning: 'to love; to be fond of; to like; inclined (to do sth); to tend to', type: 'verba', hsk: 1 },
  { id: '2', hanzi: '八', pinyin: 'bā', meaning: 'eight', type: 'numeralia', hsk: 1 },
  { id: '3', hanzi: '爸爸', pinyin: 'bàba', meaning: '(coll.) father; dad', type: 'nomina', hsk: 1 },
  { id: '4', hanzi: '吧', pinyin: 'ba', meaning: 'bar (loanword) (serving drinks, or providing Internet ...', type: 'partikel', hsk: 1 },
  { id: '5', hanzi: '白天', pinyin: 'báitiān', meaning: 'daytime; during the day; day', type: 'nomina', hsk: 1 },
  { id: '6', hanzi: '百', pinyin: 'bǎi', meaning: 'surname Bai; hundred', type: 'numeralia', hsk: 1 },
  { id: '7', hanzi: '半', pinyin: 'bàn', meaning: 'half; semi-; incomplete', type: 'adjektiva', hsk: 1 },
  { id: '8', hanzi: '包子', pinyin: 'bāozi', meaning: 'baozi; bao (steamed stuffed bun)', type: 'nomina', hsk: 1 },
  { id: '9', hanzi: '杯子', pinyin: 'bēizi', meaning: 'cup; glass', type: 'nomina', hsk: 1 },
  { id: '10', hanzi: '北京', pinyin: 'Běijīng', meaning: 'Beijing, capital of China', type: 'nomina', hsk: 1 },
  { id: '11', hanzi: '本', pinyin: 'běn', meaning: 'roots or stems of plants; origin; source; this', type: 'nomina', hsk: 1 },
  { id: '12', hanzi: '不客气', pinyin: 'bú kèqi', meaning: 'you are welcome; polite expression', type: 'frasa', hsk: 1 },
  { id: '13', hanzi: '菜', pinyin: 'cài', meaning: 'dish (type of food); vegetables', type: 'nomina', hsk: 1 },
  { id: '14', hanzi: '茶', pinyin: 'chá', meaning: 'tea', type: 'nomina', hsk: 1 },
  { id: '15', hanzi: '吃', pinyin: 'chī', meaning: 'to eat; to consume', type: 'verba', hsk: 1 }
];

export const readingSentences = [
  { id: '1', hanzi: '小明, 你去哪儿了？', pinyin: 'Xiǎomíng, nǐ qù nǎr le?', meaning: 'Xiaoming, where did you go?' },
  { id: '2', hanzi: '今天我们学习第一课。', pinyin: 'Jīntiān wǒmen xuéxí dì yī kè.', meaning: 'Today we study lesson one.' },
  { id: '3', hanzi: '同学们, 你们好！', pinyin: 'Tóngxuémen, nǐmen hǎo!', meaning: 'Hello, students!' },
  { id: '4', hanzi: '学校里有超市。', pinyin: 'Xuéxiào lǐ yǒu chāoshì.', meaning: 'There is a supermarket in the school.' },
  { id: '5', hanzi: '外边正在下雨。', pinyin: 'Wàibian zhèngzài xià yǔ.', meaning: 'It is raining outside.' },
  { id: '6', hanzi: '电影院在医院的后边。', pinyin: 'Diànyǐngyuàn zài yīyuàn de hòubian.', meaning: 'The cinema is behind the hospital.' }
];

export const writingCharacters = [
  { id: '1', hanzi: '一', pinyin: 'yī', meaning: 'one; single; a (article)', strokes: 1, mastered: true },
  { id: '2', hanzi: '七', pinyin: 'qī', meaning: 'seven', strokes: 2, mastered: true },
  { id: '3', hanzi: '三', pinyin: 'sān', meaning: 'three', strokes: 3, mastered: true },
  { id: '4', hanzi: '上', pinyin: 'shàng', meaning: 'above; up', strokes: 3, mastered: false },
  { id: '5', hanzi: '下', pinyin: 'xià', meaning: 'down; below', strokes: 3, mastered: false },
  { id: '6', hanzi: '不', pinyin: 'bù', meaning: 'not; no', strokes: 4, mastered: false },
  { id: '7', hanzi: '两', pinyin: 'liǎng', meaning: 'two; both', strokes: 7, mastered: false },
  { id: '8', hanzi: '个', pinyin: 'gè', meaning: 'individual; general classifier', strokes: 3, mastered: false },
  { id: '9', hanzi: '中', pinyin: 'zhōng', meaning: 'center; middle', strokes: 4, mastered: false },
  { id: '10', hanzi: '么', pinyin: 'me', meaning: 'suffix', strokes: 3, mastered: false }
];
