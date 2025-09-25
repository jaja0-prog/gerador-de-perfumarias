class GeradorPerfumarias {
    constructor() {
        this.estadosCidades = {
            'SP': ['São Paulo', 'Campinas', 'Santos', 'Ribeirão Preto', 'Sorocaba', 'São José dos Campos', 'Bauru', 'Araraquara', 'Presidente Prudente'],
            'RJ': ['Rio de Janeiro', 'Niterói', 'Petrópolis', 'Nova Iguaçu', 'Duque de Caxias', 'Volta Redonda'],
            'MG': ['Belo Horizonte', 'Uberlândia', 'Juiz de Fora', 'Divinópolis', 'Montes Claros', 'Governador Valadares'],
            'PR': ['Curitiba', 'Maringá', 'Ponta Grossa', 'Cascavel', 'Foz do Iguaçu', 'Londrina'],
            'RS': ['Porto Alegre', 'Caxias do Sul', 'Santa Maria', 'Pelotas', 'Rio Grande', 'Novo Hamburgo'],
            'SC': ['Florianópolis', 'Joinville', 'Blumenau', 'Chapecó', 'Criciúma', 'Itajaí'],
            'BA': ['Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Ilhéus', 'Itabuna', 'Juazeiro'],
            'CE': ['Fortaleza', 'Juazeiro do Norte', 'Sobral', 'Caucaia', 'Maracanaú', 'Crato'],
            'PE': ['Recife', 'Jaboatão dos Guararapes', 'Olinda', 'Caruaru', 'Petrolina', 'Garanhuns'],
            'GO': ['Goiânia', 'Anápolis', 'Aparecida de Goiânia', 'Rio Verde', 'Catalão', 'Jataí'],
            'DF': ['Brasília'],
            'ES': ['Vitória', 'Vila Velha', 'Serra', 'Cariacica', 'Linhares', 'Colatina'],
            'AM': ['Manaus', 'Parintins', 'Itacoatiara', 'Manacapuru', 'Coari'],
            'PA': ['Belém', 'Ananindeua', 'Santarém', 'Marabá', 'Castanhal', 'Abaetetuba'],
            'MA': ['São Luís', 'Imperatriz', 'Timon', 'Caxias', 'Codó', 'Bacabal'],
            'AL': ['Maceió', 'Arapiraca', 'Rio Largo', 'Palmeira dos Índios', 'União dos Palmares'],
            'PB': ['João Pessoa', 'Campina Grande', 'Santa Rita', 'Patos', 'Bayeux', 'Sousa'],
            'RN': ['Natal', 'Mossoró', 'Parnamirim', 'São Gonçalo do Amarante', 'Macaíba'],
            'SE': ['Aracaju', 'Nossa Senhora do Socorro', 'Lagarto', 'Itabaiana', 'Estância'],
            'TO': ['Palmas', 'Araguaína', 'Gurupi', 'Porto Nacional', 'Paraíso do Tocantins']
        };

        this.prefixosTelefonicos = {
            'SP': ['11', '12', '13', '14', '15', '16', '17', '18', '19'],
            'RJ': ['21', '22', '24'],
            'MG': ['31', '32', '33', '34', '35', '37', '38'],
            'PR': ['41', '42', '43', '44', '45', '46'],
            'RS': ['51', '53', '54', '55'],
            'SC': ['47', '48', '49'],
            'BA': ['71', '73', '74', '75', '77'],
            'CE': ['85', '88'],
            'PE': ['81', '87'],
            'GO': ['62', '64'],
            'DF': ['61'],
            'ES': ['27', '28'],
            'AM': ['92'],
            'PA': ['91', '93', '94'],
            'MA': ['98', '99'],
            'AL': ['82'],
            'PB': ['83'],
            'RN': ['84'],
            'SE': ['79'],
            'TO': ['63']
        };

        this.nomesPerfumarias = [
            "Aroma", "Essência", "Perfumaria", "Fragrância", "Boutique", "Luxo", "Brisa", "Encanto",
            "Charme", "Estilo", "Doce", "Suave", "Nobre", "Natural", "Elegante", "Divina", "Pura",
            "Bella", "Marília", "Campineira", "Carioca", "Mineira", "Gaúcha", "Baiana", "Cearense"
        ];

        this.ultimasGeradas = new Set();
    }

    gerarCEP(cidade) {
        const baseCEPs = {
            'São Paulo': '01000', 'Rio de Janeiro': '20000', 'Belo Horizonte': '30000',
            'Curitiba': '80000', 'Porto Alegre': '90000', 'Brasília': '70000',
            'Salvador': '40000', 'Fortaleza': '60000', 'Belém': '66000',
            'Goiânia': '74000', 'São Luís': '65000', 'Maceió': '57000',
            'João Pessoa': '58000', 'Teresina': '64000', 'Manaus': '69000',
            'Florianópolis': '88000', 'Vitória': '29000', 'Campinas': '13000',
            'Santos': '11000', 'Ribeirão Preto': '14000'
        };

        const base = baseCEPs[cidade] || '00000';
        const sufixo = Math.floor(Math.random() * 900 + 100).toString().padStart(3, '0');
        return base.substring(0, 5) + '-' + sufixo;
    }

    gerarTelefone(estado) {
        const prefixos = this.prefixosTelefonicos[estado] || ['11'];
        const prefixo = prefixos[Math.floor(Math.random() * prefixos.length)];
        const parte1 = Math.floor(Math.random() * 9000 + 1000).toString();
        const parte2 = Math.floor(Math.random() * 9000 + 1000).toString();
        return '(' + prefixo + ') ' + parte1 + '-' + parte2;
    }

    gerarNomePerfumaria(cidade, estado) {
        let nome;
        let tentativas = 0;
        
        do {
            const indice1 = Math.floor(Math.random() * this.nomesPerfumarias.length);
            const indice2 = Math.floor(Math.random() * this.nomesPerfumarias.length);
            
            const parte1 = this.nomesPerfumarias[indice1];
            const parte2 = this.nomesPerfumarias[indice2];
            
            if (parte1 === parte2) continue;
            
            nome = 'Perfumaria ' + parte1 + ' ' + parte2;
            
            if (Math.random() > 0.7) {
                const sufixos = {
                    'SP': 'Paulista', 'RJ': 'Carioca', 'MG': 'Mineira',
                    'PR': 'Paranaense', 'RS': 'Gaúcha', 'SC': 'Catarinense',
                    'BA': 'Baiana', 'CE': 'Cearense', 'PE': 'Pernambucana',
                    'GO': 'Goiana', 'DF': 'Brasiliense'
                };
                const sufixo = sufixos[estado] || '';
                if (sufixo) {
                    nome = nome + ' ' + sufixo;
                }
            }
            
            tentativas++;
            if (tentativas > 50) break; // Prevenir loop infinito
            
        } while (this.ultimasGeradas.has(nome));
        
        this.ultimasGeradas.add(nome);
        return nome;
    }

    gerarDataAleatoria() {
        const start = new Date(2025, 0, 1);
        const end = new Date(2025, 11, 31);
        const diff = end.getTime() - start.getTime();
        const randomDiff = Math.floor(Math.random() * diff);
        const date = new Date(start.getTime() + randomDiff);
        
        const ano = date.getFullYear();
        const mes = (date.getMonth() + 1).toString().padStart(2, '0');
        const dia = date.getDate().toString().padStart(2, '0');
        
        return ano + '-' + mes + '-' + dia + ' 00:00:00';
    }

    gerarPerfumarias(quantidade, estadoFiltro) {
        this.ultimasGeradas.clear();
        const perfumarias = [];
        
        // Obter lista de estados para usar
        let estadosParaUsar;
        if (estadoFiltro && estadoFiltro !== '') {
            estadosParaUsar = [estadoFiltro];
        } else {
            estadosParaUsar = Object.keys(this.estadosCidades);
        }

        for (let i = 0; i < quantidade; i++) {
            const estadoIndex = Math.floor(Math.random() * estadosParaUsar.length);
            const estado = estadosParaUsar[estadoIndex];
            const cidades = this.estadosCidades[estado];
            const cidadeIndex = Math.floor(Math.random() * cidades.length);
            const cidade = cidades[cidadeIndex];

            const perfumaria = {
                data: this.gerarDataAleatoria(),
                telefone: this.gerarTelefone(estado),
                nome: this.gerarNomePerfumaria(cidade, estado),
                cep: this.gerarCEP(cidade),
                cidade: cidade,
                estado: estado
            };

            perfumarias.push(perfumaria);
        }

        return perfumarias;
    }

    formatarParaExcel(perfumarias) {
        let resultado = "Data\tTelefone\tNome da loja\tCep\tCidade\tEstado\n";
        for (let i = 0; i < perfumarias.length; i++) {
            const p = perfumarias[i];
            resultado += p.data + '\t' + p.telefone + '\t' + p.nome + '\t' + p.cep + '\t' + p.cidade + '\t' + p.estado + '\n';
        }
        return resultado;
    }
}

