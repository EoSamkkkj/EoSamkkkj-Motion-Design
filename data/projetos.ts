// Um capítulo por cliente, com a paleta tirada do próprio vídeo.
// `url` liga o vídeo ao que está no painel (/admin): se ele sair de lá, some daqui.

export type Motivo =
  | "sol" | "checks" | "janela" | "arcos" | "presente" | "raio" | "grafico"
  | "pino" | "gigas" | "infinito" | "orbita" | "podio" | "olho" | "mira" | "linha" | "estrela";

export interface ProjetoVideo {
  nome: string;
  url: string;
  /** trecho mudo em public/loops */
  loop?: string;
  capa?: string;
  /** vídeo deitado (16:9) */
  largo?: boolean;
}

export interface Projeto {
  id: string;
  cliente: string;
  ramo: string;
  dono: "sam" | "nozyx";
  cor: { fundo: string; texto: string; destaque: string; sobreDestaque: string };
  paleta: string[];
  motivo: Motivo;
  texto: string;
  detalhes: [string, string][];
  videos: ProjetoVideo[];
  /** quadros do vídeo que acompanham a tela quando só há um vídeo */
  cenas?: string[];
}

const vimeo = (id: string, nome: string, loop: string): ProjetoVideo => ({
  nome,
  url: `https://vimeo.com/${id}`,
  loop,
  capa: `/capas/${id}.webp`,
});
const site = (slug: string, nome: string, loop: string): ProjetoVideo => ({
  nome,
  url: `/v/${slug}/index.m3u8`,
  loop,
  capa: `/v/${slug}/capa.webp`,
});
const cenas = (k: string) => [`/cenas/${k}-1.webp`, `/cenas/${k}-2.webp`];

/** Vídeos que continuam no painel mas não aparecem no site. */
export const foraDoSite = ["1229564190"];

