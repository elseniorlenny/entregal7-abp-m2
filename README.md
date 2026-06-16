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
│       └── controlfinanciero.png
```

## Instalación y ejecución

1. Clonar o descargar el repositorio
2. Abrir el archivo `index.html` en un navegador web
3. No requiere servidor local ni instalación de dependencias

## Instrucciones de uso detalladas

### Página principal (index.html)

**Barra de navegación:**
- Logo "Alky-Wallet": Enlace a la página principal
- "Depósitos": Accede a la sección de depósitos
- "Transferencias": Accede a la sección de transferencias
- "Movimientos": Accede al historial de transacciones
- "Mi cuenta": Botón verde que redirige al inicio de sesión

**Carrusel de imágenes:**
- Muestra 3 imágenes rotativas con mensajes promocionales
- Navegación automática cada 3 segundos
- Botones izquierda/derecha para navegación manual
- Mensajes: "Úsalo desde donde quieras", "Tu dinero está protegido", "Tú decides qué hacer con él"

**Footer:**
- Muestra copyright y año actual

---

### Inicio de sesión (login.html)

**Formulario de acceso:**
1. **Campo "Correo electrónico":** Ingresar `usuario@gmail.com`
2. **Campo "Contraseña":** Ingresar `123456`
3. Hacer clic en "Iniciar sesión"

**Comportamiento:**
- Si las credenciales son correctas: Muestra alerta de éxito y redirige a index.html
- Si las credenciales son incorrectas: Muestra alerta de error

**Credenciales válidas:**
- Email: `usuario@gmail.com`
- Contraseña: `123456`

---

### Sección de Depósitos (deposit.html)

**Elementos de la página:**
- **Balance de cuenta:** Muestra el saldo actual en la parte superior
- **Campo "Monto a depositar":** Ingresar el monto a depositar (mínimo $500)
- **Botón "Realizar depósito":** Ejecuta la operación

**Proceso de depósito:**
1. Ingresar el monto deseado (mínimo $500)
2. Hacer clic en "Realizar depósito"
3. Aceptar la confirmación en el diálogo emergente
4. El balance se actualiza automáticamente
5. Se muestra alerta con el monto depositado
6. El formulario se limpia para un nuevo depósito

**Notas:**
- El balance inicial es de $100.000
- Los montos se muestran en formato chileno (CLP)
- Cada depósito queda registrado en el historial de movimientos

---

### Sección de Transferencias (sendmoney.html)

**Elementos de la página:**
- **Balance de cuenta:** Muestra el saldo actual
- **Campo "Buscar en la agenda de transferencias":** Filtra contactos por nombre, alias, banco o número de cuenta
- **Botón "Agregar nuevo contacto":** Abre el formulario para agregar contactos
- **Lista de contactos:** Muestra los contactos disponibles con radio buttons para seleccionar
- **Campo "Monto a transferir":** Ingresar el monto a transferir (mínimo $500)
- **Botón "Enviar dinero":** Ejecuta la transferencia

**Contactos predefinidos:**
- Juan Perez - CBU: 123456789 - Alias: juan.perez - Banco: Banco Estado
- Camila Soto - CBU: 987654321 - Alias: camila.soto - Banco: Banco de Chile

**Proceso de transferencia:**
1. Seleccionar un contacto de la lista haciendo clic en el radio button
2. Ingresar el monto a transferir (mínimo $500)
3. Hacer clic en "Enviar dinero"
4. Aceptar la confirmación en el diálogo emergente
5. Se muestra el resumen de la transferencia
6. El balance se actualiza automáticamente

**Agregar nuevo contacto:**
1. Hacer clic en "Agregar nuevo contacto"
2. Completar los campos: Nombre, Alias, Número de cuenta, Banco
3. Hacer clic en "Guardar contacto"
4. El contacto se agrega a la lista y queda disponible para transferencias

**Buscar contactos:**
- Escribir en el campo de búsqueda para filtrar contactos
- La búsqueda funciona por nombre, alias, banco o número de cuenta
- Se actualiza en tiempo real mientras se escribe

---

### Sección de Movimientos (transactions.html)

**Elementos de la página:**
- **Balance de cuenta:** Muestra el saldo actual
- **Lista de movimientos:** Muestra el historial de transacciones

**Formato de visualización:**
- **Verde (list-group-item-success):** Depósitos e ingresos
- **Rojo (list-group-item-danger):** Transferencias y egresos
- **Orden:** Los movimientos más recientes aparecen primero

**Información mostrada:**
- Glosa de la transacción (ej: "Depósito", "Transferencia a Juan Perez")
- Monto en formato chileno (CLP)

---

## Funcionalidades técnicas

- **Persistencia de datos:** Utiliza SessionStorage para mantener el balance y transacciones durante la sesión del navegador
- **Validación de formularios:** Campos requeridos y validación de montos mínimos
- **Gestión de contactos:** Agregar, buscar y filtrar contactos para transferencias
- **Formato de moneda:** Formato chileno (CLP) con separadores de miles
- **Diseño responsivo:** Se adapta a dispositivos móviles, tablet y escritorio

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

## Enlace a la aplicación

https://elseniorlenny.github.io/entregal7-abp-m2/
