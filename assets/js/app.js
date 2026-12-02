document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const receita = urlParams.get('receita');

    const receitas = {
        feijoada: {
            nome: "Feijoada",
            descricao: "Feijoada é um prato típico brasileiro feito com feijão preto e uma variedade de carnes, tradicionalmente servido às quartas e sábados.",
            imagem: "assets/img/feijoada1.jpeg",
            infos: {
                tempo: "2h30",
                rendimento: "8 porções",
                dificuldade: "Alta",
                origem: "Brasil (influência portuguesa e africana)",
                categoria: "Prato principal"
            },
            galeria: [
                "assets/img/feijoada2.jpeg",
                "assets/img/feijoada3.jpeg"
            ]
        },
    
        "arroz-carreteiro": {
            nome: "Arroz Carreteiro",
            descricao: "Arroz carreteiro é um prato típico do sul do Brasil feito com carne seca desfiada e arroz, muito consumido em acampamentos e churrascos.",
            imagem: "assets/img/arroz1.jpeg",
            infos: {
                tempo: "45 min",
                rendimento: "6 porções",
                dificuldade: "Fácil",
                origem: "Região Sul do Brasil",
                categoria: "Prato principal"
            },
            galeria: [
                "assets/img/arroz2.jpeg",
                "assets/img/arroz3.jpeg"
            ]
        },
    
        coxinha: {
            nome: "Coxinha",
            descricao: "Coxinha é um salgado popular brasileiro recheado com frango desfiado e empanado, com casquinha crocante e recheio cremoso.",
            imagem: "assets/img/coxinha1.jpeg",
            infos: {
                tempo: "1h15",
                rendimento: "20 unidades",
                dificuldade: "Média",
                origem: "Brasil",
                categoria: "Salgado"
            },
            galeria: [
                "assets/img/coxinha2.jpeg",
                "assets/img/coxinha3.jpeg"
            ]
        },
    
        moqueca: {
            nome: "Moqueca de Peixe",
            descricao: "Moqueca é um prato típico do Espírito Santo e da Bahia, feito com peixe, tomates, pimentões, cebola e leite de coco ou azeite de dendê.",
            imagem: "assets/img/moqueca1.jpeg",
            infos: {
                tempo: "1h",
                rendimento: "5 porções",
                dificuldade: "Média",
                origem: "Bahia e Espírito Santo",
                categoria: "Prato principal"
            },
            galeria: [
                    "assets/img/moqueca2.jpeg",
                    "assets/img/moqueca3.jpeg"
            ]
        },
    
        acaraje: {
            nome: "Acarajé",
            descricao: "Acarajé é um bolinho frito feito com massa de feijão-fradinho, recheado com vatapá, caruru e camarão seco, típico da Bahia.",
            imagem: "assets/img/acaraje1.jpeg",
            infos: {
                tempo: "2h",
                rendimento: "12 unidades",
                dificuldade: "Alta",
                origem: "Bahia (influência africana)",
                categoria: "Comida de rua"
            },
            galeria: [
                "assets/img/acaraje2.jpeg",
                "assets/img/acaraje3.jpeg"
            ]
        },
    
        "pato-no-tucupi": {
            nome: "Pato no Tucupi",
            descricao: "Pato no tucupi é um prato típico da culinária paraense, feito com pato assado e cozido no tucupi com folhas de jambu.",
            imagem: "assets/img/pato1.jpeg",
            infos: {
                tempo: "3h",
                rendimento: "6 porções",
                dificuldade: "Alta",
                origem: "Pará (Amazônia)",
                categoria: "Prato principal"
            },
            galeria: [
                "assets/img/pato2.jpeg",
                "assets/img/pato3.jpeg"
            ]
        },
    
        tacaca: {
            nome: "Tacacá",
            descricao: "Tacacá é uma sopa típica da Amazônia feita com tucupi, goma de tapioca, camarão seco e jambu, servida quente.",
            imagem: "assets/img/tacaca1.jpeg",
            infos: {
                tempo: "1h",
                rendimento: "4 porções",
                dificuldade: "Média",
                origem: "Pará (Amazônia)",
                categoria: "Sopa"
            },
            galeria: [
                "assets/img/tacaca2.jpeg",
                "assets/img/tacaca3.jpeg"
            ]
        },
    
        "pao-de-queijo": {
            nome: "Pão de Queijo",
            descricao: "Pão de queijo é um quitute mineiro feito com polvilho e queijo, assado até ficar crocante por fora e macio por dentro.",
            imagem: "assets/img/pao1.jpeg",
            infos: {
                tempo: "40 min",
                rendimento: "25 unidades",
                dificuldade: "Fácil",
                origem: "Minas Gerais",
                categoria: "Lanche"
            },
            galeria: [
                            "assets/img/pao2.jpeg",
                            "assets/img/pao3.jpeg"
            ]
        }
    };
    
    

    if (receitas[receita]) {
        const dados = receitas[receita];

        document.getElementById('titulo').textContent = dados.nome;
        document.getElementById('descricao').textContent = dados.descricao;

        const imagem = document.getElementById('imagem');
        imagem.src = dados.imagem;
        imagem.alt = dados.nome;

        // Preencher lista de informações
        const listaInfos = document.createElement('ul');
        listaInfos.className = 'list-group';

        const { tempo, rendimento, dificuldade, origem, categoria } = dados.infos;

        const infos = [
            `⏱ Tempo de preparo: ${tempo}`,
            `🍽 Rendimento: ${rendimento}`,
            `💪 Dificuldade: ${dificuldade}`,
            `🌎 Origem: ${origem}`,
            `📂 Categoria: ${categoria}`
        ];

        infos.forEach(info => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = info;
            listaInfos.appendChild(li);
        });

        const colInfos = imagem.parentElement.nextElementSibling;
        colInfos.appendChild(listaInfos);

        // Preencher galeria
        const galeria = document.querySelector('.fotos');
        dados.galeria.forEach(url => {
            const img = document.createElement('img');
            img.src = url;
            img.alt = `Foto ${dados.nome}`;
            img.className = 'rounded';
            galeria.appendChild(img);
        });

    } else {
        document.getElementById('titulo').textContent = "Receita não encontrada!";
        document.getElementById('descricao').textContent = "Desculpe, não conseguimos encontrar essa receita.";
    }
});
