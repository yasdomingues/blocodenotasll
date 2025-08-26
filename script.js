// --- Anotação Permanente (localStorage) ---
const permanente = document.querySelector('#permanente');
const btnLimparPermanente = document.querySelector('#limpar-permanente');
const btnExportarPermanente = document.querySelector('#exportar-permanente');
const contadorCaracteres = document.querySelector('#contador-caracteres');

// Carrega anotação salva no localStorage
permanente.value = localStorage.getItem('anotacaoPermanente') || '';

// Salva automaticamente no localStorage
permanente.addEventListener('input', () => {
    localStorage.setItem('anotacaoPermanente', permanente.value);
    // Atualiza o contador de caracteres
    contadorCaracteres.textContent = `${permanente.value.length} caracteres`;
});

// Limpa anotação permanente
btnLimparPermanente.addEventListener('click', () => {
    permanente.value = '';
    localStorage.removeItem('anotacaoPermanente');
    contadorCaracteres.textContent = `0 caracteres`;
});

// --- Função de Exportar Anotação Permanente ---
btnExportarPermanente.addEventListener('click', () => {
    const texto = permanente.value;
    const blob = new Blob([texto], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'anotacao_permanente.txt';
    link.click();
    URL.revokeObjectURL(url);
});

// --- Rascunho (sessionStorage) ---
const rascunho = document.querySelector('#rascunho');
const btnLimparRascunho = document.querySelector('#limpar-rascunho');

// Carrega rascunho salvo na sessionStorage
rascunho.value = sessionStorage.getItem('anotacaoRascunho') || '';

// Salva automaticamente na sessionStorage
rascunho.addEventListener('input', () => {
    sessionStorage.setItem('anotacaoRascunho', rascunho.value);
});

// Limpa rascunho
btnLimparRascunho.addEventListener('click', () => {
    rascunho.value = '';
    sessionStorage.removeItem('anotacaoRascunho');
});
