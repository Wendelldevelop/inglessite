/* só links e descrições escritas por nós: nada foi copiado dos cursos.
   cursos de universidades, conferidos nas páginas oficiais em 28/12/2026.
   g: 'livre' = material aberto, sem conta | 'assistir' = grátis para assistir, certificado pago | 'talvez' = a plataforma pode cobrar */
const EDX = 'https://www.edx.org/learn/', MIT = 'https://ocw.mit.edu/courses/', COU = 'https://www.coursera.org/learn/';
const UNIVERSIDADES = {
  en: [
    { t: 'Conversational English Skills', q: 'Universidade Tsinghua, na edX', n: 1, d: 'Puxar conversa, ser educado e encerrar o papo.', h: '10 semanas, 2 a 4 horas por semana', g: 'assistir', ate: '27/02/2027', u: EDX + 'english/tsinghua-university-conversational-english-skills-sheng-huo-ying-yu-ting-shuo' },
    { t: 'American English Speech', q: 'Carnegie Mellon', n: 2, d: 'Os sons do inglês americano, para falar com clareza.', h: 'No seu ritmo', g: 'livre', u: 'https://oli.cmu.edu/courses/american-english-speech-open-free/' },
    { t: 'Upper-Intermediate English: Business and Modern Life', q: 'Politècnica de València, na edX', n: 2, d: 'Leitura, escuta e gramática para quem já se vira.', h: '4 semanas, 3 a 5 horas por semana', g: 'assistir', ate: '22/11/2027', u: EDX + 'english/universitat-politecnica-de-valencia-upper-intermediate-english-business-and-modern-life' },
    { t: 'IELTS Academic Test Preparation', q: 'Universidade de Queensland, na edX', n: 3, d: 'Preparação para a prova de inglês IELTS.', h: '8 semanas, 5 a 10 horas por semana', g: 'assistir', ate: '15/05/2027', u: EDX + 'test-prep/the-university-of-queensland-ielts-academic-test-preparation' },
    { t: 'English Grammar and Style', q: 'Universidade de Queensland, na edX', n: 3, d: 'Gramática para escrever melhor.', h: '8 semanas, 3 a 4 horas por semana', g: 'assistir', ate: '15/05/2027', u: EDX + 'grammar/the-university-of-queensland-english-grammar-and-style' },
    { t: 'Rhetoric: The Art of Persuasive Writing and Public Speaking', q: 'Harvard, na edX', n: 3, d: 'Não é aula de idioma: é para quem já entende inglês e quer convencer escrevendo e falando.', h: '8 semanas, 2 a 3 horas por semana', g: 'assistir', u: 'https://pll.harvard.edu/course/rhetoric-art-persuasive-writing-and-public-speaking' },
    { t: 'Writing in the Sciences', q: 'Stanford, na Coursera', n: 3, d: 'Escrever textos científicos em inglês claro.', h: '3 semanas, 10 horas por semana', g: 'talvez', u: COU + 'sciwrite' }],
  zh: [
    { t: 'Tsinghua Chinese: Start Talking with 1.3 Billion People', q: 'Universidade Tsinghua, na edX', n: 1, d: 'Chinês do dia a dia, com apoio da escrita em letras latinas.', h: '6 semanas, 2 a 3 horas por semana', g: 'assistir', ate: '27/02/2027', u: EDX + 'language/tsinghua-university-tsinghua-chinese-start-talking-with-1-3-billion-people' },
    { t: 'Chinese I', q: 'MIT OpenCourseWare', n: 1, d: 'O material do primeiro semestre: sons, tons e primeiros caracteres.', h: 'No seu ritmo', g: 'livre', u: MIT + '21g-101-chinese-i-regular-fall-2014/' },
    { t: 'Learning Chinese: A Foundation Course in Mandarin', q: 'MIT OpenCourseWare', n: 2, d: 'Livro completo e aberto, para estudar com calma.', h: 'No seu ritmo', g: 'livre', u: MIT + 'res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/' },
    { t: 'Chinese for Beginners', q: 'Universidade de Pequim, na Coursera', n: 1, d: 'Conversas curtas para quem começa do zero.', h: '2 semanas, 10 horas por semana', g: 'talvez', u: COU + 'learn-chinese' }],
  ko: [
    { t: 'Online King Sejong Institute', q: 'Instituto Rei Sejong, do governo da Coreia', n: 1, d: 'Cursos oficiais de coreano, do alfabeto em diante.', h: 'Vários níveis', g: 'livre', conta: 1, u: 'https://www.iksi.or.kr/lms/main/main.do' },
    { t: 'First Step Korean', q: 'Universidade Yonsei, na Coursera', n: 1, d: 'Alfabeto, cumprimentos e primeiras frases.', h: '2 semanas, 10 horas por semana', g: 'talvez', u: COU + 'learn-korean' }],
  fr: [
    { t: 'Français élémentaire 1', q: 'Universidade de Montréal, na edX', n: 1, d: 'Vídeos que seguem o dia a dia de três estudantes.', h: '5 semanas, 4 a 5 horas por semana', g: 'assistir', ate: '30/04/2027', u: EDX + 'language/universite-de-montreal-francais-elementaire-1' },
    { t: 'French I', q: 'MIT OpenCourseWare', n: 1, d: 'O programa do primeiro semestre de francês. O material é de 2004.', h: 'No seu ritmo', g: 'livre', u: MIT + '21g-301-french-i-fall-2004/' },
    { t: 'Étudier en France', q: 'École Polytechnique, na Coursera', n: 2, d: 'Francês intermediário, com aula toda em francês.', h: '5 semanas, 10 horas por semana', g: 'talvez', em: 'francês', u: COU + 'etudier-en-france' }],
  ja: [
    { t: 'Steps in Japanese for Beginners 1', q: 'Universidade Waseda, na edX', n: 1, d: 'Cumprimentar, se apresentar e pedir comida.', h: '5 semanas, 3 a 5 horas por semana', g: 'assistir', ate: '01/04/2027', u: EDX + 'japanese/waseda-university-steps-in-japanese-for-beginners1-part1' },
    { t: 'Japanese I', q: 'MIT OpenCourseWare', n: 1, d: 'O material do primeiro semestre, de 2019.', h: 'No seu ritmo', g: 'livre', u: MIT + '21g-501-japanese-i-fall-2019/' },
    { t: 'Japanese Pronunciation for Communication', q: 'Universidade Waseda, na edX', n: 2, d: 'Pronúncia e entonação, para quem já sabe o básico.', h: '5 semanas, 3 a 5 horas por semana', g: 'assistir', ate: '01/04/2027', u: EDX + 'japanese/waseda-university-japanese-pronunciation-for-communication' }],
  es: [
    { t: 'Basic Spanish 1: Getting Started', q: 'Politècnica de València, na edX', n: 1, d: 'Espanhol de conversa, com ler, escrever, ouvir e falar.', h: '7 semanas, 4 a 5 horas por semana', g: 'assistir', ate: '22/03/2027', u: EDX + 'language/universitat-politecnica-de-valencia-basic-spanish-1-getting-started' },
    { t: 'A travel by Spanish America', q: 'Universidad del Rosario, na edX', n: 1, d: 'Espanhol de viagem pela América Latina.', h: '4 semanas, 4 a 6 horas por semana', g: 'assistir', ate: '15/02/2027', u: EDX + 'spanish/universidad-del-rosario-a-travel-by-spanish-america-spanish-for-beginners' },
    { t: 'Basic Spanish 2: One Step Further', q: 'Politècnica de València, na edX', n: 2, d: 'Continuação do primeiro curso.', h: '4 semanas, 4 a 5 horas por semana', g: 'assistir', ate: '27/09/2027', u: EDX + 'spanish/universitat-politecnica-de-valencia-basic-spanish-2-one-step-further' },
    { t: 'Basic Spanish 3: Getting There', q: 'Politècnica de València, na edX', n: 2, d: 'Fecha a série básica.', h: '4 semanas, 3 a 4 horas por semana', g: 'assistir', ate: '01/02/2027', u: EDX + 'spanish/universitat-politecnica-de-valencia-basic-spanish-3-getting-there' },
    { t: 'Spanish I', q: 'MIT OpenCourseWare', n: 1, d: 'O programa do primeiro semestre. O material é de 2003.', h: 'No seu ritmo', g: 'livre', u: MIT + '21g-701-spanish-i-fall-2003/' }]
};