// Instância global do gerador
const gerador = new GeradorPerfumarias();

function gerarPerfumarias() {
    const quantidadeInput = document.getElementById('quantidade');
    const estadoSelect = document.getElementById('estado');
    
    const quantidade = parseInt(quantidadeInput.value) || 40;
    const estadoFiltro = estadoSelect.value;
    
    const perfumarias = gerador.gerarPerfumarias(quantidade, estadoFiltro);
    const resultado = gerador.formatarParaExcel(perfumarias);
    
    const textarea = document.getElementById('resultado');
    textarea.value = resultado;
}

function copiarResultado() {
    const textarea = document.getElementById('resultado');
    textarea.select();
    textarea.setSelectionRange(0, 99999); // Para mobile
    
    try {
        navigator.clipboard.writeText(textarea.value).then(function() {
            alert('✅ Resultado copiado para a área de transferência!');
        }).catch(function(err) {
            // Fallback para navegadores mais antigos
            document.execCommand('copy');
            alert('✅ Resultado copiado para a área de transferência!');
        });
    } catch (err) {
        // Fallback final
        document.execCommand('copy');
        alert('✅ Resultado copiado para a área de transferência!');
    }
}

function limparResultado() {
    document.getElementById('resultado').value = '';
}

// Inicialização quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Gerador de Perfumarias carregado!');
});