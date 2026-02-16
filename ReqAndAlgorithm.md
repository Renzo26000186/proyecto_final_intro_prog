**REQUERIMIENTOS EN PALABRAS PROPIAS** 



El problema consiste en desarrollar un programa que calcule el precio final de una cotización de seguro, tomando como base un precio fijo (Q.2,000 ej.) y aplicando recargos adicionales según ciertas condiciones del asegurado. El sistema debe evaluar características personales del solicitante para determinar cuánto debe incrementarse el precio base del seguro. El valor del seguro cambia dependiendo de tres factores principales: 



**1. Edad del asegurado**



Solo se aseguran personas mayores de edad (18 años o más).



Dependiendo del rango de edad, se aplica un recargo sobre el precio base:



De 18 a 24 años → 10%

De 25 a 49 años → 20%

50 años o más → 30%



Si la persona es menor de 18 años, no puede adquirir el seguro.



**2. Estado civil y edad del cónyuge**



Si el asegurado está casado, también se considera la edad del cónyuge.



Al cónyuge se le aplica el mismo esquema de recargos por edad:



18–24 años → 10%

25–49 años → 20%

50 años o más → 30%



Este recargo es independiente del asegurado y se suma al total.



Si no está casado, este recargo no se aplica.



**3. Cantidad de hijos**



Si el asegurado tiene hijos, se aplica un recargo del:



20% del precio base por cada hijo



Este recargo es acumulativo.

Ejemplo:



1 hijo → 20%

2 hijos → 40%

3 hijos → 60%



No importa la edad de los hijos.





**ALGORITMO** 



* Definir el precio base del seguro.
* Solicitar el nombre del asegurado.
* Solicitar la edad del asegurado.
* Convertir la edad a número.
* ¿El asegurado es mayor o igual a 18 años?

&nbsp;	No - Mostrar mensaje indicando que no puede adquirir el seguro y terminar el programa.

&nbsp;	Sí - Continuar al siguiente paso.

* Evaluar la edad del asegurado.
* Determinar en qué rango se encuentra:

&nbsp;	18–24 - Aplicar 10%

&nbsp;	25–49 - Aplicar 20%

&nbsp;	50 o más - Aplicar 30%

* Sumar el recargo al total.
* Preguntar si está casado.
* ¿Está casado?

&nbsp;	No → Continuar al paso 13.

&nbsp;	Sí → Continuar al paso 10.

* Solicitar la edad del cónyuge.
* Convertir la edad del cónyuge a número.
* Determinar rango de edad del cónyuge:

&nbsp;	18–24 - Aplicar 10%

&nbsp;	25–49 - Aplicar 20%

&nbsp;	50 o más - Aplicar 30%

* Sumar el recargo al total.
* Preguntar si tiene hijos.
* ¿Tiene hijos?

&nbsp;	No - Continuar al paso 17.

&nbsp;	Sí - Continuar al paso 15.

* Solicitar cantidad de hijos.
* Multiplicar la cantidad de hijos por 20% del precio base y sumar al recargo total.
* Sumar el recargo total al precio base.
* Mostrar:

&nbsp;	Nombre del asegurado

&nbsp;	Total de recargos

&nbsp;	Precio final del seguro

* Fin del programa.
