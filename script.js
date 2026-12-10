
      var WHATS_MAIN = "https://wa.me/5511990125797";
      var PRODUCTS = [
        { nome: "Camisetas Personalizadas", desc: "Foto, frase ou logo. Malha premium que não desbota.", preco: "R$ 39,90", tag: "Mais pedido", hot: true, img: "assets/img-374543c798.jpg", alt: "Camiseta branca personalizada com foto de família estampada" },
        { nome: "Canecas Mágicas & Comuns", desc: "Presente que todo mundo usa. A mágica revela a foto com café quente.", preco: "R$ 29,90", tag: "Presente criativo", hot: false, img: "assets/img-a9a23c767f.jpg", alt: "Caneca mágica personalizada revelando a arte ao receber líquido quente" },
        { nome: "Almofadas e Chaveiros", desc: "Decoração afetiva + lembrancinha que emociona.", preco: "R$ 34,90", tag: "Afetivo", hot: false, img: "assets/img-03f7fad334.jpg", alt: "Almofada personalizada com fotos de mãe e filha sobre a cama" },
        { nome: "Bodys Baby", desc: "Mesversário, nascimento e frases fofas. Super macio.", preco: "R$ 32,90", tag: "Baby", hot: false, img: "assets/img-71fb02b286.jpg", alt: "Body de bebê personalizado de mesversário com coroa e número dourados" },
        { nome: "Kit Chinelo + Caneca", desc: "Combo queridinho de Dia das Mães e aniversários.", preco: "R$ 69,90", tag: "Kit presente", hot: false, img: "assets/img-44b43a71b8.jpg", alt: "Kit presente com chinelos e canecas personalizados para avós, em caixa de presente" },
        { nome: "Uniformes Empresariais", desc: "Sua marca profissional a partir de 5 peças. Arte grátis.", preco: "R$ 35,90", tag: "Empresa", hot: false, img: "assets/img-e5f7b083a5.jpg", alt: "Camisas polo de uniforme empresarial personalizadas com logo da empresa" }
      ];

      function waLink(produto) {
        var msg = "Oi LD! Vi o site e quero personalizar: " + produto + " ✨\n\nMe conta valores e prazo?";
        return WHATS_MAIN + "?text=" + encodeURIComponent(msg);
      }

      // Catálogo
      var cardsEl = document.getElementById("cards");
      PRODUCTS.forEach(function (p) {
        var card = document.createElement("article");
        card.className = "card";
        card.innerHTML =
          '<div class="photo"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy" />' +
          '<span class="tag' + (p.hot ? " hot" : "") + '">' + p.tag + "</span></div>" +
          '<div class="body"><h3>' + p.nome + "</h3>" +
          '<p class="desc">' + p.desc + "</p>" +
          '<div class="foot"><div class="price"><small>a partir de</small><b>' + p.preco + "</b></div>" +
          '<a class="btn btn-zap" target="_blank" rel="noopener" href="' + waLink(p.nome) + '">Orçar no Zap</a></div></div>';
        cardsEl.appendChild(card);
      });

      // Simulador (seletor de produto do hero)
      var simGrid = document.getElementById("simGrid");
      var simChosen = document.getElementById("simChosen");
      var simCta = document.getElementById("simCta");
      var selected = PRODUCTS[0].nome;

      function renderSim() {
        simGrid.innerHTML = "";
        PRODUCTS.forEach(function (p) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "sim-opt";
          b.setAttribute("aria-pressed", p.nome === selected ? "true" : "false");
          b.innerHTML = "<b>" + p.nome + "</b><span>a partir de " + p.preco + "</span>";
          b.addEventListener("click", function () {
            selected = p.nome;
            renderSim();
          });
          simGrid.appendChild(b);
        });
        simChosen.textContent = selected;
        simCta.href = waLink(selected);
      }
      renderSim();
    