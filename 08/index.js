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
  3.1: 3.1,                   // 小数も使用可能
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
for (const key in person) {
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


// 115 キーの順番
// Object.keysおよびfor-inループで共通（Object.values, Object.entriesも共通）
// キーが整数のものが先に呼び出される。整数が小さいものから順番に呼び出し
// ->キーの整数が3ではなく'3'であっても同じ
// 整数以外の場合は定義した順番に呼び出される
// personオブジェクトではキーが3のものが最初に呼び出され、残りは定義した順番に呼び出される
// conosole.logは統一された仕様ではなく、表示順はブラウザによって異なる。


// 116 delete演算子
const object116 = {
  hoge: 'hoge',
  fuga: 'fuga',
  piyo: 'piyo',
};
// deleteの後に消したいプロパティを指定する
delete object116.fuga;
delete object116['piyo'];
console.log(object116);


// 117 プロパティの省略気記法
// 宣言済みの変数・定数と同じ名前のプロパティ・値を設定するときの省略記法
let name = 'Espresso';
let size = 350;
const coffee = {
  name,  // name: 'Espresso', と書くのと同じ
  size,  // size: 350, と書くのと同じ
};
console.log(coffee);


// 118 スプレッド構文
// 同じ内容のオブジェクトを新規作成する時に使用
const coffee2 = coffee;           // 定数に入るのはオブジェクトのアドレスだけで、違うオブジェクトを作成しているわけではない
console.log(coffee === coffee2);  // true 定数の名前が違うだけで、同一のオブジェクトを参照しているため
// スプレッド構文
const coffee3 = { ...coffee };    // 同じ内容の別オブジェクトを作れる
console.log(coffee === coffee3);  // false 内容は同じだが別のオブジェクトであるため
// スプレッド構文に加えて別のプロパティを追加したり、上書きすることもできる
const coffee4 = {
  ...coffee,
  isHot: true,   // プロパティの追加
  name: 'Latte', // 後に書いたもので上書きされる
};

// 注意点：スプレッド構文はshallow copy(浅いコピー)である
// オブジェクトの中にオブジェクトがあると、それを共有してしまう
coffee.nutritions = { // coffeeにオブジェクトのプロパティを追加
  calories: 5,
  sugars: 0,
};
const coffee5 = {
  ...coffee,
};
console.log(coffee.nutritions === coffee5.nutritions); // true 同じオブジェクトを参照しているため
// 回避するための正式な記法は特に無い
// 以下のような書き方などで回避できる。冗長だが
const coffee6 = {
  ...coffee,
  nutritions: {
    ...coffee.nutritions,
  },
};
console.log(coffee.nutritions === coffee6.nutritions); // false


// 119 Object.assign
// 第1引数のオブジェクトに、第2引数以降のオブジェクトのプロパティを加えて(またはオーバーライドして)返すメソッド
// 第1引数のオブジェクトが書き換えられ、メソッド自体の戻り値も変更した第1引数のオブジェクトになる
const o1 = { a: 1 };
const o2 = { a: 2, b: 2 };
const o3 = { a: 3, b: 3, c: 3 };
const newObj = Object.assign(o1, o2, o3); // 基準になるのは第1引数のオブジェクト。第2引数以降は何個も追加でき、同じキーのプロパティは右に書いたものでオーバーライドされる
console.log(o1 === newObj); // true 同じアドレスを参照している
// 第1引数に新しいオブジェクトを指定すると、スプレッド構文的な使い方もできる
const newCoffee = Object.assign({}, coffee, { isHot: true });
console.log(newCoffee);
console.log(coffee); // 新しいオブジェクトを作るため、元のオブジェクトに変更はない


// 120 分割代入
// const {}やlet {}と書くと複数の定数・変数にオブジェクトの値を代入できる
const book = {
  title: 'JS course',
  price: 9.99,
  author: {
    firstName: 'Yoshi',
    lastName: 'pi',
  },
};

// 以下2行の書き方と
// const title = book.title;
// const author = book.author;

// 以下の分割代入の書き方は同じ結果になる
const { title, author } = book;

console.log(title, author);

// 分割代入で別名をつけるときは以下の書き方になる
let { title: bookTitle } = book;
console.log(bookTitle);

// 分割代入でオブジェクトの中のオブジェクトの値を代入するときは以下の書き方になる
const {
  author: {firstName, lastName},
} = book;
console.log(firstName, lastName);
// 別名も付けられる
const {
  author: {firstName: bookAuthorFirstName, lastName: bookAuthorLastName},
} = book;
console.log(bookAuthorFirstName, bookAuthorLastName);

// 分割代入は関数のパラメーターとしても使える
// 同じキーを持つ複数のオブジェクトに適用でき、また関数スコープのため変数を無駄に増やさずに済む
// 関数では別名や下に書いた初期値やスプレッドはあまり使わない
const obj120 = {
  hoge: 'hoge',
  fuga: 'fuga',
  piyo: 'piyo',
};
const showObj = (
  { hoge, fuga, piyo }
) => { 
  console.log(hoge);
};
showObj(obj120); // 引数の指定をしないとundefinedのプロパティを探すためエラーになる
// console.log(hoge); // 関数スコープなのでis not definedになる

// 以下はあまり使われない
// オブジェクトにないキーを指定するとundefinedになる
const { publisher } = book;
console.log(publisher);
// デフォルト値を設定することができる。オブジェクトに該当するプロパティがなかった時に代入される
const {
  price = 10,
  year = 2026,
} = book;
console.log(price, year); // priceは9.99のまま、yearだけデフォルト値が代入される

// スプレッド構文的な書き方で、指定していないものをまとめてオブジェクトで取得できる
const {
  hoge: hogehoge,
  ...etc // これはmust be last elementのため、後ろにカンマを付けるとエラーになる。名前は何でも良い
} = obj120;
console.log(etc);


// 121 in演算子
// 指定したキー名のプロパティがオブジェクトにあるときtrueを返す
console.log('title' in book); // true
console.log('hoge' in book);  // false

// 条件式ではtruthy/falsyでも同様のことができるが、値がundefinedやnullのときもtrueを返すのが違い
const obj121 = {
  undefinedProperty: undefined,
  nullProperty: null,
};

if (obj121.undefinedProperty) {
  console.log('truthy/falsyで判定する場合1'); // 実行されない
}
if (obj121.nullProperty) {
  console.log('truthy/falsyで判定する場合2'); // 実行されない
}
if ('undefinedProperty' in obj121) {
  console.log('inで値がundefinedのプロパティがあるか確認する');
}
if ('undefinedProperty' in obj121) {
  console.log('inで値がnullのプロパティがあるか確認する');
}


// 122 Optional Chaining ?.
// RubyのSafe navigation operator(ぼっち演算子)のようなもの
// ?.の前の式がundefinedかnullならその時点でundefinedを返し、その後の処理を行わない
let user = undefined;
// console.log(user.name); // undefinedやnullに実行するとエラーになる
console.log(user?.name); // undefinedが返る

// 存在しないものに実行するとエラーになる
// user122?.name;

// メソッド呼び出し時にも使用可能
console.log(user?.sayHello());

// 関数オブジェクトの呼び出しにも使用可能
console.log(user?.());

// [Bracket]を使ったオブジェクトのプロパティ呼び出しにも使える
console.log(user?.['name']);

// delete演算子でundefinedかnullの値を削除しようとするとtrueが返る
console.log(delete user?.name);
// Railsのuser&.destroyに近いかも

// Optional chainingを代入演算子の左辺に記述することはできない
// 読み取りか削除の際にしか使用できない
// user?.name = 'hoge'; // Invalid left-hand side in assignment