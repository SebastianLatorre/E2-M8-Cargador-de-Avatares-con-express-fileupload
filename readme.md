# 🛠️ E2-M8 Ejercicio
# Cargador de Avatares con express-fileupload 🖼️

## Instrucciones de uso

### Instalación
Para instalar las dependencias necesarias, ejecuta el siguiente comando en tu terminal:
```bash
pnpm install
```

### Configuración de entorno
Crea un archivo `.env` en la raíz del proyecto basándote en el archivo de ejemplo:
```env
PORT=3000
```

### Ejecución
Para iniciar el servidor en modo desarrollo (usando nodemon):
```bash
pnpm dev
```
O simplemente con node:
```bash
node app.js
```

### Ejemplos de uso
Puedes probar el endpoint usando Postman o Insomnia:
1. Método: **POST**
2. URL: `http://localhost:3000/upload/avatar/123`
3. Body: **form-data**
4. Key: `avatar` (tipo File)
5. Value: Selecciona una imagen (png, jpg, jpeg, gif).


**Objetivo:** Aprender a gestionar la subida de archivos en una API de Express. Implementarás un endpoint que reciba un archivo de imagen, valide que sea de un tipo permitido, y lo guarde en el servidor con un nombre estandarizado, simulando la carga de un avatar de usuario.

---

## Instrucciones:

### Paso 1: Instalación y Configuración

1.  **Instala el Paquete:** En tu terminal, instala la librería `express-fileupload`, que es un middleware que simplifica enormemente el manejo de archivos.

    ```bash
    npm install express-fileupload
    ```

2.  **Configura el Middleware:** En tu archivo `app.js`, importa y configura el middleware. Esto hará que los archivos subidos estén disponibles en el objeto `req.files`.

    ```javascript
    const fileUpload = require('express-fileupload');
    // ...
    app.use(fileUpload()); // Habilita el middleware
    ```

3.  **Crea la Carpeta de Carga:** En la raíz de tu proyecto, crea una carpeta donde se guardarán los avatares, por ejemplo, `uploads/avatars`.

### Paso 2: Creación del Endpoint de Carga

Implementarás un único endpoint que se encargue de todo el proceso.

**Endpoint:** `POST /upload/avatar/:userId`

**Descripción:** Recibe un archivo de imagen para un usuario específico y lo guarda en el servidor.

#### Lógica a Implementar Dentro de la Ruta:

1.  **Verificar si se envió un archivo:**
    *   Lo primero es comprobar que `req.files` no sea nulo y que contenga el archivo que esperas. El nombre del archivo dependerá del `name` que le des en el formulario del cliente (ej: `<input type="file" name="avatar">`).
    *   Si no hay archivos (`!req.files || Object.keys(req.files).length === 0`), o si no viene el archivo `avatar`, debes devolver un error **400 (Bad Request)**.

2.  **Acceder al Archivo y a los Parámetros:**
    *   El archivo estará en `req.files.avatar`. Guárdalo en una variable.
    *   El ID del usuario estará en `req.params.userId`.

3.  **Validar la Extensión del Archivo:**
    *   No queremos que los usuarios suban archivos ejecutables o documentos. Debes validar la extensión.
    *   Puedes obtener el nombre del archivo con `avatar.name` y usar métodos de string para extraer la extensión (ej: `.split('.').pop()`).
    *   Compara la extensión (en minúsculas) con una lista de extensiones permitidas (ej: `['png', 'jpg', 'jpeg', 'gif']`). Si no es válida, devuelve un error **400**.

4.  **Mover y Renombrar el Archivo:**
    *   El método `.mv()` del objeto archivo te permite moverlo desde su ubicación temporal a su destino final.
    *   Construye la ruta de destino. El nombre del archivo debe ser único para cada usuario, por lo que usar el `userId` es una excelente práctica. Por ejemplo: `uploads/avatars/${userId}.${extension}`.
    *   Llama al método `avatar.mv(rutaDestino, (err) => { ... })`.
    *   Este método es asíncrono y recibe un callback. Si hay un error al mover el archivo, debes devolver un error **500 (Internal Server Error)**.
    *   Si todo sale bien, envía una respuesta exitosa, como un JSON `{ "mensaje": "Avatar subido exitosamente!" }`.

---

### Pruebas con Postman / Insomnia:

Probar endpoints que suben archivos es diferente a probar JSON.

1.  Crea una nueva solicitud **POST** a `http://localhost:3000/upload/avatar/123` (reemplaza 123 con cualquier ID de usuario).
2.  En la sección **Body**, selecciona la opción **form-data** (o `multipart/form-data`).
3.  En la tabla de claves y valores:
    *   En la primera fila, en la columna **KEY**, escribe el nombre del campo: `avatar`.
    *   En lugar de escribir un valor en **VALUE**, verás un desplegable que te permite seleccionar **File**.
    *   Selecciona un archivo de imagen de tu computadora.
4.  Envía la solicitud y verifica la respuesta. Revisa tu carpeta `uploads/avatars` para ver si el archivo se guardó correctamente con el nombre `123.jpg` (o la extensión correspondiente).

---

### Conceptos a Aplicar:

*   **express-fileupload:** Un middleware de Express que parsea cuerpos `multipart/form-data` y expone los archivos subidos en el objeto `req.files`.
*   **req.files:** El objeto donde `express-fileupload` coloca los archivos subidos. Cada clave del objeto corresponde al atributo `name` del campo `<input type="file">`.
*   **Validación de Archivos:** El proceso crucial de verificar las propiedades de un archivo subido (como su tipo, tamaño o extensión) antes de procesarlo, por razones de seguridad y funcionalidad.
*   **mv(ruta, callback):** El método proporcionado por `express-fileupload` en cada objeto de archivo para moverlo desde una ubicación temporal a una permanente en el servidor.

---

### Entrega:

El trabajo deberá ser entregado a través de un repositorio público en GitHub. No olvides añadir la carpeta `uploads` a tu `.gitignore` para no subir los archivos de prueba al repositorio. Por favor, comparte únicamente el enlace a dicho repositorio. 📤
