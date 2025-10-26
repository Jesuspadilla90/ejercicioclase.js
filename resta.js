import readline from 'readline'

const rl = readline.createInterface({
    input :process.stdin,
    output : process.stdout

});

function saludar  (nombre){
    console.log ( `hola  ${nombre}, bienvenido a Javascript` );
}

let resta =(n1,n2)=>{
    let res =n1-n2;
    return res;
}

rl.question ("ingrese su nombre para saludarlo:",(nom)=>{
    rl.question  ("ingrese el primer numero :",(num1)=>{
     rl.question ("ingrese el numero dos :",(num2)=>{

        saludar(nom);
        console.log (` la resta de ambos numeros es`, resta(num1,num2));
        rl.close();
     })  
    })
})

