// hello world that fails all checks

const unused_variable="never used";  // lint: no-unused-vars, fmt: no space

function greet(name:any){  // lint: no-explicit-any, fmt: no space
  const x:number="hello";  // type error: assigning string to number, fmt: no space
      console.log("Hello, "+name);  // fmt: invalid indentation
}

var message="Hello World"  // lint: no-var, fmt: no space, no semicolon

greet(message)

eval("console.log('bad')");  // lint: no-eval
