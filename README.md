# Sorriso & Vida — Clínica Odontológica (site de exemplo)

Modelo de landing page para clínica odontológica, feito do zero com os
arquivos separados, no mesmo estilo do site da NTN Construtora.

## Estrutura

```
index.html              Página principal
assets/
  css/
    style.css           Todos os estilos (tema claro/escuro incluído)
  js/
    script.js           Tema, menu mobile, animações e agendamento via WhatsApp
  img/
    dentista.webp       Foto do hero (dentista sorrindo)
    atendimento.jpg     Foto da seção Sobre (atendimento)
    dentista-2.webp     Foto do responsável técnico
    paciente-1.jpg      Galeria e depoimento — Mariana
    paciente-2.webp     Galeria e depoimento — Camila
    paciente-3.jpg      Galeria e depoimento — Juliana
    favicon.svg         Ícone do site
```

## Dados fictícios

Nome, telefone ((86) 99999-0000), endereço, preços, depoimentos e fotos
são ilustrativos. Para usar de verdade, troque pelos dados reais da
clínica — o número de WhatsApp está em `index.html` (links `wa.me`) e em
`assets/js/script.js` (constante `WHATS_NUMBER`).

## Publicação

Site estático, sem build. Basta servir a pasta (por exemplo, GitHub Pages
a partir da branch `main`, pasta `/`).
