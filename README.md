# Motor financiero

Aplicación web de práctica con tres calculadoras financieras. Proyecto de Desarrollo Web en Entorno Cliente del ciclo de Desarrollo de Aplicaciones Web (DAW).

[Ver la demo en GitHub Pages](https://missblackwidow.github.io/Motor-financiero/)

## Qué calcula

| Calculadora | Datos de entrada | Resultado |
| --- | --- | --- |
| Interés simple | Capital, tipo anual y duración en años | Capital final |
| Interés compuesto | Capital, tipo anual, duración en años y capitalizaciones anuales opcionales | Capital final |
| Préstamo personal | Capital, tipo anual y duración en meses | Cuota mensual estimada |

La aplicación valida las entradas, admite la coma decimal en los importes y tipos de interés y muestra un historial de cálculos de la sesión de uso. El historial se reinicia al recargar la página.

## Cómo probarlo

Abre la demo o descarga el repositorio y abre `index.html`. En **Interés simple**, prueba con **1.000 €**, **3 %** y **2 años**. Escribe el capital como `1000`. El resultado esperado es **1.060 €** y el cálculo debe aparecer en el historial.

## Tecnologías y archivos

- `index.html` contiene los formularios y el espacio para los resultados.
- `estilos.css` define la disposición y el estilo de las calculadoras.
- `app.js` recoge y valida los datos, calcula los resultados y actualiza el historial.

Desarrollé el proyecto para practicar eventos de formulario, conversión de datos y actualización del DOM con JavaScript. Los cálculos tienen un fin didáctico.
