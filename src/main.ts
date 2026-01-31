// すべてのチェックに失敗するhello world

const unused_variable="never used";  // lint: no-unused-vars, fmt: スペースなし

function greet(name:any){  // lint: no-explicit-any, fmt: スペースなし
  const x:number="hello";  // type error: stringをnumberに代入, fmt: スペースなし
      console.log("Hello, "+name);  // fmt: 不正なインデント
}

var message="Hello World"  // lint: no-var, fmt: スペースなし, セミコロンなし

greet(message)

eval("console.log('bad')");  // lint: no-eval
