function mostrarEstilo(estilo) {
    const marca = document.getElementById('marca');
    const esquerda = document.getElementById('descricao-esquerda');
    const direita = document.getElementById('descricao-direita');
    const conteudo = document.getElementById('conteudo');
  
    let info = {
      streetwear: {
        marca: 'Marca: Chronic',
        esquerda: 'Peças ousadas, cores fortes, estampas marcantes.',
        direita: 'Nascida nas ruas, representa atitude, rebeldia e autenticidade urbana.'
      },
      esportivo: {
        marca: 'Marca: Sufgang',
        esquerda: 'A Sufgang é mais do que uma marca de roupa — é uma expressão autêntica da cultura urbana brasileira. Nascida nas ruas e inspirada pelo streetwear global',
        direita: 'A marca une atitude, estilo e originalidade em cada peça. Com coleções que refletem a identidade jovem e ousada, a Sufgang é para quem vive a cidade intensamente e não tem medo de se destacar.'
      },
      social: {
        marca: 'Marca: Down Jacquards',
        esquerda: 'Enquanto essa busca pessoal pela identidade se desenrolava, paralelamente, o tecido Jacquard emergia como o coração das minhas criações.',
        direita: 'Cada fio meticulosamente programado para entrelaçar-se e formar padrões não apenas estéticos, mas narrativos.'
      },
      casual: {
        marca: 'Marca: EasyWear',
        esquerda: 'Roupas descomplicadas, confortáveis, para o dia a dia.',
        direita: 'Perfeito para quem busca versatilidade e leveza sem perder o estilo.'
      }
    };
  
    marca.textContent = info[estilo].marca;
    esquerda.textContent = info[estilo].esquerda;
    direita.textContent = info[estilo].direita;
    conteudo.style.display = 'flex ';
  }
  

 function Zoom(Zoom){
  const image = document.getElementById('zoom-image');
  const container = document.querySelector('.zoom-container');
  const zoomIntensity = 0.2; // Intensidade do zoom (ajuste conforme necessário)
  const scaleFactor = 2; // Fator de zoom máximo
  
  let isMouseOver = false;
  let currentScale = 1;
  
  container.addEventListener('mouseenter', () => {
      isMouseOver = true;
  });
  
  container.addEventListener('mouseleave', () => {
      isMouseOver = false;
      resetZoom();
  });
  
  container.addEventListener('mousemove', (e) => {
      if (!isMouseOver) return;
      
      // Calcula a posição do mouse em relação à imagem
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calcula a porcentagem da posição do mouse
      const xPercent = x / rect.width;
      const yPercent = y / rect.height;
      
      // Aplica o zoom
      currentScale += zoomIntensity;
      currentScale = Math.min(currentScale, scaleFactor);
      
      // Calcula o deslocamento para manter o mouse no mesmo ponto da imagem
      const translateX = -(xPercent * (rect.width * currentScale - rect.width));
      const translateY = -(yPercent * (rect.height * currentScale - rect.height));
      
      // Aplica a transformação
      image.style.transform = `scale(${currentScale}) translate(${translateX}px, ${translateY}px)`;
  });
  
  function resetZoom() {
      currentScale = 1;
      image.style.transform = 'scale(1)';
  }
  
  // Reseta o zoom quando o mouse sai do container
  container.addEventListener('mouseout', resetZoom);
}