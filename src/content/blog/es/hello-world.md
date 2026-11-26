---
title: Hola, mundo
description: Por qué este sitio web no lleva rastreadores, ni cookies, ni apenas JavaScript, y qué significa para tu privacidad y velocidad.
published: 2026-11-26
author: Equipo de Example
image:
  src: ../../../assets/blog/hello-world.png
  alt: El logotipo de Example sobre un degradado morado con las palabras «Hello, world».
---

Este es el primer artículo del nuevo sitio web. Es una página estática: el servidor envía el HTML ya terminado, así que carga rápido en cualquier dispositivo y funciona sin JavaScript.

## Lo que hemos dejado fuera

- **Cookies y rastreadores.** No los necesitamos para contarte cómo es el producto, así que tampoco hay aviso de cookies.
- **Peticiones a terceros.** Las fuentes, imágenes y estilos se sirven desde nuestros propios servidores.
- **Frameworks en el cliente.** Las páginas se generan una vez en nuestro servidor de compilación, no en tu navegador cada vez.

## Cómo se sirve

| Capa | Qué hace |
|---|---|
| Cloudflare | TLS, caché y protección en el edge |
| Túnel | Conecta el edge con nuestro servidor sin abrir ningún puerto |
| Caddy | Sirve los archivos ya generados con cabeceras de seguridad estrictas |

Cada página está también disponible en Markdown para asistentes y lectores que prefieren texto plano, y todo el sitio se resume en [`/llms.txt`](/llms.txt).
