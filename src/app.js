// ============================================================
// Laboratorio - Proyecto logger-cli
// Archivo: src/app.js
// Descripción: Sistema de logging con colores usando chalk
//              Módulos: console, fs, process
// ============================================================

const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Crear directorio de logs si no existe
const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Archivo de log actual
const fechaArchivo = new Date().toISOString().split('T')[0];
const archivoLog = path.join(logsDir, `log-${fechaArchivo}.txt`);

// Función para escribir en archivo de log
function escribirLog(mensaje, nivel) {
    const timestamp = new Date().toISOString();
    const lineaLog = `[${timestamp}] [${nivel}] ${mensaje}\n`;
    fs.appendFileSync(archivoLog, lineaLog, 'utf8');
}

// Función para obtener timestamp formateado
function obtenerTimestamp() {
    return new Date().toLocaleString('es-CO', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// ========================================
// Clase Logger principal
// ========================================
class Logger {
    constructor(nombreApp) {
        this.nombreApp = nombreApp;
    }

    // Log de información general (azul)
    info(mensaje) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.blue.bold(`[INFO]`);
        const tiempo = chalk.gray(timestamp);
        const app = chalk.cyan(`[${this.nombreApp}]`);
        console.log(`${prefijo} ${tiempo} ${app} ${mensaje}`);
        escribirLog(mensaje, 'INFO');
    }

    // Log de éxito (verde)
    success(mensaje) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.green.bold(`[OK]`);
        const tiempo = chalk.gray(timestamp);
        const app = chalk.cyan(`[${this.nombreApp}]`);
        console.log(`${prefijo} ${tiempo} ${app} ${mensaje}`);
        escribirLog(mensaje, 'SUCCESS');
    }

    // Log de advertencia (amarillo)
    warn(mensaje) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.yellow.bold(`[WARN]`);
        const tiempo = chalk.gray(timestamp);
        const app = chalk.cyan(`[${this.nombreApp}]`);
        console.log(`${prefijo} ${tiempo} ${app} ${chalk.yellow(mensaje)}`);
        escribirLog(mensaje, 'WARN');
    }

    // Log de error (rojo)
    error(mensaje) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.red.bold(`[ERROR]`);
        const tiempo = chalk.gray(timestamp);
        const app = chalk.cyan(`[${this.nombreApp}]`);
        console.log(`${prefijo} ${tiempo} ${app} ${chalk.red.bold(mensaje)}`);
        escribirLog(mensaje, 'ERROR');
    }

    // Log de depuración (magenta)
    debug(mensaje) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.magenta(`[DEBUG]`);
        const tiempo = chalk.gray(timestamp);
        const app = chalk.cyan(`[${this.nombreApp}]`);
        console.log(`${prefijo} ${tiempo} ${app} ${chalk.magenta(mensaje)}`);
        escribirLog(mensaje, 'DEBUG');
    }

    // Log de acceso (cyan)
    acceso(usuario, accion) {
        const timestamp = obtenerTimestamp();
        const prefijo = chalk.cyan.bold(`[ACCESO]`);
        const tiempo = chalk.gray(timestamp);
        const usr = chalk.white.bold(usuario);
        const acc = chalk.white(accion);
        console.log(`${prefijo} ${tiempo} ${usr} - ${acc}`);
        escribirLog(`Usuario: ${usuario} - Acción: ${accion}`, 'ACCESO');
    }

    // Registrar tabla de usuarios
    tablaUsuarios(usuarios) {
        console.log(chalk.cyan.bold('\n========================================'));
        console.log(chalk.cyan.bold('  TABLA DE USUARIOS'));
        console.log(chalk.cyan.bold('========================================\n'));

        console.log(chalk.white.bold('  ID  |  Nombre            |  Rol      |  Estado'));
        console.log(chalk.gray('  ----|--------------------|-----------|----------'));

        usuarios.forEach(usuario => {
            const id = String(usuario.id).padEnd(4);
            const nombre = usuario.nombre.padEnd(18);
            const rol = usuario.rol.padEnd(9);
            const estado = usuario.activo ? chalk.green('Activo') : chalk.red('Inactivo');
            console.log(`  ${id}|  ${nombre}|  ${rol}|  ${estado}`);
        });

        console.log('');
        escribirLog(`Tabla de ${usuarios.length} usuarios mostrada`, 'INFO');
    }

    // Resumen del sistema
    resumenSistema() {
        console.log(chalk.cyan.bold('\n========================================'));
        console.log(chalk.cyan.bold('  RESUMEN DEL SISTEMA'));
        console.log(chalk.cyan.bold('========================================\n'));

        const info = {
            'Plataforma': os.platform(),
            'Arquitectura': os.arch(),
            'Hostname': os.hostname(),
            'Node.js': process.version,
            'PID': process.pid,
            'Uptime': `${Math.floor(os.uptime() / 3600)}h ${Math.floor((os.uptime() % 3600) / 60)}m`,
            'Memoria Total': `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
            'Memoria Libre': `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
            'CPUs': os.cpus().length,
            'Log File': archivoLog
        };

        Object.entries(info).forEach(([clave, valor]) => {
            console.log(`  ${chalk.white.bold(clave.padEnd(15))} : ${chalk.green(valor)}`);
        });

        console.log('');
        escribirLog('Resumen del sistema mostrado', 'INFO');
    }
}

// ========================================
// Demostración del sistema de logging
// ========================================

const logger = new Logger('AppDemo');

console.log(chalk.green.bold('╔══════════════════════════════════════════════════════════╗'));
console.log(chalk.green.bold('║      SISTEMA DE LOGGING - Laboratorio logger-cli       ║'));
console.log(chalk.green.bold('║      Usando chalk para colores en consola              ║'));
console.log(chalk.green.bold('╚══════════════════════════════════════════════════════════╝\n'));

// Demostrar cada tipo de log
logger.info('Sistema de logging iniciado correctamente');
logger.success('Base de datos conectada');
logger.debug('Variable de entorno PORT = ' + (process.env.PORT || '3000'));
logger.warn('Uso de memoria superior al 75%');

// Simular registro de acceso
logger.acceso('Juan Pérez', 'Inicio de sesión exitoso');
logger.acceso('María López', 'Consulta de reportes');
logger.acceso('Carlos García', 'Actualización de perfil');

// Simular error
logger.error('Error al conectar con el servicio externo (timeout)');

// Registrar usuarios en tabla
const usuarios = [
    { id: 1, nombre: 'Juan Pérez', rol: 'Admin', activo: true },
    { id: 2, nombre: 'María López', rol: 'Usuario', activo: true },
    { id: 3, nombre: 'Carlos García', rol: 'Editor', activo: false },
    { id: 4, nombre: 'Ana Martínez', rol: 'Usuario', activo: true }
];

logger.tablaUsuarios(usuarios);

// Resumen del sistema
logger.resumenSistema();

// Información del log
console.log(chalk.gray(`Los logs se guardan en: ${logsDir}`));
console.log(chalk.gray(`Archivo actual: ${archivoLog}`));
console.log(chalk.green.bold('\n¡Laboratorio completado exitosamente!\n'));
