# e-plantShopping: Aplicación comercial Paradise Nursery

Este repositorio contiene el proyecto final desarrollado como parte del curso **"Developing Front End Apps with React"** ofrecido por IBM. 

El proyecto consiste en el desarrollo de **Paradise Nursery**, una aplicación web front-end tipo e-commerce orientada a la venta de plantas. La aplicación está construida utilizando **React y Vite**, y emplea **Redux** para la gestión eficiente del estado global, particularmente en el flujo del carrito de compras.

## 🪴 Estructura y Vistas de la Aplicación

La aplicación está dividida en tres vistas principales:

### 1. Página de Inicio (Landing Page)
La puerta de entrada a la tienda. Está diseñada para captar la atención del usuario y proporciona:
* Información general sobre la empresa y su filosofía.
* El nombre de la empresa "Paradise Nursery" de forma destacada.
* Una imagen de fondo temática y atractiva.
* Un botón de "Comenzar" (Get Started) que redirige directamente a la tienda para explorar el catálogo.

### 2. Página de Listado de Productos (Catálogo)
Aquí es donde los usuarios pueden explorar el inventario de plantas.
* **Encabezado Global:** Incluye el nombre de la empresa, el logo, un eslogan y un ícono interactivo del carrito de compras. Este ícono muestra un contador con la cantidad actual de artículos añadidos y permite navegar hacia la vista del carrito.
* **Agrupación por Categorías:** Las plantas se muestran agrupadas por características comunes, facilitando la navegación.
* **Tarjetas de Producto:** Cada planta se renderiza en una tarjeta individual que muestra:
  * Imagen representativa.
  * Nombre de la planta.
  * Precio.
  * Breve descripción.
  * Botón interactivo de "Añadir al carrito".

### 3. Página de Carrito de Compras
Un panel de control completo para que el usuario gestione su pedido antes de proceder al pago.
* **Encabezado Persistente:** Mantiene el mismo encabezado utilizado en la página de productos para asegurar una navegación consistente.
* **Tarjetas de Artículos en el Carrito:** Cada tipo de planta añadida se muestra con:
  * Imagen del producto.
  * Precio unitario.
  * Controles para aumentar o disminuir la cantidad deseada.
  * Subtotal calculado por tipo de planta.
  * Botón/opción para eliminar la planta del carrito.
* **Resumen de Compra:** Muestra el número total de plantas en el carrito y el costo total acumulado.
* **Gestión de Estado (Redux):** Si un producto se elimina del carrito, la lógica de la aplicación actualiza dinámicamente el estado para reactivar el botón "Añadir al carrito" en la página de productos (pasando de un estado "Añadido al carrito" nuevamente a su estado inicial).
* Botón de pago (Checkout) para finalizar la transacción.

## 🚀 Tecnologías Utilizadas

* **React** - Biblioteca principal para la construcción de interfaces de usuario.
* **Vite** - Herramienta de compilación rápida y entorno de desarrollo.
* **Redux** - Contenedor de estado predecible para gestionar la lógica del carrito.
* **HTML5 & CSS3** - Para la estructura y el diseño responsivo basado en la plantilla del proyecto.

## 🛠️ Instalación y Configuración Local

Para correr este proyecto en tu máquina local, sigue estos pasos:

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/tu-usuario/e-plantShopping.git](https://github.com/tu-usuario/e-plantShopping.git)

2. Navega al directorio del proyecto:
    ```bash
    cd e-plantShopping

3. Instala las dependencias necesarias:
   ```bash
   npm install

4. Inicia el servidor de desarrollo:
    ```bash
    npm run dev

Mucho éxito integrando los `reducers` y `actions` para el carrito; suele ser la parte más desafiante pero también la más interesante del manejo con Redux. ¡Quedo a la orden si necesitas revisar algo del código o de la configuración del *store* a medida que vayas avanzando!