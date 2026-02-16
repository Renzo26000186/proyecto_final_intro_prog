// Variables utiles 
var precio_base = 2000
// Valores de los recargos por edad
var edad_18 = 0.1 // 10%
var edad_25 = 0.2 // 20%
var edad_50 = 0.3 // 30%
// Recargo por hijos
var hijos_recargo = 0.2 // 20%
// Recargo
var recargo = 0
var recargo_total = 0
// Precio final 
var precio_final = 0

// Ingreso de datos
var nombre = prompt("Ingrese su nombre, por favor")
var edad = prompt("¿Cuántos años tiene? Ingrese solamente números")
var edad_numero = parseInt(edad)

  // 1. Validar mayoría de edad
if (edad_numero < 18 || isNaN(edad_numero)) {
  alert("Lo sentimos, debe ser mayor de edad para adquirir el seguro.")
} else {

  // 2. Recargo por edad del Asegurado

  if (edad_numero >= 18 && edad_numero <= 24) {
    recargo = precio_base * edad_18
  } else if (edad_numero >= 25 && edad_numero <= 49) {
    recargo = precio_base * edad_25
  } else if (edad_numero >= 50) {
    recargo = precio_base * edad_50
  }

  recargo_total += recargo

  // Recargo por edad del conyuge

  var casado = prompt("¿Está casado actualmente? (SI/NO)")

  if ("SI" == casado.toUpperCase()) {
    var edad_conyuge = prompt("¿Qué edad tiene su esposo/a?")
    var edad_conyuge_numero = parseInt(edad_conyuge)

    if (edad_conyuge_numero >= 18 && edad_conyuge_numero <= 24) {
      recargo = precio_base * edad_18
    } else if (edad_conyuge_numero >= 25 && edad_conyuge_numero <= 49) {
      recargo = precio_base * edad_25
    } else if (edad_conyuge_numero >= 50) {
      recargo = precio_base * edad_50
    }

    recargo_total += recargo
  }

  // Recargo por hijos

  var hijos = prompt("¿Tiene hijos o hijas? (SI/NO)")

  if ("SI" == hijos.toUpperCase()) {
    var cantidad_hijos = prompt("¿Cuántos hijos o hijas tiene?")
    var numero_hijos = parseInt(cantidad_hijos)

    if (!isNaN(numero_hijos) && numero_hijos > 0) {
      recargo = precio_base * hijos_recargo * numero_hijos
      recargo_total += recargo
    }
  }

  // Precio Final

  precio_final = precio_base + recargo_total

  // Resultado
  alert("Para el asegurado " + nombre)
  alert("El recargo total será de: Q." + recargo_total)
  alert("El precio final del seguro será de: Q." + precio_final)
}
