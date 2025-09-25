document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const welcomeScreen = document.getElementById('welcome-screen');
    const startChatButton = document.getElementById('start-chat-button');
    const chatContainer = document.getElementById('chat-container');

    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');

    // --- Conversation Flow Data ---
    const conversationNodes = {
        'start': {
            message: 'Bem-vindo ao Mundo das Curiosidades! Escolha uma categoria para começar a explorar.',
            choices: [
                { text: 'Curiosidades sobre o Espaço', nextNodeId: 'espaco_1' },
                { text: 'Curiosidades sobre Animais', nextNodeId: 'animais_1' },
                { text: 'Curiosidades sobre História', nextNodeId: 'historia_1' },
                { text: 'Curiosidades sobre Tecnologia', nextNodeId: 'tecnologia_1' }
            ]
        },

        // --- Curiosidades sobre o Espaço (20 fatos) ---
        'espaco_1': { message: 'Você sabia que um dia em Vênus (243 dias terrestres) é mais longo que um ano em Vênus (225 dias terrestres)?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_2' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_2': { message: 'Você sabia que a Grande Mancha Vermelha de Júpiter é uma tempestade gigante, maior que a Terra, que existe há séculos?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_3' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_3': { message: 'Você sabia que se você pudesse voar de avião até a estrela mais próxima, Próxima Centauri, a viagem levaria mais de 45 milhões de anos?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_4' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_4': { message: 'Você sabia que a Via Láctea é tão grande que levaria cerca de 100.000 anos para atravessá-la na velocidade da luz?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_5' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_5': { message: 'Você sabia que a Lua já teve o tamanho de um anão, e que sua gravidade é 1/6 da gravidade da Terra?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_6' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_6': { message: 'Você sabia que o ponto mais alto do Sistema Solar está em Marte? É o Monte Olimpo, um vulcão adormecido que tem 22 km de altura.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_7' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_7': { message: 'Você sabia que existe um planeta feito de diamante? O 55 Cancri e, também conhecido como "super-Terra", é duas vezes maior que o nosso planeta e tem uma superfície coberta de grafite e diamante.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_8' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_8': { message: 'Você sabia que a Estação Espacial Internacional é o objeto mais caro já construído na história, custando cerca de US$ 150 bilhões?', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_9' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_9': { message: 'Você sabia que Júpiter tem um oceano de hidrogênio metálico líquido? E que esse oceano pode ser o maior de todo o sistema solar.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_10' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_10': { message: 'Você sabia que o som não pode viajar no espaço? Isso ocorre porque o som precisa de um meio (como o ar ou a água) para se propagar.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_11' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_11': { message: 'A luz do sol leva cerca de 8 minutos e 20 segundos para chegar até a Terra.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_12' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_12': { message: 'O maior vulcão conhecido no nosso sistema solar não está na Terra, mas sim em Marte, o Monte Olimpo.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_13' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_13': { message: 'Acredita-se que há mais estrelas no universo do que grãos de areia em todas as praias da Terra.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_14' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_14': { message: 'A Via Láctea tem uma nuvem de álcool, chamada Sagitário B2, com etanol suficiente para encher 400 trilhões de trilhões de copos.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_15' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_15': { message: 'Um astronauta pode crescer até 5 cm no espaço, por causa da ausência de gravidade que descomprime a coluna vertebral.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_16' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_16': { message: 'As pegadas deixadas na Lua pelos astronautas da Apollo provavelmente permanecerão lá por pelo menos 100 milhões de anos, já que não há vento ou água.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_17' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_17': { message: 'A temperatura na superfície de Mercúrio pode chegar a 430°C durante o dia e cair para -180°C durante a noite.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_18' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_18': { message: 'Plutão é menor que os Estados Unidos, sendo apenas 2.376 km de diâmetro.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_19' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_19': { message: 'A Nebulosa da Hélice, também conhecida como "Olho de Deus", é um dos objetos mais fotografados do espaço.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_20' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'espaco_20': { message: 'A gravidade do sol é tão forte que a Terra e os outros planetas orbitam em torno dele.', choices: [{ text: 'Mais uma de Espaço!', nextNodeId: 'espaco_1' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        
        // --- Curiosidades sobre Animais (20 fatos) ---
        'animais_1': { message: 'Você sabia que a saliva de um hipopótamo é uma substância natural que protege sua pele de queimaduras solares e bactérias, e tem cor de rosa?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_2' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_2': { message: 'Você sabia que os polvos têm três corações? Dois bombeiam sangue para as brânquias e um bombeia para o resto do corpo.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_3' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_3': { message: 'Você sabia que os morcegos são os únicos mamíferos capazes de voar de verdade?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_4' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_4': { message: 'Você sabia que as borboletas sentem o sabor dos alimentos com os pés?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_5' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_5': { message: 'Você sabia que a língua de uma baleia azul pode pesar tanto quanto um elefante adulto?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_6' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_6': { message: 'Você sabia que um caracol pode dormir por até três anos?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_7' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_7': { message: 'Você sabia que os elefantes são os únicos animais que não conseguem pular?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_8' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_8': { message: 'Você sabia que o coração de um camarão fica em sua cabeça?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_9' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_9': { message: 'Você sabia que a impressão digital de um coala é tão única que pode ser confundida com a de um ser humano?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_10' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_10': { message: 'Você sabia que um camelo tem três pálpebras para proteger seus olhos da areia do deserto?', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_11' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_11': { message: 'Os crocodilos não conseguem colocar a língua para fora da boca.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_12' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_12': { message: 'O coiote e o texugo caçam juntos. O texugo entra na toca e o coiote cerca a saída para pegar a presa.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_13' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_13': { message: 'Cerca de 50% dos orangotangos têm seis dedos nos pés.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_14' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_14': { message: 'As vacas têm melhor digestão da grama quando são amadas e recebem um nome.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_15' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_15': { message: 'A águia-marinha-de-cabeça-branca, o símbolo nacional dos EUA, não é calva. Seu nome significa "cabeça branca".', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_16' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_16': { message: 'A maioria dos flamingos se alimentam de cabeça para baixo.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_17' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_17': { message: 'A maioria das borboletas e mariposas têm ouvidos. O som as ajuda a se proteger de predadores e achar alimento.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_18' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_18': { message: 'A tartaruga pode viver mais que um século.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_19' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_19': { message: 'A girafa tem a mesma quantidade de vértebras no pescoço que um ser humano.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_20' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'animais_20': { message: 'Os cavalos usam as orelhas para mostrar suas emoções.', choices: [{ text: 'Outra de Animais!', nextNodeId: 'animais_1' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        
        // --- Curiosidades sobre História (20 fatos) ---
        'historia_1': { message: 'Você sabia que, em 1912, o Tio Sam era um herói dos quadrinhos, e não o símbolo do governo americano?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_2' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_2': { message: 'Você sabia que as pirâmides do Egito foram construídas na época em que os mamutes lanosos ainda viviam?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_3' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_3': { message: 'Você sabia que a Babilônia, uma das maiores cidades antigas, foi a primeira a atingir uma população de mais de 200.000 habitantes, por volta de 1770 a.C.?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_4' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_4': { message: 'Você sabia que a Grande Muralha da China não é visível do espaço a olho nu, ao contrário do que se diz?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_5' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_5': { message: 'Você sabia que a Roma Antiga tinha mais banheiros públicos do que banheiros privados? Eles eram um importante ponto de encontro social!', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_6' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_6': { message: 'Você sabia que o primeiro submarino foi inventado em 1620, mas era feito de madeira e couro?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_7' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_7': { message: 'Você sabia que as coroas romanas eram usadas para identificar a posição de um cidadão na sociedade?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_8' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_8': { message: 'Você sabia que a gelatina foi considerada o "alimento de elite" durante o século XV, e que só podia ser servida à realeza?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_9' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_9': { message: 'Você sabia que a Torre Eiffel deveria ser uma construção temporária, e que seria demolida depois de 20 anos?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_10' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_10': { message: 'Você sabia que a Guerra Anglo-Zanzibar de 1896 é a guerra mais curta da história registrada, com uma duração de apenas 38 a 45 minutos?', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_11' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_11': { message: 'A primeira bomba atômica foi detonada no deserto do Novo México, nos EUA, em 1945.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_12' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_12': { message: 'O primeiro livro de receitas da história foi escrito na Idade Média.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_13' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_13': { message: 'O papel foi inventado na China, por volta do ano 105 d.C., por um eunuco da corte imperial chinesa.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_14' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_14': { message: 'A civilização dos astecas, na América, inventou a borracha.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_15' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_15': { message: 'O primeiro mapa do mundo foi feito na Grécia Antiga, por volta de 550 a.C..', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_16' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_16': { message: 'Os primeiros Jogos Olímpicos foram realizados em 776 a.C., em Olímpia, na Grécia.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_17' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_17': { message: 'A invenção do telefone foi patenteada por Alexander Graham Bell em 1876, mas houve uma disputa com Elisha Gray.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_18' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_18': { message: 'A bandeira do Brasil foi criada com o intuito de se tornar o símbolo da república.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_19' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_19': { message: 'A primeira bandeira da república era listrada, com as cores verde e amarelo, e tinha 21 estrelas, uma para cada estado.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_20' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'historia_20': { message: 'A famosa frase "Ordem e Progresso", da bandeira brasileira, é uma adaptação de uma frase do filósofo francês Augusto Comte.', choices: [{ text: 'Mais uma de História!', nextNodeId: 'historia_1' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },

        // --- Curiosidades sobre Tecnologia (20 fatos) ---
        'tecnologia_1': { message: 'Você sabia que o primeiro mouse de computador, criado por Douglas Engelbart em 1964, era feito de madeira e tinha uma única roda de metal?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_2' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_2': { message: 'Você sabia que o primeiro e-mail foi enviado em 1971 por Ray Tomlinson? O conteúdo era a sequência de caracteres "QWERTYUIOP".', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_3' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_3': { message: 'Você sabia que o YouTube, antes de se tornar um site de vídeos, era um site de namoro online?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_4' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_4': { message: 'Você sabia que o primeiro computador pesava mais de 27 toneladas e ocupava uma sala inteira?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_5' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_5': { message: 'Você sabia que o primeiro "spam" da história foi enviado em 1978 para 400 usuários da ARPANET, a precursora da internet?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_6' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_6': { message: 'Você sabia que a primeira webcam foi inventada na Universidade de Cambridge, em 1991, para que os cientistas pudessem monitorar o nível de café em uma cafeteira?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_7' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_7': { message: 'Você sabia que a tecla "Caps Lock" é uma das menos usadas no teclado, mas ela é a mais difícil de ser desativada, pois exige que você acesse as configurações do sistema?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_8' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_8': { message: 'Você sabia que a palavra "robot" vem da palavra tcheca "robota", que significa "trabalho forçado" ou "servidão"?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_9' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_9': { message: 'Você sabia que a bateria do primeiro smartphone da história durava cerca de 1 hora?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_10' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_10': { message: 'Você sabia que o primeiro programa de computador foi escrito por uma mulher, Ada Lovelace, no século XIX?', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_11' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_11': { message: 'O primeiro domínio registrado na internet foi "symbolics.com".', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_12' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_12': { message: 'O código "404 Not Found" foi inspirado em um erro da máquina de cartões IBM.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_13' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_13': { message: 'O primeiro vírus de computador foi criado em 1983.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_14' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_14': { message: 'O primeiro celular do mundo foi o "DynaTAC 8000x", da Motorola.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_15' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_15': { message: 'O primeiro notebook do mundo foi o "Osborne I", lançado em 1981.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_16' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_16': { message: 'A primeira foto digital da história foi tirada em 1957, e a resolução era de 176x176 pixels.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_17' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_17': { message: 'O "Google" não foi o primeiro nome do Google. O nome original era "Backrub".', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_18' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_18': { message: 'O primeiro tweet da história foi enviado em 2006 por Jack Dorsey, um dos fundadores do Twitter.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_19' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_19': { message: 'A primeira "selfie" da história foi tirada em 1839, por Robert Cornelius.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_20' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },
        'tecnologia_20': { message: 'O "captcha" foi criado por cientistas para ajudar a digitalizar livros e identificar palavras.', choices: [{ text: 'Mais uma de Tecnologia!', nextNodeId: 'tecnologia_1' }, { text: 'Voltar ao menu', nextNodeId: 'start' }] },

        'end_conversation': {
            message: 'Foi um prazer compartilhar curiosidades com você! Se precisar de mais alguma coisa, sinta-se à vontade para iniciar uma nova conversa.',
            choices: [
                { text: 'Iniciar nova conversa', nextNodeId: 'start' }
            ]
        }
    };

    let currentNodeId = 'start';

    // --- Helper Functions ---
    function addMessageToDisplay(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.textContent = text;
        conversationDisplay.appendChild(messageDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) {
            addMessageToDisplay('Erro: Nó de conversa não encontrado.', 'bot');
            choicesArea.innerHTML = '';
            return;
        }

        addMessageToDisplay(node.message, 'bot');
        choicesArea.innerHTML = '';

        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.classList.add('choice-button');
            button.textContent = choice.text;
            button.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId));
            choicesArea.appendChild(button);
        });
    }

    function handleChoice(choiceText, nextNodeId) {
        addMessageToDisplay(choiceText, 'user');
        currentNodeId = nextNodeId;
        displayNode(currentNodeId);
    }

    function restartConversation() {
        if (confirm('Tem certeza que deseja reiniciar a conversa?')) {
            conversationDisplay.innerHTML = '';
            displayNode('start');
        }
    }

    // --- Event Listeners ---
    restartButton.addEventListener('click', restartConversation);

    startChatButton.addEventListener('click', () => {
        welcomeScreen.classList.add('fade-out');
        welcomeScreen.addEventListener('transitionend', () => {
            welcomeScreen.style.display = 'none';
            chatContainer.classList.remove('hidden');
            chatContainer.classList.add('fade-in');
            displayNode(currentNodeId);
        }, { once: true });
    });

    // --- Initialization ---
    // A tela de boas-vindas é mostrada por padrão
    // A função displayNode será chamada somente após o clique no botão "Começar"
});