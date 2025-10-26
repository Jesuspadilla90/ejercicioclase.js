import readline from 'readline'

const rl = readline.createInterface({
    input :process.stdin,
    output : process.stdout
    });

    function calcularArea (base,altura){

        let calculo= parseFloat(base*altura);
        return calculo;


    }

    rl.question ( 'ingrese la base del rectangulo :', base =>{
        rl.question('ingrese la altura del rectangulo: ',Altura =>{

   
    let result = calcularArea(base ,Altura);
    console.log (` El area del rectangulo es : ${result}`);
    //console.log (' el area del rectangulo es :', calcularArea (base,altura)) ;
    rl.close ();
    
    
})
    })