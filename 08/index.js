// 111 変数キー
// オブジェクトのキーには予約語、String、Number、式を使うことができる(定数・変数名ではできない)
// Stringを使うと数字を先頭にしたり、スペースを入れたりできる
// Numberは負の数を使うことはできない
// 式を使うと変数を入れることができる
const interests = 'interests';
const person = {
  name: 'nanashi',
  age: 20,
  const: 'const',             // 予約語constをキーに使用
  'current city': 'Saitama',  // Stringをキーに使用
  3: 3,                       // Numberをキーに使用
  [interests]: 'programming', // 式をキーに使用
};