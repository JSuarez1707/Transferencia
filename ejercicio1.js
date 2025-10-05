const transporte = 120000
const alojamiento = 200000
const alimentacion = 150000

let costos, aportes, sobrante
//al tener los valores fijos solo se la hace la suma de los costos
costos = (transporte+alojamiento+alimentacion)
//para ingresar los aportes cómo todos pusieron lo mismo se multiplica *4
aportes = (130000*4)
//para calcular el sobrante sólo tenemos que restar el valor de los costos con los aportes
sobrante = (costos-aportes)

alert(sobrante)
