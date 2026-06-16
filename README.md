# Proyecto Alky-Wallet 

Billetera digital desenvuelta con HTML, CSS y JavaScript vanilla. Aplicación web estática que permite realizar depósitos, transferencias y consultar movimientos.

## Características principales

- Inicio de sesión con validación
- Realización de depósitos (monto mínimo: $500)
- Transferencias a contactos registrados
- Historial de movimientos y transacciones
- Carrusel de imágenes en página principal
- Diseño responsivo para dispositivos móviles

## Tecnologías utilizadas

- HTML5
- CSS3 con variables CSS personalizadas
- JavaScript vanilla (sin frameworks)
- Bootstrap 5.3.8 (CDN)
- Google Fonts (Poppins, Inter)

## Estructura del proyecto

```
Entregal7-abp-m2/
├── index.html              # Página principal
├── login.html              # Inicio de sesión
├── deposit.html            # Realizar depósitos
├── sendmoney.html          # Transferencias
├── transactions.html       # Movimientos
├── Visual.txt              # Guía de colores
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos principales
│   ├── js/
│   │   ├── login.js        # Lógica de login
│   │   ├── deposit.js      # Lógica de depósitos
│   │   ├── sendmoney.js    # Lógica de transferencias
│   │   └── transactions.js # Lógica de movimientos
│   └── img/
│       ├── comodidad.png
│       ├── seguridad.png
│       └── control financiero.png
```

## Instalación y ejecución

1. Clonar o descargar el repositorio
2. Abrir el archivo `index.html` en un navegador web
3. No requiere servidor local ni instalación de dependencias

## Instrucciones de uso

### Iniciar sesión
- Email: `usuario@gmail.com`
- Contraseña: `123456`
- Al iniciar sesión correctamente se redirige a la página principal

### Realizar depósitos
1. Hacer clic en "Depósitos" en la barra de navegación
2. Ingresar el monto a depositar (mínimo $500)
3. Hacer clic en "Realizar depósito"
4. Confirmar la operación en el diálogo de confirmación

### Realizar transferencias
1. Hacer clic en "Transferencias" en la barra de navegación
2. Seleccionar un contacto de la lista o agregar uno nuevo
3. Ingresar el monto a transferir (mínimo $500)
4. Hacer clic en "Enviar dinero"
5. Confirmar la operación en el diálogo de confirmación

### Consultar movimientos
1. Hacer clic en "Movimientos" en la barra de navegación
2. Se mostrará el historial de transacciones (depósitos y transferencias)
3. Los ingresos aparecen en verde y los egresos en rojo

## Funcionalidades técnicas

- **Persistencia de datos:** Utiliza SessionStorage para mantener el balance y transacciones durante la sesión del navegador
- **Validación de formularios:** Campos requeridos y validación de montos mínimos
- **Gestión de contactos:** Agregar, buscar y filtrar contactos para transferencias
- **Formato de moneda:** Formato chileno (CLP) con separadores de miles

## Paleta de colores

| Color | HEX | Uso |
|-------|-----|-----|
| Verde primario | #3DD68C | Botones CTA, gráfico |
| Verde claro | #A8F0C6 | Fill gráfico, barra spending |
| Verde card | #2DBF7A | Tarjeta personal |
| Fondo oscuro | #1A2035 | Sidebar, footer |
| Fondo general | #F4F6F4 | Contenido principal |
| Blanco | #FFFFFF | Cards, paneles |
| Error | #EF4444 | Gastos negativos |
| Advertencia | #F59E0B | Badge pending |
| Éxito | #3DD68C | Badge completed |

## Autor

Fabián Ortiz Peña - 2026

Todos los derechos reservados.
