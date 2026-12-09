// 111 変数キー
// オブジェクトのキーには予約語、String、Number、式を使うことができる(定数・変数名ではできない)
// Stringを使うと数字を先頭にしたり、スペースを入れたりできる
// Numberは負の数を使うことはできない
// 式を使うと変数を入れることができる
const interests = 'interests';
const person = {
  name: 'nanashi',
  age: 20,
  greeting: function (){
    return 'こんにちは';
  },
  const: 'const',             // 予約語constをキーに使用
  'current city': 'Saitama',  // Stringをキーに使用
  3: 3,                       // Numberをキーに使用
  [interests]: 'programming', // 式をキーに使用
};

// 112 変数キーで定義したプロパティにアクセスする方法
// 変数キーは.ではアクセスできない
// console.log(person[3]); // エラーになる

// 定数・変数名[キー名]の形式で呼び出す。配列の呼び出しみたいな書き方
console.log(person['current city']);
console.log(person[3]);
console.log(person[interests]);
// この書き方では普通のキーの場合も文字列として指定しなくてはならない
console.log(person['name']);
// 関数の場合は['キー名'](arguments)で記述する
console.log(person['greeting']());


// 113 オブジェクトのキーは文字列として扱われる
// オブジェクトのキーは内部的にはStringで管理されている(Symbolのこともあるようだが)
for (const key of interests) {
  console.log(typeof key); // stringが9回返される
}
// 次の2つの書き方は実質的に同じ
const object113A = { name: 'hoge' };
const object113B = {'name': 'hoge' };

// .を使った呼び出しでは、変数のルールに則った文字の羅列と、予約語のみを入れることができる
console.log(interests.const); // 予約語は使用可能
// console.log(interests.3);  // エラーになる。変数名の頭文字に数字は使えない


// 114 Object.keys, values, entries
// for以外でオブジェクトのキーを取得する方法
// Object.keysメソッドを使用するとオブジェクトのキーを配列で取得できる
console.log(Object.keys(person));
// 配列なのでfor-ofを使用できる
for (const key of Object.keys(person)) {
  console.log(key);
}

// valuesは値を配列で取得できる
console.log(Object.values(person));

// entriesは各プロパティを個別に配列にしたものを、配列で取得できる
console.log(Object.entries(person));