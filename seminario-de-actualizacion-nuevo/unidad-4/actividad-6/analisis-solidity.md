# Actividad 6 - Análisis SOLID

## Single Responsibility
Algunos componentes hacen varias tareas a la vez (fetch + render + manejo modal). Conviene separarlos en servicios.

## Open/Closed
El diseño actual no permite extender columnas sin modificar el código. Propuesta: pasar configuración por atributos o propiedades.

## Liskov Substitution
No aplica en este caso.

## Interface Segregation
No aplica en este caso.

## Dependency Inversion
Actualmente los componentes dependen directamente de fetch. Podría inyectarse un servicio de datos para desacoplar.

## Refactorización sugerida
- Crear un `data-service.js` que maneje las llamadas a la API.
- Hacer un componente `wc-table-generic` configurable por columnas.
- Inyectar el servicio de datos a los componentes.
