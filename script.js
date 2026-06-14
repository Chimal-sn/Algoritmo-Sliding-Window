function palabramasLarga(texto){
    const palabras = texto.split(' ');

    let longestWord = '';

    for(let i = 0; i < palabras.length; i++){
        
        
        if(palabras[i].length > longestWord.length){
            longestWord = palabras[i];
        }
    }

    return longestWord;
}


const texto = "JavaScript es un lenguaje de programación increíble para aprender.";

console.log(palabramasLarga(texto));