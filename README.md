# 📚 API REST Biblioteca "El Saber" 

Servidor REST desarrollado con **Node.js** y **Express** para la gestión de un catálogo de libros, utilizando **File System (fs/promises)** para la persistencia de datos en un archivo JSON.

## 🛠️ Tecnologías utilizadas
- **Node.js**
- **Express**
- **Nodemon** (para desarrollo)
- **File System (fs/promises)**

## 🚀 Instalación y Ejecución

1. **Clonar/Descargar el proyecto** y entrar en la carpeta:
   ```bash
   cd biblioteca-api
   ```
2. **Instalar dependencias:**
    ```bash
    npm install
    ```
3. **Iniciar el servidor en modo desarrollo:**
    ```bash
    npm run dev
    ```
El servidor se ejecutará en: `http://localhost:3000``

## 🛤️ Endpoints y Pruebas
Puedes probar las rutas usando **Thunder Client**, **Postman** o **cURL**:

| Método | Endpoint | Acción | Cuerpo (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/libros` | Listar todo el catálogo | No requiere |
| **POST** | `/libros` | Agregar un nuevo libro | `{ "titulo": "...", "autor": "...", "anio": 1963 }` |
| **PUT** | `/libros/:id` | Actualizar un libro | `{ "titulo": "...", "autor": "...", "anio": 1967 }` |
| **DELETE** | `/libros/:id` | Eliminar un libro | No requiere |

## 🧪 Ejemplos de Prueba (Thunder Client / Postman)
Para verificar el correcto funcionamiento, se pueden utilizar los siguientes ejemplos:

1. **Listar Libros (GET)**
URL: `http://localhost:3000/libros`
- **Respuesta esperada:** 200 OK con la lista completa de libros.

2. **Crear un Libro (POST)**
URL: `http://localhost:3000/libros`

Body (JSON):
    ```json
    {
    "titulo": "Rayuela",
    "autor": "Julio Cortázar",
    "anio": 1963
    }
    ```
- **Respuesta esperada:** 201 Created.

3. **Actualizar un Libro (PUT)**
URL: `http://localhost:3000/libros/1`

Body (JSON):
    ```json
    {
    "titulo": "Cien años de soledad (Edición Especial)",
    "autor": "Gabriel García Márquez",
    "anio": 1967
    }
    ```
- **Respuesta esperada:** 200 OK.

4. **Eliminar un Libro (DELETE)**
URL: `http://localhost:3000/libros/2`

- **Respuesta esperada:** 200 OK y el libro desaparecerá de catalogo.json.

## 📁 Estructura del Proyecto
- **index.js:** Lógica principal del servidor y endpoints.
- **catalogo.json:** Base de datos local en formato JSON.
- **package.json:** Configuración y dependencias del proyecto.

---

# 👩🏻‍💻 Autora
Jenoveva Quijada
