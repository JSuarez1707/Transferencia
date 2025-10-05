const nota1 = 4.5
const nota2 = 3.8
const nota3 = 2.9
const nota4 = 4.0

let suma, promedio, resultado
//primero sumamos las 4 constanntes
suma = (nota1+nota2+nota3+nota4)
//cojemos el resultado de la suma y lo dividimos por el numero de notas
promedio = (suma/4)
resultado = (nota1+nota2)*(nota3+nota4) /2
//primero se soluciona los parentesis  (nota1+nota2) = 8.3  (nota3+nota4)= 6.9
//despues de solucionar los parentesis procedemos a multiplicar 8.3 * 6.9
// el resultado de la multiplicacion se divide en 2
alert(" La suma de las notas es " + suma )
alert("El promedio de las notas es " + promedio )
alert("El resultado de la operacion es " + resultado )