export const projetos: Projeto[] = [
  {
    id: "anm",
    cliente: "Advanced Neo Music",
    ramo: "Gravadora inspirada no K-pop",
    dono: "sam",
    cor: { fundo: "#08070F", texto: "#FFFFFF", destaque: "#B9A2FF", sobreDestaque: "#0B0716" },
    paleta: ["#1B1430", "#8B5CF6", "#7FDDE6", "#EDEDF5"],
    motivo: "estrela",
    texto:
      "Uma gravadora do Amapá que sonha grande. O vídeo não tem narração: quem conta a história é a imagem, a música e pouca palavra na tela.",
    detalhes: [
      ["Cor de metal líquido", "O cromado com reflexo roxo e azul saiu da própria logo e pinta o vídeo todo."],
      ["Uma cena vira a outra", "A luz do palco vira um ponto no globo, atravessa o mundo e abre a logo."],
      ["Objetos em 3D", "Logo, microfone e pedestal foram modelados e iluminados só para esse vídeo."],
    ],
    videos: [site("anm", "Beyond the Future", "anm")],
    cenas: cenas("anm"),
  },
  {
    id: "reload",
    cliente: "Reload",
    ramo: "Suplementos",
    dono: "sam",
    cor: { fundo: "#5B21B6", texto: "#FFFFFF", destaque: "#FFA53D", sobreDestaque: "#2A0A5E" },
    paleta: ["#6D28D9", "#A855F7", "#F28C1B", "#E7E7E7"],
    motivo: "sol",
    texto:
      "Três filmes para a mesma marca. O fundo é sempre claro e limpo, para o pote ser a única coisa pesada na tela.",
    detalhes: [
      ["A cor conta a história", "Na Melatonina, a noite sem sono é roxa. Quando o produto entra, a tela amanhece laranja."],
      ["O problema vem antes", "Primeiro a falta de energia, depois o pote. Quem assiste se reconhece antes de ver a oferta."],
      ["Texto que age", "As palavras caem, aceleram e chegam borradas, no mesmo cansaço que descrevem."],
    ],
    videos: [
      vimeo("1228913340", "Melatonina", "melatonina"),
      vimeo("1228914134", "Reload", "reload"),
      vimeo("1228911101", "Reload 2", "reload-2"),
    ],
  },
  {
    id: "rine",
    cliente: "Rine Studio",
    ramo: "Criação de sites",
    dono: "sam",
    cor: { fundo: "#FCD42E", texto: "#141414", destaque: "#141414", sobreDestaque: "#FCD42E" },
    paleta: ["#FCD42E", "#141414", "#FFFDF0", "#F5E9B0"],
    motivo: "janela",
    texto:
      "Amarelo, preto e letra grande. A marca vende sites, então a tela se comporta como um: tem janela, cursor e botão.",
    detalhes: [
      ["Uma ideia por frase", "Cada frase da narração ganhou um desenho próprio, sem repetir cena."],
      ["Objetos que explicam", "O ponteiro gira para mostrar que o site atende a qualquer hora."],
      ["A cor vira o corte", "O amarelo toma a tela e leva o olho de uma cena para a outra."],
    ],
    videos: [vimeo("1242502512", "Rine Studio", "rine")],
    cenas: cenas("rine"),
  },
  {
    id: "conectar",
    cliente: "Sistema Conectar",
    ramo: "Atendimento no WhatsApp",
    dono: "sam",
    cor: { fundo: "#07381B", texto: "#FFFFFF", destaque: "#3BE477", sobreDestaque: "#04200F" },
    paleta: ["#03180B", "#17A34A", "#3BE477", "#E5484D"],
    motivo: "checks",
    texto:
      "Muita função para pouco tempo. A saída foi uma lista que se marca sozinha: a pessoa lê uma coisa de cada vez.",
    detalhes: [
      ["Do vermelho ao verde", "O vídeo começa nos bloqueios, em vermelho, e vira verde quando o sistema aparece."],
      ["A lista cresce", "Cada benefício entra no ritmo da fala e fica na tela até o fim da cena."],
      ["Luz de neon", "O fundo escuro deixa só o que importa aceso."],
    ],
    videos: [vimeo("1228906212", "Sistema Conectar", "conectar")],
    cenas: cenas("conectar"),
  },
  {
    id: "vertex",
    cliente: "Vertex",
    ramo: "Agência de design",
    dono: "sam",
    cor: { fundo: "#DCE7F5", texto: "#0E2A5C", destaque: "#1F6FE0", sobreDestaque: "#FFFFFF" },
    paleta: ["#1F6FE0", "#0E2A5C", "#98BAE3", "#E6E6E6"],
    motivo: "arcos",
    texto:
      "Um vídeo leve, quase todo branco, para uma agência que promete simplicidade. O V da marca aparece como objeto, com volume e sombra.",
    detalhes: [
      ["Serviços em órbita", "Um arco gira e traz cada serviço para o centro, um por vez."],
      ["Um rosto no meio", "O personagem ilustrado entra para dizer a promessa: pede hoje, recebe rápido."],
      ["Desfoque com direção", "As palavras entram borradas para o lado em que se movem."],
    ],
    videos: [vimeo("1228910038", "Vertex", "vertex")],
    cenas: cenas("vertex"),
  },
  {
    id: "buxfy",
    cliente: "Buxfy",
    ramo: "Loja digital",
    dono: "sam",
    cor: { fundo: "#101510", texto: "#FFFFFF", destaque: "#6BE33A", sobreDestaque: "#0C1A05" },
    paleta: ["#080506", "#3F8F1C", "#6BE33A", "#E5262B"],
    motivo: "presente",
    texto:
      "Feito para quem vive no Discord. A tela imita os lugares que esse público já conhece: convite, chamada e sorteio.",
    detalhes: [
      ["Interface como cenário", "O convite do servidor e a chamada viram cenas do vídeo."],
      ["Recompensa que salta", "Presentes e troféus caem na frente da câmera nas partes de sorteio."],
      ["Preto para destacar", "Tudo escuro em volta, e o verde da marca só no que vale olhar."],
    ],
    videos: [vimeo("1228909757", "Buxfy", "buxfy")],
    cenas: cenas("buxfy"),
  },
  {
    id: "akivou",
    cliente: "Akivou Solution",
    ramo: "Soluções digitais",
    dono: "sam",
    cor: { fundo: "#1C1700", texto: "#FFFFFF", destaque: "#FFE100", sobreDestaque: "#1C1700" },
    paleta: ["#FFE100", "#D9A900", "#1C1700", "#FDFDFD"],
    motivo: "raio",
    texto:
      "O vídeo vira no meio. Começa todo branco, mostrando o que a empresa faz, e apaga a luz quando chega a hora de chamar.",
    detalhes: [
      ["Duas metades", "Claro para explicar, escuro para convidar. A troca acorda quem estava só olhando."],
      ["Uma cor só", "O amarelo do raio da marca faz todo o trabalho."],
      ["O painel em cena", "A interface aparece funcionando, com cursor e cliques."],
    ],
    videos: [vimeo("1230378323", "Akivou Solution", "akivou")],
    cenas: cenas("akivou"),
  },
  {
    id: "node",
    cliente: "Node Agência",
    ramo: "Atendimento e vendas",
    dono: "sam",
    cor: { fundo: "#2A2023", texto: "#FFFFFF", destaque: "#FF3355", sobreDestaque: "#FFFFFF" },
    paleta: ["#17090D", "#C4163A", "#FF3355", "#D3CED0"],
    motivo: "grafico",
    texto:
      "Um clima mais tenso, de propósito. A linha vermelha despenca, e só então entra o atendente que dá conta de tudo ao mesmo tempo.",
    detalhes: [
      ["Uma imagem que fica", "O homem de muitos braços explica o serviço antes de qualquer texto."],
      ["O gráfico é o vilão", "Poucos segundos de linha caindo já contam o problema."],
      ["Silêncio visual", "Cenas quase vazias para a frase pesar."],
    ],
    videos: [vimeo("1229563896", "Node Agência", "node")],
    cenas: cenas("node"),
  },

  // ---------------- Nozyx ----------------
  {
    id: "epto",
    cliente: "EPTO",
    ramo: "Aplicativo automotivo",
    dono: "nozyx",
    cor: { fundo: "#15008D", texto: "#FFFFFF", destaque: "#FFFFFF", sobreDestaque: "#15008D" },
    paleta: ["#0A0047", "#15008D", "#F2A541", "#FFFFFF"],
    motivo: "linha",
    texto:
      "Reboque, mecânico, oficina e peças no mesmo aplicativo. Aqui o caminho foi o realismo: cenas com cara de filme, sem precisar montar uma gravação.",
    detalhes: [
      ["Uma pessoa, não uma lista", "O carro do Carlos para na estrada às onze da noite, e o aplicativo resolve cada etapa."],
      ["A linha que costura tudo", "Um traço 3D passa pelo guincho, pelo motor e pela loja até desenhar a logo."],
      ["Em pé e deitado", "Versões verticais para Reels e uma em 16:9 para YouTube e anúncio."],
    ],
    videos: [
      site("epto-carlos", "História do Carlos", "epto-carlos"),
      site("epto-linha", "Num só lugar", "epto-linha"),
      { ...site("epto-linha-3d", "A linha", "epto-linha-3d"), largo: true },
    ],
  },
  {
    id: "syprus",
    cliente: "Syprus",
    ramo: "Marketplace de autopeças",
    dono: "nozyx",
    cor: { fundo: "#005ABA", texto: "#FFFFFF", destaque: "#FFC600", sobreDestaque: "#00285A" },
    paleta: ["#005ABA", "#A5C4E3", "#FFC600", "#FFFFFF"],
    motivo: "pino",
    texto:
      "Três vídeos, três públicos. Um só de tipografia, um que conta a história do Seu Zé e um para quem está com o carro parado.",
    detalhes: [
      ["Seu Zé, mecânico", "A peça chega na oficina e a história volta até a loja do bairro que vendeu."],
      ["Azul que empurra", "Um painel azul atravessa a tela e leva da cena real para o motion."],
      ["Som de oficina", "Passos, caixa e porta de aço, baixinhos, atrás da narração."],
    ],
    videos: [
      site("autopecas-narrado", "Seu Zé", "syprus-ze"),
      site("autopecas-tipografia", "Tipografia", "syprus-tipografia"),
      site("autopecas-v3", "Carro parado", "syprus-comprador"),
    ],
  },
  {
    id: "claro",
    cliente: "Claro",
    ramo: "Planos vendidos pela AtivaNet",
    dono: "nozyx",
    cor: { fundo: "#A30F1A", texto: "#FFFFFF", destaque: "#FFFFFF", sobreDestaque: "#A30F1A" },
    paleta: ["#3D0508", "#A30F1A", "#E21F2D", "#FFD9DB"],
    motivo: "gigas",
    texto:
      "A oferta abre o vídeo: 360 gigas, gigante, no primeiro segundo. Depois vem o resto, com calma.",
    detalhes: [
      ["Vidro líquido", "Cartões translúcidos e bolhas de vidro sobre o vermelho da operadora."],
      ["Um plano na frente", "Os três planos aparecem juntos, e o mais pedido cresce no meio."],
      ["No compasso do funk", "A narração foi cortada e encaixada na batida."],
    ],
    videos: [site("pacote-internet", "360 gigas", "claro")],
    cenas: cenas("claro"),
  },
  {
    id: "vivo",
    cliente: "Vivo",
    ramo: "Planos vendidos pela AtivaNet",
    dono: "nozyx",
    cor: { fundo: "#5A22C8", texto: "#FFFFFF", destaque: "#E3D5FF", sobreDestaque: "#3A0F94" },
    paleta: ["#2A0F66", "#5A22C8", "#A47BFF", "#EDE6FF"],
    motivo: "infinito",
    texto:
      "Uma série em roxo e lilás, com o mesmo cuidado nos três vídeos: roteiro, voz, música, motion e som aprovados um a um.",
    detalhes: [
      ["Pare de contar", "O contador de dados some e o infinito toma o lugar dele."],
      ["24 horas de teste", "Um cronômetro gira na tela para mostrar que dá para testar antes."],
      ["Quase 100 sons", "Cada toque, pulo e troca de cena do eSIM tem um som próprio, sempre abaixo da voz."],
    ],
    videos: [
      site("internet-ilimitada", "Infinity", "vivo-infinity"),
      site("internet-5g", "Teste 5G", "vivo-5g"),
      site("chip-esim", "eSIM", "vivo-esim"),
    ],
  },
  {
    id: "tim",
    cliente: "TIM",
    ramo: "Black Friday da AtivaNet",
    dono: "nozyx",
    cor: { fundo: "#0B2A6B", texto: "#FFFFFF", destaque: "#FF4256", sobreDestaque: "#FFFFFF" },
    paleta: ["#0B1F4F", "#0B4FB3", "#D0102A", "#EDF3F6"],
    motivo: "orbita",
    texto:
      "A promessa era usar os aplicativos sem gastar internet. Em vez de escrever isso, os ícones voam e ficam girando em volta do 0 GB.",
    detalhes: [
      ["2 GB viram 0", "O número desce na frente de quem assiste."],
      ["Preço em roleta", "O valor da Black Friday gira e para no lugar, com peso."],
      ["104 sons", "O calendário folheia, o preço carimba, os ícones estalam."],
    ],
    videos: [site("black-friday", "Black Friday", "tim")],
    cenas: cenas("tim"),
  },
  {
    id: "ativanet",
    cliente: "AtivaNet",
    ramo: "Central do cliente",
    dono: "nozyx",
    cor: { fundo: "#0B3B2C", texto: "#FFFFFF", destaque: "#2EE08F", sobreDestaque: "#06241A" },
    paleta: ["#0B1324", "#0B3B2C", "#12B76A", "#F2C14E"],
    motivo: "podio",
    texto:
      "Explicar um portal de pagamento sem parecer manual. Tudo pousa com um quique suave, nem rápido, nem lento.",
    detalhes: [
      ["Bronze, prata e ouro", "Os níveis crescem do chão como um pódio."],
      ["O celular é o palco", "Pagar, enviar o comprovante e indicar amigos acontecem dentro dele."],
      ["96 sons", "Moeda, clique e queda acompanham cada objeto."],
    ],
    videos: [site("central-cliente", "Central do cliente", "ativanet")],
    cenas: cenas("ativanet"),
  },
  {
    id: "melhor-visao",
    cliente: "Melhor Visão",
    ramo: "Óptica e optometria",
    dono: "nozyx",
    cor: { fundo: "#D5EEFA", texto: "#0A2F47", destaque: "#0E7DB4", sobreDestaque: "#FFFFFF" },
    paleta: ["#0A2F47", "#1593CC", "#A7C6D6", "#EEF3F8"],
    motivo: "olho",
    texto:
      "O olho da marca é o personagem. Ele atravessa o vídeo inteiro, pisca, vira a logo e volta para assinar no final.",
    detalhes: [
      ["Uma forma só", "O azul nasce do olho, vira o anel da nota e termina como botão do WhatsApp."],
      ["Avaliações reais", "Os comentários dos clientes caem na tela enquanto a voz fala deles."],
      ["Treze cenas", "Zoom, íris e painel: cada passagem tem um jeito próprio."],
    ],
    videos: [site("optica", "Melhor Visão", "melhor-visao")],
    cenas: cenas("melhor-visao"),
  },
  {
    id: "omni",
    cliente: "Omni Pro",
    ramo: "Controle de pragas",
    dono: "nozyx",
    cor: { fundo: "#0B5CFF", texto: "#FFFFFF", destaque: "#FFFFFF", sobreDestaque: "#0B5CFF" },
    paleta: ["#0B5CFF", "#0D1B3D", "#F5A524", "#FCFCFC"],
    motivo: "mira",
    texto:
      "Falar de escorpião sem assustar o cliente. A mira da logo resolve: ela procura, encontra e protege.",
    detalhes: [
      ["A logo trabalha", "A mira passa por casa, comércio e condomínio, marcando cada um."],
      ["Varredura na planta", "Uma linha percorre os cômodos e deixa tudo limpo."],
      ["O problema cresce", "As barras sobem para lembrar que esperar piora."],
    ],
    videos: [site("motion-9x16", "Omni Pro", "omni")],
    cenas: cenas("omni"),
  },
];
