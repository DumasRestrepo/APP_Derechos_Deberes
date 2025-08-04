# 🏥 Clínica Medical Duarte – Portal del Paciente

Este proyecto es un portal web interactivo diseñado para pacientes de la Clínica Medical Duarte. Permite a los usuarios **registrarse**, **iniciar sesión**, visualizar sus **derechos y deberes como pacientes**, y **descargar su información personal en formato JSON**. Está desarrollado con tecnologías web puras (HTML, CSS, JavaScript) sin frameworks externos.

## 🚀 Demo

Puedes ver una demo funcional localmente abriendo el archivo `index.html` en tu navegador.

---

## 🧩 Tecnologías Utilizadas

- `HTML5` – Marcado semántico para estructurar el portal.
- `CSS3` – Estilos avanzados con gradientes, animaciones, diseño responsivo y componentes visuales.
- `JavaScript (ES6+)` – Manejo de la lógica de interfaz, rutas, eventos, renderizado dinámico y simulación de base de datos.
- `JSON` – Simulación de descarga de datos del usuario.

---

## 📁 Estructura del Proyecto

APP_CREATIVO_PACIENTES/
├── index.html # Página principal del portal
├── style.css # Estilos visuales del sistema
├── app.js # Lógica y comportamiento del portal
├── icono.jpeg # Ícono del sitio
└── README.md # Documentación del proyecto

---

## 🚀 Funcionalidades

- ✅ **Registro de pacientes** con datos personalizados.
- ✅ **Inicio de sesión** con validación de credenciales.
- ✅ **Dashboard visual** con acceso rápido a secciones.
- ✅ **Visualización de Derechos y Deberes** del paciente.
- ✅ **Descarga de datos personales en formato JSON.**
- ✅ **Mensajes dinámicos de éxito o error.**
- ✅ **Diseño responsivo** y moderno.
- ❌ **Sin backend ni persistencia real**: los datos se almacenan en memoria mientras no se recargue la página.

---

## 🧪 Cómo Usarlo

1. Clona o descarga el repositorio.
2. Abre `index.html` en tu navegador.
3. Registra un nuevo usuario.
4. Inicia sesión con los mismos datos.
5. Explora el panel: derechos, deberes, descarga y cierre de sesión.

> ⚠️ **Nota:** Al recargar la página, los usuarios registrados desaparecerán (simulación sin base de datos).

---

## 📦 Tecnologías Usadas

- **HTML5** – Estructura del documento.
- **CSS3** – Estilo visual con animaciones y efectos.
- **JavaScript (ES6)** – Lógica del sistema y manipulación del DOM.
- **JSON** – Exportación simulada de datos.

---

## 📌 Mejoras Futuras

- Implementación de `localStorage` o base de datos real.
- Exportación en formato PDF con bibliotecas como `jsPDF`.
- Validación avanzada en formularios.
- Implementación de autenticación con tokens.
- Diseño modular con componentes reutilizables.

---

## 📄 Ejemplo de Exportación

```json
{
  "fullName": "Juan Pérez",
  "docType": "CC",
  "docNumber": "123456789",
  "email": "juan@example.com",
  "roomNumber": "301",
  "service": "Medicina general",
  "password": "********",
  "registrationDate": "2025-08-04T19:00:00.000Z",
  "downloadDate": "2025-08-04T19:15:00.000Z",
  "note": "Datos descargados desde el portal Medical Duarte"
}

---

## MIT License

Copyright (c) 2025 Dumas Restrepo

Por la presente se concede permiso, sin cargo alguno, a cualquier persona que obtenga una copia
de este software y los archivos de documentación asociados (el «Software»), para utilizar
el Software sin restricciones, incluyendo, sin limitación, los derechos
de usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y/o vender
copias del Software, y para permitir a las personas a las que se les haya suministrado el Software
que hagan lo mismo, con sujeción a las siguientes condiciones:

El aviso de derechos de autor anterior y este aviso de permiso se incluirán en todas las
copias o partes sustanciales del Software.

EL SOFTWARE SE PROPORCIONA «TAL CUAL», SIN GARANTÍA DE NINGÚN TIPO, EXPRESA O
IMPLÍCITA, INCLUIDAS, ENTRE OTRAS, LAS GARANTÍAS DE COMERCIABILIDAD,
IDONEIDAD PARA UN FIN DETERMINADO Y NO INFRACCIÓN. EN NINGÚN CASO LOS
AUTORES O LOS TITULARES DE LOS DERECHOS DE AUTOR SERÁN RESPONSABLES DE NINGUNA RECLAMACIÓN, DAÑOS U OTRAS
RESPONSABILIDADES, YA SEA EN UNA ACCIÓN CONTRACTUAL, EXTRACONTRACTUAL O DE OTRO TIPO, QUE SURJA DE,
O EN RELACIÓN CON EL SOFTWARE O EL USO U OTRAS TRANSACCIONES EN EL
SOFTWARE.

---

## Autor

**Dumas Restrepo**  
Trainee en Desarrollo de Software  
GitHub: [@DumasRestrepo](https://github.com/DumasRestrepo)
