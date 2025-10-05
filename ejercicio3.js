const hora = 1
const piezas = 250
const horaTrabajada = 8

let totaldepiezas, cajasllenas, piezasSobrantes
//se multiplica la hora definida con la constante por las piezas definidas por la constante y el resultado lo multiplicamos por las horas trabajadas definidas por la constante
totaldepiezas = (hora*piezas)*horaTrabajada
//cojemos el resultado de las cajas llenas y lo dividimos por el numero de cajas que nos piden
cajasllenas = (totaldepiezas/12)
//para poder saber el numero de cajas sobrantes, restamos el total de piezas menos el total de cajas llenas 
piezasSobrantes = (totaldepiezas-cajasllenas)


alert(totaldepiezas + " piezas ")
alert(cajasllenas + " cajas llenas ")
alert(piezasSobrantes + " piezas sobrantes ")