
const CHAVE_API = "44b65c3d";
const URL_BASE = "https://www.omdbapi.com/";


const campoBusca = document.getElementById("campo-busca");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");


let termoBusca = "";      
let paginaAtual = 1;      
let modoBusca = "filme";      


function buscarFilmes() {
  termoBusca = campoBusca.value.trim(); 
  paginaAtual = 1;                      
  modoBusca = "filme";                   
  pesquisarFilmes();                    
}


function proximaPagina() {
  paginaAtual++;
  if (modoBusca === "filme") {
    pesquisarFilmes();
  } else {
    pesquisarFilmesPorAtor();
  }
}


function paginaAnterior() {
   if (paginaAtual > 1) {
    paginaAtual--;
    if (modoBusca === "filme") {
      pesquisarFilmes();
    } else {
      pesquisarFilmesPorAtor();
    }
  }
}


async function pesquisarFilmes() {
  
  if (!termoBusca) {
    mensagemStatus.textContent = "Digite o nome de um filme para pesquisar.";
    listaResultados.innerHTML = "";
    return;
  }

  
  mensagemStatus.textContent = "🔄 Buscando filmes, aguarde...";
  listaResultados.innerHTML = "";

  try {
    
    const url = `${URL_BASE}?apikey=${CHAVE_API}&s=${encodeURIComponent(termoBusca)}&page=${paginaAtual}`;
    
    alert(url);

    
    const resposta = await fetch(url);
    const dados = await resposta.json();

    
    if (dados.Response === "False") {
      mensagemStatus.textContent = "Nenhum resultado encontrado.";
      listaResultados.innerHTML = "";
      return;
    }

    
    exibirFilmes(dados.Search);
    mensagemStatus.textContent = `Página ${paginaAtual} — mostrando resultados para "${termoBusca}"`;

  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = "❌ Erro ao buscar dados. Verifique sua conexão.";
  }
}


function exibirFilmes(filmes) {
  listaResultados.innerHTML = ""; 

  filmes.forEach(filme => {
    
    const div = document.createElement("div");
    div.classList.add("card");

    
    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    
    div.innerHTML = `
      <img src="${poster}" alt="Pôster do filme ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
    `;

    
    listaResultados.appendChild(div);
  });
}




const CHAVE_API_ATOR = "740c868ae156da5bdc7834ad4fbe7b29";
const URL_BASE_ATOR = "https://api.themoviedb.org/3";

const campoBuscaAtor = document.getElementById("campo-busca-ator");
const mensagemStatusAtor = document.getElementById("mensagem-status-ator");


function buscarAtor() {
  termoBusca = campoBuscaAtor.value.trim();
  paginaAtual = 1;
  modoBusca = "ator";
  pesquisarFilmesPorAtor();
}

async function pesquisarFilmesPorAtor() {
  if (!termoBusca) {
    mensagemStatusAtor.textContent = "Digite o nome de um ator para pesquisar.";
    listaResultados.innerHTML = "";
    return;
  }

 mensagemStatusAtor.textContent = "🔄 Buscando filmes, aguarde...";
  listaResultados.innerHTML = "";

  try {
    
    const urlPessoa = `${URL_BASE_ATOR}/search/person?api_key=${CHAVE_API_ATOR}&language=pt-BR&query=${encodeURIComponent(termoBusca)}&page=${paginaAtual}`;
    const respostaPessoa = await fetch(urlPessoa);
    const dadosPessoa = await respostaPessoa.json();

    if (dadosPessoa.results.length === 0) {
      mensagemStatusAtor.textContent = "Nenhum ator encontrado.";
      return;
    }

    const ator = dadosPessoa.results[0];
    const atorId = ator.id;

   r
    const urlFilmes = `${URL_BASE_ATOR}/person/${atorId}/movie_credits?api_key=${CHAVE_API_ATOR}&language=pt-BR`;
    const respostaFilmes = await fetch(urlFilmes);
    const dadosFilmes = await respostaFilmes.json();

    if (!dadosFilmes.cast || dadosFilmes.cast.length === 0) {
      mensagemStatusAtor.textContent = `Nenhum filme encontrado para ${ator.name}.`;
      return;
    }

    exibirFilmes(dadosFilmes.cast, ator.name);
   mensagemStatusAtor.textContent = `🎬 Mostrando filmes com ${ator.name}`;

  } catch (erro) {
    console.error(erro);
    mensagemStatusAtor.textContent = "❌ Erro ao buscar dados. Verifique sua conexão.";
  }
}


function exibirFilmes(filmes, nomeAtor) {
  listaResultados.innerHTML = "";

  filmes.forEach(filme => {
    const div = document.createElement("div");
    div.classList.add("card");

    const poster = filme.poster_path
      ? `https://image.tmdb.org/t/p/w300${filme.poster_path}`
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    div.innerHTML = `
      <img src="${poster}" alt="Pôster de ${filme.title}">
      <h3>${filme.title}</h3>
      <p>Ano: ${filme.release_date ? filme.release_date.slice(0,4) : "Sem data"}</p>
      <p><small>Personagem: ${filme.character || "Desconhecido"}</small></p>
    `;

    listaResultados.appendChild(div);
  });
}