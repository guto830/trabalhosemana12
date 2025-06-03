document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const receita = urlParams.get('receita');

    const receitas = {
        feijoada: {
            nome: "Feijoada",
            descricao: "Feijoada é um prato típico brasileiro feito com feijão preto e uma variedade de carnes, tradicionalmente servido às quartas e sábados.",
            imagem: "https://th.bing.com/th/id/OIP.33eQGK8Tkm6Ia8W5XuFv-AHaE8",
            infos: {
                tempo: "2h30",
                rendimento: "8 porções",
                dificuldade: "Alta",
                origem: "Brasil (influência portuguesa e africana)",
                categoria: "Prato principal"
            },
            galeria: [
                "https://guiacasaecozinha.com.br/wp-content/uploads/2024/08/feijoada-nordestina-1.webp",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362212885924810792/Feijoada-do-Bem.png?ex=6801931c&is=6800419c&hm=5720df7be8922e153497f0c7b36f70f9a8e0d467e347bd8ab0ffaab144a372c7&",
                
            ]
        },
    
        "arroz-carreteiro": {
            nome: "Arroz Carreteiro",
            descricao: "Arroz carreteiro é um prato típico do sul do Brasil feito com carne seca desfiada e arroz, muito consumido em acampamentos e churrascos.",
            imagem: "https://th.bing.com/th/id/OIP.ctEopPdtYDXegXzNCOCSFwHaE9",
            infos: {
                tempo: "45 min",
                rendimento: "6 porções",
                dificuldade: "Fácil",
                origem: "Região Sul do Brasil",
                categoria: "Prato principal"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362206290159603783/arroz-carreteiro.png?ex=68018cf8&is=68003b78&hm=ec2b3235c1012cc8896d061d914b1a17fcc1537c8c20c71648450ec32d1b2127&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362206635824517201/280196-original.png?ex=68018d4a&is=68003bca&hm=4955447e20a20c7c6f52d38457b03c7aed7ce8fc94d690e738f2a925b114be99&"
            ]
        },
    
        coxinha: {
            nome: "Coxinha",
            descricao: "Coxinha é um salgado popular brasileiro recheado com frango desfiado e empanado, com casquinha crocante e recheio cremoso.",
            imagem: "https://th.bing.com/th/id/OIP.oZPoN1xzKbLq0DHjGRihhgHaF7",
            infos: {
                tempo: "1h15",
                rendimento: "20 unidades",
                dificuldade: "Média",
                origem: "Brasil",
                categoria: "Salgado"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208617612316943/587587609-coxinha-de-liquidificador.png?ex=68018f23&is=68003da3&hm=20d54c19b7920de7929972bbebf9669b8e51636499b68672be86fd260c64b6a1&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208637715746937/555044719-passo-a-passo-delicioso-de-como-fazer-massa-de-coxinha-fonte-pixabay-800x800.png?ex=68018f27&is=68003da7&hm=b4602859913fc9e5d522ac6822bb991b7b3b53f70ab7e33f6ae29b0cbb94943d&"
            ]
        },
    
        moqueca: {
            nome: "Moqueca de Peixe",
            descricao: "Moqueca é um prato típico do Espírito Santo e da Bahia, feito com peixe, tomates, pimentões, cebola e leite de coco ou azeite de dendê.",
            imagem: "https://th.bing.com/th/id/OIP.zZxTBTLXFrnA-UAW9CxQ5gHaEK?w=309&h=180&c=7&r=0&o=5&pid=1.7",
            infos: {
                tempo: "1h",
                rendimento: "5 porções",
                dificuldade: "Média",
                origem: "Bahia e Espírito Santo",
                categoria: "Prato principal"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362209039680798740/Moqueca-de-Peixe_1723718472535-1200x900.png?ex=68018f87&is=68003e07&hm=1dd9ecd89ce4550c0456a487a349695ec7c37746cb2beb2f40b1db6b107fa3ab&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362209131104174342/1824184426-moqueca-de-camarao-nmpc5zxc.png?ex=68018f9d&is=68003e1d&hm=e6ebfe9088acc364f385686d2205b5fc7aea0e1ca822073cb4f50b727de24ff8&"
            ]
        },
    
        acaraje: {
            nome: "Acarajé",
            descricao: "Acarajé é um bolinho frito feito com massa de feijão-fradinho, recheado com vatapá, caruru e camarão seco, típico da Bahia.",
            imagem: "https://th.bing.com/th/id/OIP.4dd9TVEBYLjYbqsVt0N-jwHaEK",
            infos: {
                tempo: "2h",
                rendimento: "12 unidades",
                dificuldade: "Alta",
                origem: "Bahia (influência africana)",
                categoria: "Comida de rua"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362212304963244062/1200px-Bahia_acaraje.png?ex=68019292&is=68004112&hm=f4aea2c25f93d95ebee52c52aaca498cd8b8283ae41657b63c10ca35bc68d7e7&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362212387305816184/2069339936-acaraje-tradicional.png?ex=680192a5&is=68004125&hm=75da76076d5c777d2d7ddc4e1fa195e95b673761a3873b306facd1b2ed7d3574&"
            ]
        },
    
        "pato-no-tucupi": {
            nome: "Pato no Tucupi",
            descricao: "Pato no tucupi é um prato típico da culinária paraense, feito com pato assado e cozido no tucupi com folhas de jambu.",
            imagem: "https://th.bing.com/th/id/OIP.5t3NJevaNdabBfmf3AHnwQHaE8",
            infos: {
                tempo: "3h",
                rendimento: "6 porções",
                dificuldade: "Alta",
                origem: "Pará (Amazônia)",
                categoria: "Prato principal"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208058167660754/pato-no-tucupi-capa.png?ex=68018e9d&is=68003d1d&hm=af61b6da2bf0c88486481a33b3dcdb6457e94ea79735d445b0ac8a1d68982cea&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208110848249876/3HQ7FB53YNL7LJ66SVKA6KASYQ.png?ex=68018eaa&is=68003d2a&hm=abfe3446069683d38c9bd91e167d3123b8de455c1464cb36253f6bf2dbf4e70f&"
            ]
        },
    
        tacaca: {
            nome: "Tacacá",
            descricao: "Tacacá é uma sopa típica da Amazônia feita com tucupi, goma de tapioca, camarão seco e jambu, servida quente.",
            imagem: "https://th.bing.com/th/id/OIP.OKI-_9Z4eAtcEb05ppyZAAHaE8",
            infos: {
                tempo: "1h",
                rendimento: "4 porções",
                dificuldade: "Média",
                origem: "Pará (Amazônia)",
                categoria: "Sopa"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208397990035726/whatsapp-image-2022-06-25-at-10.png?ex=68018eee&is=68003d6e&hm=2ad43409ee64fd3a2123dade8c23a9e2ca491e5b186968ede7b1cf71cdc2777f&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208436267253821/comidas.png?ex=68018ef7&is=68003d77&hm=f91a2802237300ef1c6097abbece60e9937e6362b2afecbaae864e6635d04b0e&"
            ]
        },
    
        "pao-de-queijo": {
            nome: "Pão de Queijo",
            descricao: "Pão de queijo é um quitute mineiro feito com polvilho e queijo, assado até ficar crocante por fora e macio por dentro.",
            imagem: "https://i1.wp.com/ncultura.pt/wp-content/uploads/2017/11/shutterstock-579999919-e1510831911710.jpg?fit=2000%2C1335&ssl=1",
            infos: {
                tempo: "40 min",
                rendimento: "25 unidades",
                dificuldade: "Fácil",
                origem: "Minas Gerais",
                categoria: "Lanche"
            },
            galeria: [
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208533910913155/31650768-shutterstock1268210182-768x575.png?ex=68018f0f&is=68003d8f&hm=65023ad4e4afb42c676cedf9bae6fa2d88fa4739f3ec58caf295963f914dbb96&",
                "https://cdn.discordapp.com/attachments/1149381692117745686/1362208770809266427/pao-de-queijo-mineiro-19-0911-1200x900.png?ex=68018f47&is=68003dc7&hm=d707ba644cc876757a4049e2f5e6f14b9232884df6a668997ffe654fd3143638&"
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
