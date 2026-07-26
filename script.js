// Barra fixa CTA — acompanhamento profissional
(function initFixedCta() {
  if (document.querySelector('.fixed-cta')) return;

  const bar = document.createElement('aside');
  bar.className = 'fixed-cta';
  bar.setAttribute('role', 'complementary');
  bar.setAttribute('aria-label', 'Acompanhamento profissional');
  bar.innerHTML =
    '<div class="fixed-cta-inner">' +
      '<p class="fixed-cta-text">' +
        '<strong>Entendeu seu laudo?</strong> ' +
        'O próximo passo é a interpretação com acompanhamento profissional.' +
        '<span class="fixed-cta-sub">Nutrigenética integrada à sua alimentação, exames e histórico de saúde — com Mariane Stellato.</span>' +
      '</p>' +
      '<a class="fixed-cta-btn" href="https://marianestellato.ntr.br" target="_blank" rel="noopener noreferrer">' +
        'Conhecer a nutricionista' +
      '</a>' +
    '</div>';

  document.body.appendChild(bar);
  document.body.classList.add('has-fixed-cta');
})();

// Acordeão FAQ
document.querySelectorAll('.acc-item').forEach(item => {
  const q = item.querySelector('.acc-q');
  if (!q) return;
  q.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item.open').forEach(o => { if (o !== item) o.classList.remove('open'); });
    item.classList.toggle('open', !wasOpen);
  });
});

// Mini-quiz homozigoto/heterozigoto
document.querySelectorAll('.mini-quiz').forEach(quiz => {
  const answer = quiz.dataset.answer;
  const feedback = quiz.querySelector('.feedback');
  quiz.querySelectorAll('button.opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const correct = btn.dataset.choice === answer;
      feedback.textContent = correct
        ? '✓ Correto! ' + (answer === 'homo' ? 'As duas letras são iguais.' : 'As duas letras são diferentes.')
        : '✗ Não foi dessa vez. ' + (answer === 'homo' ? 'As duas letras são iguais — isso é homozigoto.' : 'As duas letras são diferentes — isso é heterozigoto.');
      feedback.className = 'feedback show ' + (correct ? 'correct' : 'wrong');
    });
  });
});

// Ferramenta de leitura de laudo
const geneData = {
  mthfr: {
    gene: 'MTHFR', rs: 'rs1801133', genotipo: 'CT', tipo: 'Heterozigoto',
    interpretacao: 'pode estar associado a diferenças no metabolismo do folato, vitamina do complexo B importante para metilação.',
    cuidado: 'Não significa deficiência automática. Avalie com exames de homocisteína, B12 e orientação profissional.'
  },
  cyp1a2: {
    gene: 'CYP1A2', rs: 'rs762551', genotipo: 'AC', tipo: 'Heterozigoto',
    interpretacao: 'pode estar relacionado à velocidade de metabolismo da cafeína.',
    cuidado: 'A resposta real à cafeína também depende de dose, sono, estresse e sensibilidade individual.'
  },
  lct: {
    gene: 'LCT', rs: 'rs4988235', genotipo: 'GG', tipo: 'Homozigoto',
    interpretacao: 'pode estar associado à redução da persistência da lactase na vida adulta.',
    cuidado: 'Nem todo desconforto com leite é intolerância à lactose — outros fatores podem estar envolvidos.'
  },
  vdr: {
    gene: 'VDR', rs: 'rs2228570', genotipo: 'CT', tipo: 'Heterozigoto',
    interpretacao: 'pode ajudar a entender diferenças individuais na ação da vitamina D.',
    cuidado: 'O exame genético não substitui o exame de sangue de 25-hidroxivitamina D.'
  }
};

const geneSelect = document.getElementById('gene-select');
if (geneSelect) {
  geneSelect.addEventListener('change', () => {
    const out = document.getElementById('reader-output');
    const d = geneData[geneSelect.value];
    if (!d) { out.classList.remove('show'); return; }
    out.innerHTML =
      '<p><strong>Gene:</strong> ' + d.gene + '</p>' +
      '<p><strong>SNP:</strong> ' + d.rs + '</p>' +
      '<p><strong>Genótipo:</strong> ' + d.genotipo + ' (' + d.tipo + ')</p>' +
      '<p><strong>Interpretação:</strong> ' + d.interpretacao + '</p>' +
      '<p><strong>Cuidado:</strong> ' + d.cuidado + '</p>';
    out.classList.add('show');
  });
}
