// Cole aqui as chaves do seu projeto Supabase (Project Settings -> API)
const SUPABASE_URL = 'https://kddttiwboahjfhcdkvzi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ihwRpg5eOYD9rqFkX9ybgQ_5g5aMqix';

// Inicializa a conexão com o Supabase
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Formata valores para Real (R$)
function formatarMoeda(valor, tipoValor) {
  if (tipoValor === 'Sob consulta' || valor === null || valor === undefined || valor === '') {
    return 'Sob consulta';
  }
  const formatado = Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
  return tipoValor === 'A partir de' ? `A partir de ${formatado}` : formatado;
}

// Aplica a identidade visual vinda do banco de dados
function aplicarTema(config) {
  if (!config) return;
  const root = document.documentElement;
  if (config.cor_primaria) {
    root.style.setProperty('--cor-primaria', config.cor_primaria);
    root.style.setProperty('--cor-texto', config.cor_primaria); // faz títulos/textos acompanharem a cor do corretor
  }
  if (config.cor_secundaria) {
    root.style.setProperty('--cor-secundaria', config.cor_secundaria);
  }
  if (config.cor_fundo) {
    root.style.setProperty('--cor-fundo', config.cor_fundo);
  }
}
