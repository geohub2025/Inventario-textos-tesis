fetch('textos.json')
  .then(response => response.json())
  .then(data => {
    const lista = document.getElementById('lista');
    const detalle = document.getElementById('detalle');

    data.textos.forEach(texto => {
      const li = document.createElement('li');
      li.textContent = texto.titulo;
      li.addEventListener('click', () => mostrarDetalle(texto));
      lista.appendChild(li);
    });

    function mostrarDetalle(texto) {
      detalle.innerHTML = `
        <h2>${texto.titulo}</h2>
        <p><strong>Autor:</strong> ${texto.autor}</p>
        <p><strong>Año:</strong> ${texto.anio}</p>
        <p><strong>Normas APA:</strong> ${texto.normas_apa}</p>
        <p><strong>Categorías principales:</strong> ${texto.categorias.map(c => `<span class="categoria">${c}</span>`).join('')}</p>
        <p><strong>Resumen:</strong> ${texto.resumen}</p>
        <p><strong>Cita:</strong> ${texto.cita}</p>
      `;
      detalle.style.display = 'block';
      detalle.scrollIntoView({ behavior: 'smooth' });
    }
  })
  .catch(error => console.error('Error al cargar los textos:', error));
