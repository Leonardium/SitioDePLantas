/* Herbolaria de Yucatán — JS simple, sin dependencias */
(function () {
  "use strict";

  // ---- Menú móvil ----
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      btn.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  }

  // ---- Año en el pie ----
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  // ---- Almacenamiento seguro ----
  function leer(clave, defecto) {
    try { var v = localStorage.getItem(clave); return v ? JSON.parse(v) : defecto; }
    catch (e) { return defecto; }
  }
  function guardar(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) {}
  }
  function escapar(t) {
    var d = document.createElement("div");
    d.textContent = t;
    return d.innerHTML;
  }

  // ---- Blog: filtros y búsqueda ----
  var entradas = document.querySelectorAll(".entrada");
  if (entradas.length) {
    var filtros = document.querySelectorAll(".filtro");
    var buscador = document.getElementById("buscador");
    var vacio = document.querySelector(".sin-resultados");
    var categoria = "todas";

    function aplicar() {
      var q = buscador ? buscador.value.trim().toLowerCase() : "";
      var visibles = 0;
      entradas.forEach(function (e) {
        var okCat = categoria === "todas" || e.dataset.categoria === categoria;
        var okTxt = !q || e.textContent.toLowerCase().indexOf(q) !== -1;
        e.style.display = okCat && okTxt ? "" : "none";
        if (okCat && okTxt) visibles++;
      });
      if (vacio) vacio.style.display = visibles ? "none" : "block";
    }
    filtros.forEach(function (f) {
      f.addEventListener("click", function () {
        filtros.forEach(function (x) { x.classList.remove("activo"); });
        f.classList.add("activo");
        categoria = f.dataset.filtro;
        aplicar();
      });
    });
    if (buscador) buscador.addEventListener("input", aplicar);

    // ---- Likes y comentarios (se guardan en este navegador) ----
    entradas.forEach(function (e) {
      var id = e.dataset.id;
      var like = e.querySelector(".like");
      var cont = e.querySelector(".num-likes");
      var lista = e.querySelector(".lista-comentarios");
      var form = e.querySelector(".form-comentario");
      var total = e.querySelector(".num-comentarios");

      var likes = leer("likes-" + id, { n: parseInt(cont.textContent, 10) || 0, yo: false });
      function pintarLike() {
        cont.textContent = likes.n;
        like.classList.toggle("activo", likes.yo);
        like.setAttribute("aria-pressed", likes.yo ? "true" : "false");
      }
      pintarLike();
      like.addEventListener("click", function () {
        likes.yo = !likes.yo;
        likes.n += likes.yo ? 1 : -1;
        guardar("likes-" + id, likes);
        pintarLike();
      });

      var comentarios = leer("coment-" + id, []);
      function pintarComentarios() {
        lista.innerHTML = comentarios.map(function (c) {
          return '<div class="comentario"><strong>' + escapar(c.nombre) + "</strong><small>" +
            escapar(c.fecha) + "</small><p>" + escapar(c.texto) + "</p></div>";
        }).join("");
        total.textContent = comentarios.length;
      }
      pintarComentarios();
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var nombre = form.nombre.value.trim();
        var texto = form.texto.value.trim();
        if (!nombre || !texto) return;
        comentarios.push({
          nombre: nombre.slice(0, 40),
          texto: texto.slice(0, 600),
          fecha: new Date().toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" })
        });
        guardar("coment-" + id, comentarios);
        pintarComentarios();
        form.reset();
      });
    });
  }

  // ---- Formularios (Formspree) ----
  document.querySelectorAll("form[data-endpoint]").forEach(function (form) {
    var msg = form.querySelector(".mensaje-form");
    function mostrar(tipo, texto) {
      msg.className = "mensaje-form " + tipo;
      msg.textContent = texto;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (form.querySelector(".honeypot input").value) return; // anti-spam
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var url = form.dataset.endpoint;
      if (url.indexOf("TU_ID_AQUI") !== -1) {
        mostrar("ok", "Modo demostración: el formulario funciona, pero aún no está conectado a un correo. Sigue los pasos del README para activarlo.");
        form.reset();
        return;
      }
      var boton = form.querySelector("button[type=submit]");
      boton.disabled = true;
      fetch(url, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (r) {
        if (r.ok) { mostrar("ok", form.dataset.exito); form.reset(); }
        else { mostrar("error", "No se pudo enviar. Inténtalo de nuevo en unos minutos."); }
      }).catch(function () {
        mostrar("error", "Error de conexión. Revisa tu internet e inténtalo otra vez.");
      }).finally(function () { boton.disabled = false; });
    });
  });
})();
