require('dotenv').config();
const express = require('express');
const fileUpload = require('express-fileupload');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración del middleware para manejar la subida de archivos
// Esto nos permite acceder a los archivos mediante req.files
app.use(fileUpload({
    createParentPath: true, // Crea automáticamente la carpeta de destino si no existe
    limits: { fileSize: 5 * 1024 * 1024 }, // Límite opcional de 5MB por seguridad
    abortOnLimit: true
}));

// Servir archivos estáticos (opcional, por si queremos ver los avatares después)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/**
 * POST /upload/avatar/:userId
 * Endpoint para subir el avatar de un usuario específico.
 */
app.post('/upload/avatar/:userId', (req, res) => {
    const { userId } = req.params;

    // 1. Verificar si se envió un archivo con el nombre 'avatar'
    if (!req.files || !req.files.avatar) {
        return res.status(400).json({
            error: 'No se ha seleccionado ningún archivo para el avatar.'
        });
    }

    const avatar = req.files.avatar;

    // 2. Validar la extensión del archivo
    // Obtenemos la extensión y la pasamos a minúsculas para comparar
    const extension = avatar.name.split('.').pop().toLowerCase();
    const extensionesPermitidas = ['png', 'jpg', 'jpeg', 'gif'];

    if (!extensionesPermitidas.includes(extension)) {
        return res.status(400).json({
            error: `Extensión no válida. Las permitidas son: ${extensionesPermitidas.join(', ')}`
        });
    }

    // 3. Definir la ruta de destino y el nombre estandarizado
    // Usamos el userId para que el archivo sea único por usuario
    const nombreArchivo = `${userId}.${extension}`;
    const rutaDestino = path.join(__dirname, 'uploads', 'avatars', nombreArchivo);

    // 4. Mover el archivo a la carpeta de destino
    avatar.mv(rutaDestino, (err) => {
        if (err) {
            console.error('Error al mover el archivo:', err);
            return res.status(500).json({
                error: 'Hubo un problema interno al guardar el avatar.'
            });
        }

        // Respuesta exitosa según el requerimiento
        res.json({
            mensaje: 'Avatar subido exitosamente!'
        });
    });
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
