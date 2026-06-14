# API de Gestión de Estudiantes

Proyecto desarrollado con Express.js para la gestión de registros de estudiantes mediante una API REST funcional.

## Autor

Este proyecto fue desarrollado por **[KEVIN VALENZUELA]**.

## Estructura del Proyecto

| Componente     | Descripción                                                                                                                                                        |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.js`     | Archivo principal con la configuración de Express, el array de estudiantes y los 5 endpoints (GET all, GET by id, POST, PUT y DELETE) implementados y funcionales. |
| `package.json` | Archivo de configuración del proyecto generado por npm init. Contiene la dependencia de express.                                                                   |
| `README.md`    | Documento que describe el proyecto, cómo ejecutarlo y la tabla de endpoints disponibles.                                                                           |

## Endpoints Disponibles

| Método   | Endpoint     | Descripción                                                 |
| :------- | :----------- | :---------------------------------------------------------- |
| `GET`    | `/datos`     | Obtiene la lista completa de estudiantes.                   |
| `GET`    | `/datos/:id` | Obtiene los detalles de un estudiante específico por su ID. |
| `POST`   | `/datos`     | Crea un nuevo registro de estudiante.                       |
| `PUT`    | `/datos/:id` | Actualiza la información de un estudiante existente.        |
| `DELETE` | `/datos/:id` | Elimina un estudiante de la base de datos local.            |
