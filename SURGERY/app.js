// ==============================================================================
// SURGERY MCQ ENGINE (4004 & DOATAP 1039)
// Platform: By Stergios Tselkos
// ==============================================================================

(function() {
  'use strict';

  // State
  let allQuestions = [];
  let filteredQuestions = [];
  let currentIndex = 0;
  let currentBank = 'bank_4004'; // 'bank_4004', 'bank_doatap', or 'bank_anatomia'
  let currentChapter = 'all';
  let searchTerm = '';
  let currentFilter = 'all'; // all, unanswered, wrong, starred

  // Dynamic Local Storage State per bank
  let userAnswers = {};
  let starredSet = new Set();

  function getStorageKeyAnswers() {
    return 'surgery_quiz_answers_' + currentBank;
  }

  function getStorageKeyStarred() {
    return 'surgery_quiz_starred_' + currentBank;
  }

  function loadUserAnswers() {
    try {
      const raw = localStorage.getItem(getStorageKeyAnswers());
      userAnswers = raw ? JSON.parse(raw) : {};
    } catch (e) {
      userAnswers = {};
    }
  }

  function loadStarred() {
    try {
      const rawStar = localStorage.getItem(getStorageKeyStarred());
      starredSet = rawStar ? new Set(JSON.parse(rawStar)) : new Set();
    } catch (e) {
      starredSet = new Set();
    }
  }

  function saveAnswers() {
    try {
      localStorage.setItem(getStorageKeyAnswers(), JSON.stringify(userAnswers));
    } catch (e) {}
  }

  function saveStarred() {
    try {
      localStorage.setItem(getStorageKeyStarred(), JSON.stringify(Array.from(starredSet)));
    } catch (e) {}
  }

  // DOM Elements
  const bankSelect = document.getElementById('bankSelect');
  const chapterSelect = document.getElementById('chapterSelect');
  const questionSelect = document.getElementById('questionSelect');

  const scoreVal = document.getElementById('scoreVal');
  const scorePct = document.getElementById('scorePct');
  const totalCountVal = document.getElementById('totalCountVal');
  const resetScoreBtn = document.getElementById('resetScoreBtn');
  const progressFill = document.getElementById('progressFill');

  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');

  const qBankBadge = document.getElementById('qBankBadge');
  const qNumberBadge = document.getElementById('qNumberBadge');
  const qChapterBadge = document.getElementById('qChapterBadge');
  const starBtn = document.getElementById('starBtn');
  const questionStem = document.getElementById('questionStem');
  const optionsList = document.getElementById('optionsList');

  const feedbackBox = document.getElementById('feedbackBox');
  const feedbackIcon = document.getElementById('feedbackIcon');
  const feedbackTitle = document.getElementById('feedbackTitle');
  const feedbackText = document.getElementById('feedbackText');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const randomBtn = document.getElementById('randomBtn');
  const prevBtnBottom = document.getElementById('prevBtnBottom');
  const nextBtnBottom = document.getElementById('nextBtnBottom');
  const randomBtnBottom = document.getElementById('randomBtnBottom');
  const jumpInput = document.getElementById('jumpInput');

  // Initialize
  function init() {
    // Check URL parameters for bank selection
    const urlParams = new URLSearchParams(window.location.search);
    const bankParam = urlParams.get('bank');
    if (bankParam && (bankParam === 'bank_4004' || bankParam === 'bank_doatap' || bankParam === 'bank_anatomia' || bankParam === 'anatomia')) {
      currentBank = (bankParam === 'anatomia') ? 'bank_anatomia' : bankParam;
    }
    if (bankSelect) {
      bankSelect.value = currentBank;
    }

    loadBankData();
    loadUserAnswers();
    loadStarred();
    populateChapters();
    bindEvents();
    applyFilters();

    // Check URL parameters for direct question jump
    const targetQId = urlParams.get('qId') || urlParams.get('id');
    if (targetQId) {
      const qNum = parseInt(targetQId, 10);
      if (!isNaN(qNum)) {
        jumpToQuestionId(qNum);
      }
    }
  }

  function loadBankData() {
    if (currentBank === 'bank_4004') {
      const source = (typeof SURGERY_QUESTIONS !== 'undefined' && Array.isArray(SURGERY_QUESTIONS)) ? SURGERY_QUESTIONS :
                     (typeof surgeryQuestions !== 'undefined' && Array.isArray(surgeryQuestions)) ? surgeryQuestions :
                     (typeof window !== 'undefined' && Array.isArray(window.SURGERY_QUESTIONS)) ? window.SURGERY_QUESTIONS :
                     (typeof window !== 'undefined' && Array.isArray(window.surgeryQuestions)) ? window.surgeryQuestions : [];
      allQuestions = source;
    } else if (currentBank === 'bank_doatap') {
      const source = (typeof xeirourgikiDoatap !== 'undefined' && Array.isArray(xeirourgikiDoatap)) ? xeirourgikiDoatap :
                     (typeof window !== 'undefined' && Array.isArray(window.xeirourgikiDoatap)) ? window.xeirourgikiDoatap : [];
      allQuestions = source;
    } else if (currentBank === 'bank_anatomia') {
      const source = (typeof anatomiaQuestions !== 'undefined' && Array.isArray(anatomiaQuestions)) ? anatomiaQuestions :
                     (typeof anatomiaDoatap !== 'undefined' && Array.isArray(anatomiaDoatap)) ? anatomiaDoatap :
                     (typeof window !== 'undefined' && Array.isArray(window.anatomiaQuestions)) ? window.anatomiaQuestions :
                     (typeof window !== 'undefined' && Array.isArray(window.anatomiaDoatap)) ? window.anatomiaDoatap : [];
      allQuestions = source;
    }
  }

  function populateChapters() {
    chapterSelect.innerHTML = '';
    
    if (currentBank === 'bank_4004') {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = 'Όλα τα Κεφάλαια (1 - 4004)';
      chapterSelect.appendChild(defaultOpt);

      if (typeof SURGERY_CHAPTERS !== 'undefined') {
        SURGERY_CHAPTERS.forEach(ch => {
          const opt = document.createElement('option');
          opt.value = ch.id;
          opt.textContent = `Κεφάλαιο ${ch.id}: ${ch.title} (Ερ. ${ch.qStart} - ${ch.qEnd})`;
          chapterSelect.appendChild(opt);
        });
      }
    } else if (currentBank === 'bank_doatap') {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = `Όλα τα Κεφάλαια (1 - ${allQuestions.length})`;
      chapterSelect.appendChild(defaultOpt);

      if (typeof DOATAP_CHAPTERS !== 'undefined') {
        DOATAP_CHAPTERS.forEach(ch => {
          const opt = document.createElement('option');
          opt.value = ch.id;
          opt.textContent = `Κεφάλαιο ${ch.id}: ${ch.title} (${ch.count} Ερωτήσεις)`;
          chapterSelect.appendChild(opt);
        });
      }
    } else if (currentBank === 'bank_anatomia') {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = `Όλα τα Συστήματα (1 - ${allQuestions.length})`;
      chapterSelect.appendChild(defaultOpt);

      if (typeof ANATOMIA_CHAPTERS !== 'undefined') {
        ANATOMIA_CHAPTERS.forEach(ch => {
          const opt = document.createElement('option');
          opt.value = ch.id;
          opt.textContent = `${ch.title} (${ch.count} Ερωτήσεις)`;
          chapterSelect.appendChild(opt);
        });
      }
    }
    
    chapterSelect.value = 'all';
    currentChapter = 'all';
  }

  function populateQuestionSelect() {
    questionSelect.innerHTML = '';
    
    if (filteredQuestions.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Δεν υπάρχουν διαθέσιμες ερωτήσεις';
      questionSelect.appendChild(opt);
      questionSelect.disabled = true;
      return;
    }

    questionSelect.disabled = false;
    filteredQuestions.forEach((q) => {
      const opt = document.createElement('option');
      opt.value = q.id;
      // Short preview of question text
      let preview = q.question.replace(/\s+/g, ' ').trim();
      if (preview.length > 70) preview = preview.substring(0, 68) + '...';
      const prefix = (currentBank === 'bank_doatap') ? 'ΔΟΑΤΑΠ #' : (currentBank === 'bank_anatomia' ? 'ΑΝΑΤΟΜΙΑ #' : '#');
      opt.textContent = `${prefix}${q.id}: ${preview}`;
      questionSelect.appendChild(opt);
    });

    // Sync selected question in dropdown
    if (filteredQuestions[currentIndex]) {
      questionSelect.value = filteredQuestions[currentIndex].id;
    }
  }

  function bindEvents() {
    // 1. Bank Change
    bankSelect.addEventListener('change', (e) => {
      currentBank = e.target.value;
      loadBankData();
      loadUserAnswers();
      loadStarred();
      populateChapters();
      currentIndex = 0;
      applyFilters();
    });

    // 2. Chapter Change
    chapterSelect.addEventListener('change', (e) => {
      currentChapter = e.target.value;
      applyFilters();
    });

    // 3. Question Change (Bar 3)
    questionSelect.addEventListener('change', (e) => {
      const qid = parseInt(e.target.value, 10);
      if (!isNaN(qid)) {
        const foundIdx = filteredQuestions.findIndex(q => q.id === qid);
        if (foundIdx !== -1) {
          currentIndex = foundIdx;
          renderCurrentQuestion();
        }
      }
    });

    // Status Filter Buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        applyFilters();
      });
    });

    // Search Input
    let searchDebounce = null;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        searchTerm = e.target.value.trim().toLowerCase();
        applyFilters();
      }, 200);
    });

    // Navigation buttons
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));
    randomBtn.addEventListener('click', goToRandom);
    if (prevBtnBottom) prevBtnBottom.addEventListener('click', () => navigate(-1));
    if (nextBtnBottom) nextBtnBottom.addEventListener('click', () => navigate(1));
    if (randomBtnBottom) randomBtnBottom.addEventListener('click', goToRandom);
    if (localStorage.getItem('surgery_hide_citations') === '1') {
      document.body.classList.add('hide-citations');
    }

    // Jump Input
    jumpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = parseInt(jumpInput.value, 10);
        if (!isNaN(val)) {
          jumpToQuestionId(val);
          jumpInput.value = '';
        }
      }
    });

    starBtn.addEventListener('click', toggleCurrentStarred);

    // Reset Score Button
    if (resetScoreBtn) {
      resetScoreBtn.addEventListener('click', resetSurgeryScore);
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

      if (e.key === 'ArrowLeft') {
        navigate(-1);
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        navigate(1);
      } else if (e.key.toLowerCase() === 's') {
        toggleCurrentStarred();
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const optIdx = parseInt(e.key, 10) - 1;
        selectOption(optIdx);
      } else {
        const char = e.key.toUpperCase();
        const letterMap = { 'A': 0, 'Α': 0, 'B': 1, 'Β': 1, 'C': 2, 'Γ': 2, 'D': 3, 'Δ': 3, 'E': 4, 'Ε': 4 };
        if (char in letterMap) {
          selectOption(letterMap[char]);
        }
      }
    });
  }

  function resetSurgeryScore() {
    const bankName = (bankSelect && bankSelect.options[bankSelect.selectedIndex]) ? bankSelect.options[bankSelect.selectedIndex].textContent : 'Χειρουργική';
    if (confirm(`Θέλετε να μηδενίσετε όλες τις απαντήσεις και το σκορ στη ${bankName};`)) {
      userAnswers = {};
      try {
        localStorage.removeItem(getStorageKeyAnswers());
      } catch (e) {}
      saveAnswers();
      renderCurrentQuestion();
      updateStats();
      applyFilters();
    }
  }

  // Clear / Retry current question selection
  window.retryCurrentQuestion = function() {
    if (filteredQuestions.length === 0) return;
    const q = filteredQuestions[currentIndex];
    if (userAnswers[q.id]) {
      delete userAnswers[q.id];
      saveAnswers();
      renderCurrentQuestion();
      updateStats();
    }
  };

  function applyFilters() {
    filteredQuestions = allQuestions.filter(q => {
      // Chapter filter
      if (currentChapter !== 'all') {
        if (q.chapterId !== parseInt(currentChapter, 10)) return false;
      }

      // Status filter
      const ans = userAnswers[q.id];
      if (currentFilter === 'unanswered' && ans) return false;
      if (currentFilter === 'wrong' && (!ans || ans.isCorrect)) return false;
      if (currentFilter === 'starred' && !starredSet.has(q.id)) return false;

      // Search term
      if (searchTerm) {
        const matchStem = q.question && q.question.toLowerCase().includes(searchTerm);
        const matchOpt = q.options && q.options.some(o => o.toLowerCase().includes(searchTerm));
        if (!matchStem && !matchOpt) return false;
      }

      return true;
    });

    currentIndex = 0;
    renderCurrentQuestion();
    populateQuestionSelect();
    updateStats();
  }

  function renderCurrentQuestion() {
    if (filteredQuestions.length === 0) {
      const bankLabels = {
        'bank_4004': '4004 Ερωτήσεις',
        'bank_doatap': 'Χειρουργική ΔΟΑΤΑΠ',
        'bank_anatomia': 'Ανατομία ΔΟΑΤΑΠ'
      };
      qBankBadge.textContent = bankLabels[currentBank] || 'Χειρουργική';
      qNumberBadge.textContent = '0 / 0';
      qChapterBadge.textContent = 'Δεν βρέθηκαν ερωτήσεις';
      questionStem.textContent = 'Δεν υπάρχει ερώτηση με τα επιλεγμένα κριτήρια ή φίλτρα.';
      optionsList.innerHTML = '';
      feedbackBox.className = 'feedback-box';
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      if (prevBtnBottom) prevBtnBottom.disabled = true;
      if (nextBtnBottom) nextBtnBottom.disabled = true;
      starBtn.classList.remove('starred');
      return;
    }

    const q = filteredQuestions[currentIndex];
    const totalInFilter = filteredQuestions.length;

    const bankLabels = {
        'bank_4004': '4004 Ερωτήσεις',
        'bank_doatap': 'Χειρουργική ΔΟΑΤΑΠ',
        'bank_anatomia': 'Ανατομία ΔΟΑΤΑΠ'
      };
      qBankBadge.textContent = bankLabels[currentBank] || 'Χειρουργική';
    
    // Question number badge with uncertain flag indicator
    let numberText = `Ερώτηση ${q.id} (Φίλτρο: ${currentIndex + 1} / ${totalInFilter})`;
    if (q.uncertain) {
      numberText += ` <span class="uncertain-badge" title="Απάντηση προς έλεγχο / αμφισβητούμενη"><i class="fa-solid fa-triangle-exclamation"></i> Προς Έλεγχο</span>`;
    }
    qNumberBadge.innerHTML = numberText;
    qChapterBadge.textContent = q.chapterTitle || `Κεφάλαιο ${q.chapterId}`;

    // Sync Question Dropdown
    if (questionSelect.value !== String(q.id)) {
      questionSelect.value = q.id;
    }

    // Sync Jump Input max
    jumpInput.max = allQuestions.length;

    // Star status
    if (starredSet.has(q.id)) {
      starBtn.classList.add('starred');
      starBtn.innerHTML = '<i class="fa-solid fa-star"></i>';
      starBtn.title = 'Αφαίρεση από τα Αγαπημένα';
    } else {
      starBtn.classList.remove('starred');
      starBtn.innerHTML = '<i class="fa-regular fa-star"></i>';
      starBtn.title = 'Προσθήκη στα Αγαπημένα';
    }

    questionStem.textContent = q.question;

    // Render options
    optionsList.innerHTML = '';
    const answerState = userAnswers[q.id];
    const hasAnswered = !!answerState;
    const optLetters = ['Α', 'Β', 'Γ', 'Δ', 'Ε'];

    const GREEK_UPPER_MAP = {
      'α': 'Α', 'ά': 'Ά', 'β': 'Β', 'γ': 'Γ', 'δ': 'Δ', 'ε': 'Ε', 'έ': 'Έ',
      'ζ': 'Ζ', 'η': 'Η', 'ή': 'Ή', 'θ': 'Θ', 'ι': 'Ι', 'ί': 'Ί', 'ϊ': 'Ϊ', 'ΐ': 'Ϊ',
      'κ': 'Κ', 'λ': 'Λ', 'μ': 'Μ', 'ν': 'Ν', 'ξ': 'Ξ', 'ο': 'Ο', 'ό': 'Ό',
      'π': 'Π', 'ρ': 'Ρ', 'σ': 'Σ', 'ς': 'Σ', 'τ': 'Τ', 'υ': 'Υ', 'ύ': 'Ύ', 'ϋ': 'Ϋ', 'ΰ': 'Ϋ',
      'φ': 'Φ', 'χ': 'Χ', 'ψ': 'Ψ', 'ω': 'Ω', 'ώ': 'Ώ'
    };

    function capitalizeFirstLetter(str) {
      if (!str) return '';
      str = str.trim();
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (/[a-zA-Z\u0370-\u03FF]/.test(ch)) {
          const up = GREEK_UPPER_MAP[ch] || ch.toUpperCase();
          return str.slice(0, i) + up + str.slice(i + 1);
        }
      }
      return str;
    }

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      if (hasAnswered) btn.classList.add('disabled');

      let cleanText = optText.replace(/^[Α-ΕA-E8Οo0-9]+[\.\)\:\-]\s*/, '').trim();
      cleanText = capitalizeFirstLetter(cleanText);

      const letterBox = document.createElement('div');
      letterBox.className = 'option-letter';
      letterBox.textContent = optLetters[idx] || (idx + 1);

      const textBox = document.createElement('div');
      textBox.className = 'option-text';
      textBox.textContent = cleanText;

      const iconBox = document.createElement('div');
      iconBox.className = 'option-status-icon';

      if (hasAnswered) {
        if (idx === q.correctAnswer) {
          btn.classList.add('correct');
          iconBox.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        } else if (idx === answerState.selectedIndex) {
          btn.classList.add('incorrect');
          iconBox.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
        }
      }

      btn.appendChild(letterBox);
      btn.appendChild(textBox);
      btn.appendChild(iconBox);

      btn.addEventListener('click', () => {
        selectOption(idx);
      });

      optionsList.appendChild(btn);
    });

    // Feedback Box
    if (hasAnswered) {
      const correctLetter = optLetters[q.correctAnswer] || 'Α';
      let correctOptText = (q.options && q.options[q.correctAnswer]) ? q.options[q.correctAnswer].replace(/^[Α-ΕA-E8δόo0-9]+[\.\)\:\-]\s*/i, '').trim() : '';
      if (correctOptText) {
        correctOptText = correctOptText.charAt(0).toUpperCase() + correctOptText.slice(1);
      }
      const answerSnippet = correctOptText ? ` — <em>${correctOptText}</em>` : '';

      // Format DOATAP / Anatomy Explanation if available
      let expHtml = '';
      let expArray = [];
      if (Array.isArray(q.explanation)) {
        expArray = q.explanation;
      } else if (typeof q.explanation === 'string' && q.explanation.trim()) {
        expArray = [{ type: 'text', text: q.explanation.trim() }];
      }
      if (expArray.length > 0) {
        expHtml += '<div class="doatap-explanation-container">';
        expArray.forEach(e => {
          if (!e) return;
          if (e.type === 'note' && e.text) {
            expHtml += `<div class="doatap-exp-note"><i class="fa-solid fa-clipboard-check"></i> <strong>Σημείωση / Τεκμηρίωση:</strong> ${e.text}</div>`;
          } else if (e.type === 'text' && e.text) {
            expHtml += `<div class="doatap-exp-text">${e.text}</div>`;
          } else if (e.type === 'link' && e.text) {
            expHtml += `<div class="doatap-exp-link"><a href="${e.text}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Πηγή / Βιβλιογραφία</a></div>`;
          } else if (e.type === 'image' && e.src) {
            expHtml += `<div class="doatap-exp-image"><img src="${e.src}" alt="${e.id || 'Εικόνα'}" loading="lazy"></div>`;
          }
        });
        expHtml += '</div>';
      }

      const retryBtn = `<button type="button" class="retry-q-btn" onclick="window.retryCurrentQuestion()"><i class="fa-solid fa-rotate-left"></i> ${answerState.isCorrect ? 'Επαναφορά Επιλογής' : 'Δοκιμή Ξανά'}</button>`;

      if (answerState.isCorrect) {
        feedbackBox.className = 'feedback-box correct';
        feedbackIcon.innerHTML = '';
        feedbackTitle.textContent = 'Σωστή Απάντηση!';
        feedbackText.innerHTML = `Επιλέξατε τη σωστή απάντηση <strong>(${correctLetter})</strong>${answerSnippet}.<br><div class="feedback-action-row">${retryBtn}</div>${expHtml}`;
      } else {
        feedbackBox.className = 'feedback-box incorrect';
        feedbackIcon.innerHTML = '';
        feedbackTitle.textContent = 'Λανθασμένη Επιλογή';
        feedbackText.innerHTML = `Η σωστή απάντηση είναι η <strong>(${correctLetter})</strong>${answerSnippet}.<br><div class="feedback-action-row">${retryBtn}</div>${expHtml}`;
      }
      tagCitationBlocks(feedbackText);
      normalizeExplanation(feedbackText);
    } else {
      feedbackBox.className = 'feedback-box';
      feedbackIcon.innerHTML = '';
      feedbackTitle.textContent = '';
      feedbackText.innerHTML = '';
    }

    // Navigation buttons state
    prevBtn.disabled = (currentIndex === 0);
    nextBtn.disabled = (currentIndex === filteredQuestions.length - 1);
    if (prevBtnBottom) prevBtnBottom.disabled = (currentIndex === 0);
    if (nextBtnBottom) nextBtnBottom.disabled = (currentIndex === filteredQuestions.length - 1);
  }

  const FIGURE_SOURCES = {
    'sabiston_fig39_10_necrolytic_migratory_erythema.png': 'FIG. 39.10 · p. 115 · 2022_Sabiston_21η - PART 3 of 5.pdf',
    'mayo_fig26_16_glucagonoma_erythema.png': 'Fig. 26.16 · p. 337 · Mayo Clinic Internal Medicine Board Review-12th-Edition.pdf',
    'secondary_hpt_pathogenesis_flowchart.png': 'FIG. 1 · p. 65 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'calciphylaxis_ischemic_skin_necrosis.png': 'FIG. 38.10 · Ch. 38 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'salt_and_pepper_skull_hyperparathyroidism.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'subtotal_parathyroidectomy_remnant_technique.png': 'Fig. 121.4 · Ch. 121 · 2014_Chassin s Operative Strategy - PART 3 of 3.pdf',
    'cervical_lymph_node_levels_diagram.png': 'Fig. 1.16 · p. 27 · 2022_Norhafiza_Mat_Lazim_Head.pdf',
    'necrotic_cervical_lymph_node_ct.png': 'FIG. 4 · p. 120 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'cervical_lymphadenopathy_necrosis_ene.png': 'Fig. C9.1 · p. 173 · 2014_Introduction-to-Diagnostic-Radiology - PART 2 of 2.pdf',
    'fischer_fig25_20_neck_dissection_anatomy.png': 'Figure 25.20 · p. 291 · 2019_Fischer’s Mastery of Surgery - PART 1C of 2.pdf',
    'fischer_fig25_9_cystic_level2_metastasis.png': 'Figure 25.9 · p. 279 · 2019_Fischer’s Mastery of Surgery - PART 1C of 2.pdf',
    'neck_mass_diagnostic_algorithm_cameron.png': 'FIG. 1 · p. 116 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'solitary_neck_mass_differential_wheel.png': 'FIG. 3 · p. 117 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'cystic_metastatic_lymph_node_level2_ct.png': 'FIG. 4A · p. 120 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'secondary_carcinoma_cervical_nodes_das.png': 'Fig. 26.6 · p. 44 · 2026_Clinical-Surgery-by-s-Das - PART 2 of 2.pdf',
    'primary_hpt_symptoms_table_fischer.png': 'TABLE 40.1 · p. 358 · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'parathyroid_sestamibi_adenoma_scan.png': 'FIG. 16.6 · Ch. 16 · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'hyperparathyroidism_pepper_pot_skull_xray.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'hyperparathyroidism_mindmap_summary.png': 'Map 5.7 · p. 107-108 (94-95) · mind-maps-for-medical-students-2nd-edition.pdf',
    'davidson_fig20_4_scintigraphy_patterns.png': 'Fig. 20.4 · p. 66 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'davidson_table20_6_causes_frequency.png': 'Table 20.6 · p. 64 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'huether_fig18_5_common_causes_hyperthyroidism.png': 'FIGURE 18-5 · p. 78 · 2012_PART 2 Understanding-Pathophysiology-Sue-Huether.pdf',
    'cameron_fig2_i123_graves_vs_adenoma.png': 'FIG. 2 · p. 40 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'davis_fig66_7_testicular_cancer_mass.png': 'FIGURE 66.7 · p. 299 · 2020_Davis-Advantage - PART 8 of 9.pdf',
    'davidson_table20_6_extrathyroidal_causes.png': 'Table 20.6 · p. 64 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'clinical_exam_fig10_2_thyroid_anatomy.png': 'Figure 10.2 · p. 310 · 2010_Clinical Examination - PART 2 of 3.pdf',
    'fischer_fig38_2_thyroid_anatomy_relations.png': 'Figure 38.2 · p. 266 · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'davidson_fig20_8_transient_thyroiditis_curve.png': 'Fig. 20.8 · p. 75 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'huether_fig18_7_evaluation_hyperthyroidism.png': 'FIGURE 18-7 · p. 79 · 2012_PART 2 Understanding-Pathophysiology-Sue-Huether.pdf',
    'alexander_fig16_2_thyroid_cross_section.png': 'FIG. 16.2 · p. 148 · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'alexander_fig16_7_safe_thyroid_principles.png': 'FIG. 16.7 · p. 159 · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'sabiston_thyroid_nodule_sonographic_patterns_ata_risk.png': 'FIG. 37.15 · p. 196 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_multinodular_goiter_ct_gross_pathology.png': 'FIG. 37.13 · p. 194 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'apth_thyroid_ultrasound_patterns_malignancy_risk.png': 'Εικ. 36.3 · p. 183 (816) · 2017_ΑΠΘ Γενική Χειρουργική - PART 3 of 3.pdf',
    'cmdt_2025_clinical_evaluation_thyroid_nodules_table.png': 'Table 28-6 · p. 126 (1114) · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'davidsons_malignant_thyroid_tumours_table.png': 'Box 20.17 · p. 78 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'davidsons_malignant_thyroid_tumours_frequency_table.png': 'Box 20.17 · p. 78 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'sabiston_fap_gardner_extraintestinal_manifestations.png': 'TABLE 52.7 · p. 311 (1369) · 2022_Sabiston_21η - PART 2A of 2.pdf',
    'sabiston_papillary_thyroid_cancer_histology.png': 'FIG. 37.18 · p. 202 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_anaplastic_thyroid_cancer_histology.png': 'FIG. 37.27 · p. 212 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt_2025_thyroid_cancer_characteristics_table.png': 'Table 28-7 · p. 129 (1117) · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'apth_bethesda_system_fnab_table.png': 'Πίνακας 36.4 · p. 184 (817) · 2017_ΑΠΘ Γενική Χειρουργική - PART 3 of 3.pdf',
    'apth_bethesda_fnab_system_table.png': 'Πίνακας 36.4 · p. 184 (817) · 2017_ΑΠΘ Γενική Χειρουργική - PART 3 of 3.pdf',
    'sabiston_follicular_hurthle_cell_cancer_histology.png': 'FIG. 37.20 · p. 204 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt_2025_causes_of_secondary_hypertension_table.png': 'Table 13-2 · p. 127 (433) · Current Medical Diagnosis and Treatment 2025_part04.pdf',
    'sabiston_primary_aldosteronism_management_algorithm.png': 'FIG. 40.9 · p. 279 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'davis_advantage_pheochromocytoma_illustration.png': 'FIGURE 42.3 · p. 329 · 2020_Davis-Advantage - PART 5 of 9.pdf',
    'fischers_renal_artery_stenosis_atrophy_figure.png': 'Figure 180.9 · p. 289 · 2019_Fischer’s Mastery of Surgery part 3 - PART 1 of 6.pdf',
    'sabiston_pheochromocytoma_anatomic_imaging_mri_t2_ct.png': 'FIG. 40.16 · p. 288 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_pheochromocytoma_functional_mibg_scan.png': 'FIG. 40.17 · p. 289 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_pheochromocytoma_mri_t2_hyperintensity_ct.png': 'FIG. 1 · p. 19 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'davidsons_large_left_adrenal_pheochromocytoma_ct.png': 'Fig. 20.23 · p. 106 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'modified_radical_neck_dissection_technique.png': 'Fig. 25.7 · p. 268 · 2019_Fischer’s Mastery of Surgery - PART 1C of 2.pdf',
    'fischer_fig197_2a_carotid_body_tumor_axial_ct.png': 'Figure 197.2 · p. 101 (6689) · 2019_Fischer’s Mastery of Surgery part 3 - PART 3 of 6.pdf',
    'fischer_fig197_3a_carotid_body_tumor_mri.png': 'Figure 197.3 · p. 101 (6689) · 2019_Fischer’s Mastery of Surgery part 3 - PART 3 of 6.pdf',
    'sabiston_fig37_10b_ct_locally_advanced_thyroid_cancer.png': 'FIG. 37.10 B · p. 186 (883) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_13a_ct_multinodular_goitre_tracheal_displacement.png': 'FIG. 37.13 A · p. 194 (891) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'lazim_fig1_6_xray_lateral_neck_thyroid_mass.png': 'Fig. 1.6 · p. 21 (6) · 2022_Norhafiza_Mat_Lazim_Head.pdf',
    'pkg5_q2916_4.png': "Wikimedia Commons · Bojunga et al. 2012 ARFI papillary thyroid carcinoma.png",
    'pkg5_q2917_1.png': "Fig. 160b · p. 286 · 2011_Rapid Review of Radiology.pdf",
    'pkg5_q2917_2.png': "Wikimedia Commons · Ga-68-Trivehexin Parathyroid Adenoma Compared to Tc-99m-Sestamibi EJNMMI 20",
    'pkg5_q2918_1.png': "Wikimedia Commons · Parathyroid subtraction.jpg",
    'pkg5_q2918_2.png': "Wikimedia Commons · Ultrasound of parathyroid ademomas 0602085657015.jpg",
    'pkg5_q2918_3.png': "Wikimedia Commons · CT, ultrasonography, SPECT and scintigraphy of intra-thyroid parathyroid ad",
    'pkg5_q2919_1.png': "FIG. 37.9 · p. 186 (883) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2919_2.png': "Wikimedia Commons · Ultrasound of thyroid showing right lower pole cyst and a calcified nodule.",
    'pkg5_q2919_3.png': "FIG. 37.17 · p. 199 (896) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2919_4.png': "FIG. 37.29 · p. 215 (912) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2920_1.png': "Wikimedia Commons · Hashimoto Thyroiditis.jpg",
    'pkg5_q2920_2.png': "Wikimedia Commons · Hashimoto thyroiditis -- intermed mag.jpg",
    'pkg5_q2920_3.png': "FIG. 37.10 A · p. 186 (883) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2920_4.png': "Wikimedia Commons · Follicular Adenoma of the Thyroid Gland (Gross)",
    'pkg5_q2921_1.png': "Wikimedia Commons · CT and ultrasound of thyroid colloid nodule.jpg",
    'pkg5_q2921_2.png': "Wikimedia Commons · Cytology of benign follicular epithelial cells.jpg",
    'pkg5_q2921_3.png': "FIG. 2 · p. 31 (839) · 2023_Cameron_14η - PART 3 of 4.pdf",
    'pkg5_q2921_4.png': "FIG. 37.33 · p. 217 (914) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2922_1.png': "Wikimedia Commons · Osteolytic Lesions.jpg",
    'pkg5_q2922_2.png': "Wikimedia Commons · Paget's disease of Right Hip Bone.jpg",
    'pkg5_q2922_3.png': "Wikimedia Commons · Nephrocalcinosis, annular.jpg",
    'pkg5_q2922_4.png': "Wikimedia Commons · Parathyreoidea Adenom I.jpg",
    'pkg5_q2923_1.png': "Wikimedia Commons · Metastatic medullary thyroid carcinoma 1.jpg",
    'pkg5_q2923_2.png': "Wikimedia Commons · Medulaeres SD-Ca mit Verkalkungen.jpg",
    'pkg5_q2923_3.png': "Wikimedia Commons · DOTATATE vs FDG PET.png",
    'pkg5_q2923_4.png': "Wikimedia Commons · Neck dissection1.jpg",
    'pkg5_q2924_1.png': "Wikimedia Commons · Adenoid cystic carcinoma Case 172 (5600775059).jpg",
    'pkg5_q2924_2.png': "Wikimedia Commons · Thyroid nodule ultrasound (microcalcifications)",
    'pkg5_q2924_3.png': "Wikimedia Commons · Coronal MRI showing right parotid adenoid cystic carcinoma with perineural spread of tumor.jpg",
    'pkg5_q2924_4.png': "FIG. 38.3 · p. 226 (923) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2925_1.png': "Wikimedia Commons · Subacute thyroiditis - intermed mag.jpg",
    'pkg5_q2925_2.png': "Wikimedia Commons · Subacute thyroiditis color Doppler ultrasound",
    'pkg5_q2925_3.png': "Wikimedia Commons · Thyroid scintigraphy comparison (Graves, MNG, toxic adenoma, thyroiditis)",
    'pkg5_q2925_4.png': "Wikimedia Commons · Deep neck abscess coronal CT",
    'pkg5_q2926_1.png': "Wikimedia Commons · Troussau's Sign of Latent Tetany.jpg",
    'pkg5_q2926_2.png': "Wikimedia Commons · Combined hyperkalemia and hypocalcemia.png",
    'pkg5_q2926_3.png': "Wikimedia Commons · Laryngospasm2021.png",
    'pkg5_q2926_4.png': "FIG. 37.32 · p. 216 (913) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2927_1.png': "FIG. 37.19 · p. 203 (900) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2927_2.png': "Wikimedia Commons · Ultrasound invasive ductal carcinoma axillary lymph node 0517134746921.jpg",
    'pkg5_q2927_3.png': "Wikimedia Commons · RectalCancerStagingInPETCT+arrow.jpg",
    'pkg5_q2927_4.png': "FIG. 31.14 · p. 19 (717) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2928_1.png': "Wikimedia Commons · Ultrasound of parathyroid ademomas 0602085852843.jpg (Color Doppler)",
    'pkg5_q2928_2.png': "FIG. 38.9 · p. 235 (932) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2928_3.png': "Wikimedia Commons · Parathyroid Sestamibi SPECT-CT.jpg",
    'pkg5_q2928_4.png': "Wikimedia Commons (SVC/Brachiocephalic Venogram) + Sabiston FIG. 38.5 (p. 227 / 924)",
    'pkg5_q2929_1.png': "FIG. 5 · p. 122 (930) · 2023_Cameron_14η - PART 3 of 4.pdf",
    'pkg5_q2929_2.png': "FIG. 37.20 A · p. 204 (901) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2929_3.png': "FIG. 37.23 A · p. 206 (903) · 2022_Sabiston_21η - PART 1C of 2.pdf",
    'pkg5_q2929_4.png': "Wikimedia Commons · CT and ultrasonography of Hashimoto’s thyroiditis.jpg",
    'pkg5_q2930_1.png': "Wikimedia Commons · Fokale Schilddruesenautonomie 68W - NM Schilddruese.jpg",
    'pkg5_q2930_2.png': "Wikimedia Commons · Thyroid ultrasound 110322134324 1355390.jpg",
    'pkg5_q2930_3.png': "Wikimedia Commons · Goitre compressif sur la trachée (sagittal).jpg",
    'pkg5_q2930_4.png': "Wikimedia Commons · Rekurrens.png",
    'q2863_shpt_pathogenesis.png': "PubMed Central · PMC10104924 Fig. 1 (sHPT & FGF23)",
    'salt_and_pepper_skull_hyperparathyroidism.png': "PubMed Central · PMC12909286 Fig. 1 (Sagittal CT Salt-and-Pepper Skull in sHPT)",
    'cervical_lymphadenopathy_necrosis_ene.png': "PubMed Central · PMC4225953 Fig. 2 (Cervical Lymph Node US, Loss of Fatty Hilum)",
    'cystic_metastatic_lymph_node_level2_ct.png': "PubMed Central · PMC13612848 Fig. 6 (Cystic Metastatic Level II Cervical LN CT)",
    'q2866_phpt_skeletal_xray.png': "PubMed Central · PMC13802938 Fig. 1 (Hand X-ray Subperiosteal Resorption & Brown Tumor in pHPT)",
    'q2867_graves_scintigraphy.png': "PubMed Central · PMC13322744 Fig. 1 (99mTc-Pertechnetate Thyroid Scan in Graves' Disease)",
    'q2867_causes_incidence.png': "Wikimedia Commons · Causes of hyperthyroidism.png",
    'q2870_tirads_us.png': "PubMed Central · PMC13367467 Fig. 1 (Suspicious Thyroid Nodule US, ACR TI-RADS 5)",
    'q2870_nodule_workup.png': "PubMed Central · PMC13600963 Fig. 1 (Thyroid Nodule Diagnostic Workflow: US → US-FNA → Molecular)",
    'q2871_thyroid_ca_pie.png': "Wikimedia Commons · Pie chart of thyroid cancer types by incidence.png",
    'q2871_ptc_histopathology.png': "Wikimedia Commons · Papillary thyroid carcinoma - pi -- high mag.jpg",
    'q2873_ftc_histopathology.png': "Wikimedia Commons · Histopathology of follicular thyroid carcinoma.png",
    'q2878_carotid_body_doppler_angio.png': "PubMed Central · PMC13368760 Fig. 1 (Carotid Body Paraganglioma Doppler US, CT, DSA, MRI)",
    'q2879_graves_orbitopathy_mri.png': "PubMed Central · PMC13124395 Fig. 2 (Graves' Orbitopathy Orbital MRI)",
    'q2879_substernal_goiter_ct.png': "PubMed Central · PMC13719093 Fig. 1 (Substernal Goiter Tracheal Compression CT)",
    'q2879_graves_thyroid_inferno_us.png': "PubMed Central · PMC13671156 Fig. 1 (Graves' Disease Color Doppler Thyroid Inferno)",
    'q2880_graves_goiter_us.png': "PubMed Central · PMC13781381 Fig. 2 (Graves' Goiter Thyroid US)",
    'q2880_thyroid_doppler_goiter.png': "PubMed Central · PMC10758942 Fig. 1 (Graves' Color Doppler Hypervascularity)",
    'q2880_hyperfunctioning_scint_us.png': "PubMed Central · PMC13409719 Fig. 2 (Hyperfunctioning Nodules Scintigraphy & US)",
    'q2881_toxic_adenoma_scint.png': "PubMed Central · PMC11046320 Fig. 1 (Autonomous Toxic Nodule Scintigraphy)",
    'q2881_toxic_adenoma_us_scint.png': "PubMed Central · PMC12476553 Fig. 1 (Toxic Nodule US & 99mTc Scintigraphy)",
    'q2881_thyroid_nodule_ct_pet_us.png': "PubMed Central · PMC13247967 Fig. 1 (Thyroid Nodule CT, PET/CT & US)",
    'q2882_giant_substernal_mng_ct.png': "PubMed Central · PMC13747447 Fig. 1 (Giant Substernal Multinodular Goiter CT)",
    'q2882_tracheal_narrowing_ct.png': "PubMed Central · PMC13811076 Fig. 1 (Retrosternal Goiter Tracheal Narrowing CT)",
    'q2882_posterior_mediastinal_goiter_ct.png': "PubMed Central · PMC13264838 Fig. 2 (Sagittal CT Posterior Mediastinal Goiter)",
    'q2883_cystic_pheochromocytoma_ct.png': "PubMed Central · PMC13330606 Fig. 1 (Cystic Pheochromocytoma CT)",
    'q2883_adrenal_tumors_incidence.png': "Wikimedia Commons · Incidences and prognoses of adrenal tumors.png",
    'q2885_myeloma_skull_xray.png': "Wikimedia Commons · MMPlainSkull.png",
    'q2887_warthin_parotid_ct_us.png': "PubMed Central · PMC13382173 Fig. 1 (Parotid Warthin Tumor CT & Color Doppler US)",
    'q2888_parathyroid_sestamibi_pet.png': "Wikimedia Commons · Ga-68-Trivehexin Parathyroid Adenoma Compared to Tc-99m-Sestamibi EJNMMI 2024.png",
    'q2889_pituitary_macroadenoma_mri.png': "Wikimedia Commons · Coronal section of non-functioning pituitary adenoma.jpg",
    'q2890_fmd_renal_angiogram.png': "Wikimedia Commons · Fibr.jpg (Renal Artery Fibromuscular Dysplasia Angiogram)",
    'q2891_sestamibi_parathyroid.png': "PubMed Central · PMC4076066 Fig. 2 (Dual-Phase Tc-99m Sestamibi Parathyroid Adenoma Scan)",
    'q2891_parathyroid_adenoma_us.png': "Wikimedia Commons · Ultrasound of parathyroid ademomas 0602085719031.jpg",
    'q2891_phpt_brown_tumors_hands.png': "Wikimedia Commons · Brown tumours of the hands.jpg",
    'q2892_hpa_axis_cushing.png': "Wikimedia Commons · HPA-axis - Hypothalamus, Pituitary and Adrenal cortex Axis.svg",
    'q2893_graves_scintigraphy.png': "Wikimedia Commons · Thyroid scintigraphy.jpg (Normal, Graves, MNG, Toxic Adenoma, Thyroiditis)",
    'q2893_graves_doppler_us.png': "PubMed Central · PMC13178712 Fig. 2 (Graves' Disease Color Doppler Thyroid Inferno US)",
    'q2894_ptc_nodule_us.png': "Wikimedia Commons · Papillary Thyroid carcinoma Ultrasound 37F 20160010.jpg",
    'q2894_ptc_neck_ct.png': "Wikimedia Commons · Papillary thyroid carcinoma on CT, PET CT and ultrasonography.jpg",
    'q2894_ptc_histopathology.png': "Wikimedia Commons · Thyroid papillary carcinoma histopathology (4).jpg",
    'q2894_ptc_lymph_node_us.png': "PubMed Central · PMC13313757 Fig. 1 (PTC & Metastatic Cervical Lymph Node US)",
    'q2895_thyroid_nodule_us.png': "Wikimedia Commons · Thyroid ultrasound 110322134324 1347140.jpg",
    'q2896_hyperthyroidism_diagnosis.png': "PubMed Central · PMC13615296 Fig. 2 (Hyperthyroidism Diagnostic Algorithm)",
    'q2896_graves_exophthalmos.png': "Wikimedia Commons · Proptosis and lid retraction from Graves' Disease.jpg",
    'q2896_graves_scintigraphy.png': "PubMed Central · PMC12210679 Fig. 1 (Tc-99m Pertechnetate Graves' Disease Scan)",
    'q2897_toxic_adenoma_scintigraphy.png': "PubMed Central · PMC10547644 Fig. 2 (Toxic Thyroid Adenoma US & Scintigraphy)",
    'q2897_multinodular_goiter_ct.png': "PubMed Central · PMC13773634 Fig. 1 (Substernal Multinodular Goiter CT & CXR)",
    'q2897_hyperthyroidism_mechanisms.png': "PubMed Central · PMC13615296 Fig. 3 (Pathophysiological Mechanisms of Hyperthyroidism)",
    'q2898_hashimoto_gross_specimen.png': "PubMed Central · PMC13411341 Fig. 1 (Hashimoto Goiter Clinical, Gross & Histology)",
    'q2899_mtc_c_cell_histology.png': "Wikimedia Commons · Medullary thyroid carcinoma - low mag.jpg",
    'q2899_calcium_calcitonin_balance.png': "Wikimedia Commons · Calcium balance 2.jpg (Calcitonin, PTH & Vitamin D3)",
    'q2902_advanced_thyroid_cancer_ct.png': "PubMed Central · PMC13747025 Fig. 1 (Advanced Thyroid Cancer with Tracheal Invasion CT & 3D)",
    'q2906_ckd_renal_ultrasound.png': "Wikimedia Commons · Ultrasonography of end-stage chronic kidney disease.jpg",
    'q2907_thyroid_nodule_calcifications_us.png': "Wikimedia Commons · Ultrasound of thyroid showing right lower pole cyst and a calcified nodule.jpg",
    'q2907_thyroid_fna_cytology.png': "PubMed Central · PMC13503071 Fig. 1 (Thyroid FNA Cytology & Histology)",
    'q2913_parathyroid_4dct.png': "PubMed Central · PMC13739947 Fig. 1 (Parathyroid Adenoma 4D-CT)",
    'snell_fig12_114_thyroglossal_cyst_and_fistula_pathway.png': 'Figure 12.114 · p. 97 · 2019_Snell’s Clinical Anatomy by Regions ( PDFDrive ) - PART 2C of 2.pdf',
    'fischer_fig26_2_thyroglossal_duct_cyst_clinical_photo.png': 'Figure 26.2 · p. 306 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1C of 2.pdf',
    'sabiston_fig37_1_thyroid_embryology_ectopic_masses.png': 'FIG. 37.1 · p. 178 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'fischer_fig26_12_cystic_hygroma_depiction.png': 'Figure 26.12 · p. 322 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1C of 2.pdf',
    'das_fig26_8_cystic_hygroma_translucency_examination.png': 'Fig. 26.8 · p. 45 · 2026_Clinical-Surgery-by-s-Das - PART 2 of 2.pdf',
    'sabiston_fig40_18b_carotid_sheath_paraganglioma_pet_ct.png': 'FIG. 40.18 · p. 143 · 2022_Sabiston_21η - PART 3 of 5.pdf',
    'davidsons_fig20_7b_graves_orbitopathy_transverse_ct.png': 'Fig. 20.7 · p. 74 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'rapid_review_radiology_case103b_graves_orbit_ct.png': 'Fig. · p. 16 · Rapid Review of Radiology 2nd edition 2026_part12.pdf',
    'sabiston_fig37_10a_substernal_goiter_tracheal_compression_ct.png': 'FIG. 37.10 · p. 186 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_i123_thyroid_scintigraphy_graves_vs_adenoma.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_11b_retrosternal_goiter_ct_compression.png': 'Fig. 20.11 · p. 77 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'sabiston_fig37_10a_substernal_goiter_ct_compression.png': 'FIG. 37.10 · p. 186 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig3_thyroid_ultrasound_goiter_heterogeneity.png': 'FIG. 3 · p. 36 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig2_i123_scintigraphy_graves_vs_adenoma.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig2_i123_scintigraphy_toxic_adenoma_vs_graves.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_4_technetium_scintigraphy_toxic_adenoma.png': 'Fig. 20.4 · p. 66 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'sabiston_fig37_10a_thyroid_nodule_axial_ct.png': 'FIG. 37.10 · p. 186 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_13a_multinodular_goiter_thoracic_inlet_ct.png': 'FIG. 37.13 · p. 194 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1_massive_nontoxic_multinodular_goiter_ct.png': 'FIG. 1 · p. 30 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_11b_retrosternal_goiter_tracheal_compression_ct.png': 'Fig. 20.11 · p. 77 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'davidsons_fig20_23_left_adrenal_pheochromocytoma_ct.png': 'Fig. 20.23 · p. 106 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'rapid_review_radiology_case75_adrenal_adenoma_chemical_shift_mri.png': 'Case 75 · p. 7 · Rapid Review of Radiology 2nd edition 2026_part08.pdf',
    'sabiston_fig40_16_adrenal_pheochromocytoma_ct_mri.png': 'FIG. 40.16 · p. 288 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_adrenal_carcinoma_ivc_mri.png': 'FIG. 2 · p. 3 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'sabiston_fig68_14cd_pituitary_macroadenoma_mri.png': 'FIG. 68.14 · p. 112 · 2022_Sabiston_21η - PART 2C of 2.pdf',
    'rapid_review_radiology_case121b_pituitary_macroadenoma_sagittal_mri.png': 'Fig. · p. 31 · Rapid Review of Radiology 2nd edition 2026_part13.pdf',
    'rapid_review_radiology_case113ab_enlarged_sella_pituitary_macroadenoma.png': 'Case 113a/b · Rapid Review of Radiology 2nd edition 2026.pdf',
    'rapid_review_radiology_case183eg_brown_tumor_pathologic_fracture.png': 'Case 183e/g · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'rapid_review_radiology_case179_whole_body_bone_scintigraphy.png': 'Fig. · p. 23 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'rapid_review_radiology_case184ab_sarcoidosis_thoracic_ct.png': 'Case 184a/b · p. 337 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'head_neck_surgery_fig19_13b_parapharyngeal_parotid_mri.png': 'Fig. 19.13 · p. 473 · 2022_Norhafiza_Mat_Lazim,_Zul_Izhar_Mohd_Ismail,_Baharudin_Abdullah_Head.pdf',
    'netter_digestive_part1_pleomorphic_adenoma_t2_mri.png': 'Fig. · p. 51 · 2017_The Netter Collection of Medical Illustrations_ Digestive System_ Part I - The Upper Digestive Tract ( PDFDrive ) - PART 2 of 3.pdf',
    'rapid_review_radiology_case110a_opg_mandible_parotid_region.png': 'Case 110a · Rapid Review of Radiology 2nd edition 2026.pdf',
    'rapid_review_radiology_case51_medullary_nephrocalcinosis_axr.png': 'Case 51 · p. 100 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'alexander_fig16_6_sestamibi_parathyroid_adenoma_hypercalcemia.png': 'FIG. 16.6 · p. 152 · 2023_Alexander s Care of the Patient in Surgery by Rothrock 17th Editi - PART 2 of 3.pdf',
    'oxford_handbook_fig13_2_men_syndromes_diagram.png': 'Fig. 13.2 · p. 324 · 2019_Oxford-Handbook-for-Medical-School-1st-Edition - PART 1 of 3.pdf',
    'rapid_review_radiology_case113b_pituitary_macroadenoma_mri.png': 'Fig. · p. 15 · Rapid Review of Radiology 2nd edition 2026_part13.pdf',
    'rapid_review_radiology_case126_spine_mri_neurofibromatosis.png': 'Case 126 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'rapid_review_radiology_case66d_renal_artery_stenosis_fmd_angiogram.png': 'Case 66d · Rapid Review of Radiology 2nd edition 2026.pdf',
    'cameron_fig5_renal_artery_stenting_aortic_ostium.png': 'FIG. 5 · p. 321 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'ultrasound_emergency_fig14_13_renal_doppler_resistive_index.png': 'Εικόνα 14.13 · p. 322 · 2022_Υπερηχογραφία Επείγουσας Ιατρικής και Εντατικής Θεραπείας.pdf',
    'sabiston_fig27_3_renal_artery_angiogram_stenosis.png': 'FIG. 27.3 · p. 304 · 2022_Sabiston_21η - PART 1B of 2.pdf',
    'davidsons_fig20_16_sestamibi_parathyroid_adenoma_scan.png': 'Fig. 20.16 · p. 94 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'sabiston_fig38_8_ultrasound_parathyroid_adenoma_neck.png': 'FIG. 38.8 · p. 234 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_4dct_parathyroid_adenoma_multiplanar.png': 'FIG. 2 · p. 60 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'rapid_review_radiology_case183d_pepper_pot_skull_hyperparathyroidism.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'sabiston_fig40_14_adrenocortical_carcinoma_ct.png': 'FIG. 40.14 · p. 285 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_adrenal_adenoma_mri_chemical_shift.png': 'FIG. 2 · p. 3 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'eus_atlas_fig21_9_adrenal_adenoma_cushing_ultrasound.png': 'Fig. 21.9 · p. 139 · 2011_Endoscopic ultrasound_ an introductory manual and atlas ( PDFDrive ) - PART 2 of 2.pdf',
    'principles_pharmacology_fig26_5b_hpa_adrenal_cushing_diagram.png': 'FIGURE 26-5 · p. 287 · 2012_PART 1B  Principles-of-Pharmacology-The-Pathophysiologic-Basis-of-Drug-Therapy.pdf',
    'rapid_review_radiology_case103_graves_orbitopathy_ct_mri.png': 'Case 103 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'davidsons_fig20_7b_graves_orbit_ct_extraocular_muscles.png': 'Fig. 20.7 · p. 74 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'cameron_fig2a_graves_diffuse_uptake_i123_scan.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig3_diffuse_thyroid_enlargement_ultrasound.png': 'FIG. 3 · p. 36 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig1_thyroid_nodule_ultrasound_patterns.png': 'FIG. 1 · p. 27 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'sabiston_fig37_23a_thyroid_mass_neck_ct_compression.png': 'FIG. 37.23 · p. 206 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt2025_table28_7_thyroid_cancer_histology_characteristics.png': 'Table 28–7 · p. 129 · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'mat_lazim_fig9_1_thyroid_cancer_lymph_node_ultrasound.png': 'Fig. 9.1 · p. 234 · 2022_Norhafiza_Mat_Lazim,_Zul_Izhar_Mohd_Ismail,_Baharudin_Abdullah_Head.pdf',
    'cameron_fig5_neck_mass_fna_ultrasound.png': 'FIG. 5 · p. 122 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig1_thyroid_nodule_sonographic_patterns.png': 'FIG. 1 · p. 27 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'auth_surgery_fig21_3_zenker_diverticulum_barium_swallow.png': 'Εικόνα 21.3 · p. 132 · 2017_ΑΠΘ Γενική Χειρουργική - 2η Έκδοση - PART 2 of 3.pdf',
    'huether_fig18_6_thyroid_dysfunction_clinical_features.png': 'FIGURE 18-6 · p. 78 · 2012_PART 2 Understanding-Pathophysiology-Fifth-Edition-Sue-Huether-pdf.pdf',
    'cameron_fig2a_i123_thyroid_scan_graves_diffuse_uptake.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'mindmap_med_students_map5_1_hyperthyroidism_features.png': 'Map 5.1 · p. 93-94 · mind-maps-for-medical-students-2nd-edition.pdf',
    'cameron_fig2_i123_scan_graves_vs_toxic_adenoma.png': 'FIG. 2 · p. 41 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'rapid_review_radiology_case33_multinodular_goitre_ct.png': 'Case 33a · p. 68 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'cmdt2025_table28_4_causes_of_thyrotoxicosis.png': 'Table 28–4 · p. 119 · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'cameron_fig3_hashimoto_ultrasound_heterogeneity.png': 'FIG. 3 · p. 36 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'rapid_review_radiology_case33_goitre_tracheal_compression_ct.png': 'Case 33a · p. 68 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'cameron_fig2_hashimoto_diffuse_goiter_gross.png': 'FIG. 2 · p. 35 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'oxford_guidelines_fig23_1_hypothyroidism_algorithm.png': 'Fig. 23.1 · p. 191 · 2023_Oxford-Clinical-Guidelines-Newly-Qualified-Doctor-Fisher-David-Wittner-Liora-Gill-Deborah-Z-Library - PART 1 of 3.pdf',
    'sabiston_fig37_25_mtc_calcitonin_immunohistochemistry.png': 'FIG. 37.25 · p. 209 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'guyton_fig80_12_calcium_pth_calcitonin_curve.png': 'Figure 80-12 · p. 268 · 2016_Guyton and Hall Textbook of Medical Physiology - PART 3 of 3.pdf',
    'cmdt2025_table28_7_thyroid_cancer_characteristics.png': 'Table 28-7 · p. 129 (1117) · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'sabiston_fig37_25_mtc_calcitonin_staining.png': 'FIG. 37.25 · p. 209 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_23_thyroid_mass_laryngeal_displacement_ct.png': 'FIG. 37.23 · p. 206 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_18_ptc_histology_tall_cell.png': 'FIG. 37.18 · p. 202 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1_ata_nodule_sonographic_patterns.png': 'FIG. 1 · p. 27 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'fischers_fig39_2_cervical_lymph_node_levels.png': 'Figure 39.2 · p. 320 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
    'sabiston_fig37_23_advanced_thyroid_cancer_ct.png': 'FIG. 37.23 · p. 206 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_acr_tirads_classification.png': 'ACR TI-RADS 2017 · Διάγραμμα Ταξινόμησης & Οδηγιών FNA',
    'fischers_fig40_2_ectopic_parathyroid_distribution.png': 'Figure 40.2 · p. 357 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
    'sabiston_table38_2_hyperparathyroidism_genetics.png': 'TABLE 38.2 · p. 230 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'rapid_review_radiology_fig183d_pepper_pot_skull_xray.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'rapid_review_radiology_fig183f_rib_erosions_cxr.png': 'Case 183f · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'alexander_fig16_6_sestamibi_parathyroid_adenoma.png': 'FIG. 16.6 · p. 152 · 2023_Alexander s Care of the Patient in Surgery by Rothrock 17th Editi - PART 2 of 3.pdf',
    'fischers_table40_1_signs_symptoms_phpt.png': 'TABLE 40.1 · p. 358 · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'us_critical_care_fig14_14_chronic_kidney_disease.png': 'Fig. 14.14 · Emergency & Critical Care Ultrasound',
    'cameron_fig2_calciphylaxis_skin_necrosis.png': 'FIG. 2 · p. 67 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'rapid_review_radiology_fig183a_hand_subperiosteal_resorption.png': 'Case 183a · p. 335 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'mind_maps_table_map5_7_hyperparathyroidism_labs.png': 'Map 5.7 · p. 107-108 (94-95) · mind-maps-for-medical-students-2nd-edition.pdf',
    'fischers_fig39_1_ultrasound_guided_fnab_technique.png': 'Figure 39.1 · p. 314 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
    'cameron_fig1_ata_thyroid_ultrasound_risk_patterns.png': 'FIG. 1 · p. 27 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'cameron_fig2_acr_tirads_classification_system.png': 'ACR TI-RADS 2017 · Διάγραμμα Ταξινόμησης & Οδηγιών FNA',
    'cameron_fig1_ct_substernal_multinodular_goiter.png': 'FIG. 1 · p. 30 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_4_scintigraphy_thyrotoxicosis_ddx.png': 'Fig. 20.4 · p. 66 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'cameron_fig1_thyrotoxicosis_algorithm_cameron.png': 'FIG. 1 · p. 40 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'cameron_fig3_ultrasound_thyroiditis_heterogeneity.png': 'FIG. 3 · p. 36 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_16_sestamibi_parathyroid_adenoma.png': 'Fig. 20.16 · p. 94 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'fischers_fig40_4_4dct_parathyroid_adenoma.png': 'Figure 40.4 · p. 367 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
    'rapid_review_radiology_fig183d_pepper_pot_skull.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'davidsons_fig25_8_dexa_bmd_tscore_hip.png': 'Fig. 25.8 · p. 41 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2B of 2.pdf',
    'sabiston_fig40_16_ct_adrenal_pheochromocytoma.png': 'FIG. 40.16 · p. 288 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1b_mri_pheochromocytoma_t2_hyperintense.png': 'FIG. 1 · p. 19 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'sabiston_fig40_17_mibg_scan_pheochromocytoma.png': 'FIG. 40.17 · p. 289 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'davidsons_fig24_31_myeloma_lytic_bone_lesions_skull_xray.png': 'Fig. 24.31 · p. 21 (1046) · 2014_Davidsons Principles - PART 2B of 2.pdf',
    'sabiston_fig41_7_pheochromocytoma_men2_ct.png': 'FIG. 41.7 · p. 313 (1009) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'das_fig26_5_situation_of_neck_swellings_diagram.png': 'Fig. 26.5 · p. 43 (365) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'das_fig3_63_cystic_hygroma_development_diagram.png': 'Fig. 3.63 · p. 55 (51) · 2011_Clinical Surgery by s Das - PART 1 of 4.pdf',
    'das_fig3_65_cystic_hygroma_neck_baby_photo.png': 'Fig. 3.65 · p. 57 (53) · 2011_Clinical Surgery by s Das - PART 1 of 4.pdf',
    'ultrasound_carotid_transverse_longitudinal_doppler.png': 'Εικ. 13.1 · p. 298 · 2022_Υπερηχογραφία Επείγουσας Ιατρικής.pdf',
    'ultrasound_thyroid_lobe_and_carotid_cross_section.png': 'Εικ. 13.1 · p. 298 · 2022_Υπερηχογραφία Επείγουσας Ιατρικής.pdf',
    'professional_guide_diseases_pituitary_adenoma_coronal_mri.png': 'MRI of the Pituitary · p. 144 · 2020_Professional-Guide-to-Diseases-11th-Ed - PART 3 of 4.pdf',
    'cameron_fig1c_submandibular_pleomorphic_adenoma_ct.png': 'FIG. 4C · p. 121 (929) · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'das_clinical_surgery_fig25_17_salivary_ultrasound.png': 'Fig. 25.17 · p. 40 (362) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'das_clinical_surgery_fig27_11_thyroid_nodule_swallowing_sign.png': 'Fig. 27.11 · p. 57 (379) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'das_fig27_26_cardinal_signs_primary_toxic_goitre.png': 'Fig. 27.26 · p. 62 (384) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'das_fig27_26_thyrotoxicosis_cardinal_signs.png': 'Fig. 27.26 · p. 62 (384) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'fischers_table42_1_secondary_hpt_differential.png': 'TABLE 42.1 · p. 2 (1634) · 2019_Fischer’s Mastery of Surgery - PART 1E of 2.pdf',
    'absite_review_table_ch13_thyroiditis_classification.png': 'Table IV · p. 198 (177) · 2023_Review of Surgery for ABSITE and Boards 3rd Ed.pdf',
    'sabiston_fig42_21_zenker_barium_swallow.png': 'FIG. 42.21 · p. 332 (1028) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_11_hashimoto_ultrasound.png': 'FIG. 37.11 · p. 188 (885) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_12_graves_extrathyroidal.png': 'FIG. 37.12 · p. 190 (887) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_box37_2_causes_hyperthyroidism.png': 'BOX 37.2 · p. 190 (887) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_17_thyroid_fnab_bethesda_cytology.png': 'FIG. 37.17 · p. 199 (896) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'robbins_fig24_10_hashimoto_pathogenesis.png': 'Fig. 24.10 · p. 198 (1079) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_11_hashimoto_histology.png': 'Fig. 24.11 · p. 198 (1079) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_12_granulomatous_thyroiditis.png': 'Fig. 24.12 · p. 199 (1080) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_19_papillary_thyroid_carcinoma.png': 'Fig. 24.19 · p. 207 (1088) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_20_follicular_thyroid_carcinoma.png': 'Fig. 24.20 · p. 209 (1090) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_21_follicular_capsular_invasion.png': 'Fig. 24.21 · p. 209 (1090) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig24_22_medullary_thyroid_carcinoma.png': 'Fig. 24.22 · p. 210 (1091) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig26_13_brown_tumor_rib.png': 'Fig. 26.13 · p. 300 (1181) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig26_14_renal_osteodystrophy_mechanisms.png': 'Fig. 26.14 · p. 301 (1182) · 2020_Robbins Pathology PART 3.pdf',
    'robbins_fig20_43_adpkd_bilateral_renal_parenchymal.png': 'Fig. 20.43 · p. 63 (943) · 2020_Robbins Pathology PART 3.pdf',
    'huether_fig17_12_thyroid_follicle_c_cells.png': 'FIGURE 17-12 · p. 60 (436) · 2012_Huether Pathophysiology PART 2.pdf',
    'cameron_fig5_us_fnab_needle_mass.png': 'FIG. 5 · p. 122 (930) · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'sabiston_fig38_8_us_parathyroid_adenoma.png': 'FIG. 38.8 · p. 931 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig38_8_us_left_parathyroid_adenoma.png': 'FIG. 38.8 · p. 931 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'fischer_fig40_4_4dct_parathyroid_adenoma.png': 'Figure 40.4 · p. 367 · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'rapid_review_radiology_183e_humerus_brown_tumours.png': 'Case 183e · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'cameron_fig3_ct_mediastinal_parathyroid_adenoma.png': 'FIG. 3 · p. 155 (963) · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'rapid_review_radiology_183h_sestamibi_parathyroid_adenoma.png': 'Case 183h · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'rapid_review_radiology_183g_clavicle_erosion.png': 'Case 183g · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'davidsons_fig20_11_ct_retrosternal_goitre_trachea.png': 'Fig. 20.11B · p. 77 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'sabiston_fig37_8_us_thyroid_gland.png': 'FIG. 37.8 · p. 185 (882) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_8_us_normal_thyroid.png': 'FIG. 37.8 · p. 185 (882) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1_ct_massive_retrosternal_goiter.png': 'FIG. 1 · p. 30 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'norhafiza_fig1_6_xray_lateral_neck_thyroid.png': 'Fig. 1.6 · p. 21 (6) · 2022_Norhafiza_Mat_Lazim_Head.pdf',
    'cameron_fig3_us_hashimoto_thyroiditis.png': 'FIG. 37.11 · p. 188 (885) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_13a_ct_goiter_tracheal_displacement.png': 'FIG. 37.13A · p. 194 (891) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'davidsons_fig20_4_scintigraphy_thyroiditis_ddx.png': 'Fig. 20.4 · p. 66 (742) · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'robbins_fig26_12_dissecting_osteitis_hpt.png': 'Fig. 26.12 · p. 300 (1181) · 2020_Robbins Pathology PART 3.pdf',
    'sabiston_fig41_3_parathyroid_adenoma_hyperplasia.png': 'FIG. 41.3 · p. 304 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig3_parathyroid_anatomy.png': 'FIG. 3 · p. 49 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'alexander_fig16_3_parathyroid_adenoma_insitu.png': 'FIG. 16.3 · p. 149 (529) · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'robbins_fig24_25_parathyroid_adenoma_histology.png': 'Fig. 24.25 · p. 213 (1094) · 2020_Robbins Pathology PART 3.pdf',
    'trousseau_vs_hyperparathyroidism_diagram.png': 'Συγκριτικό Σχεδιάγραμμα · Σημείο Trousseau vs Πρωτοπαθής HPT',
    'sabiston_fig37_33_rln_injury_thyroidectomy.png': 'FIG. 37.33 · p. 217 (914) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'fischers_fig38_6_parathyroid_vessels_thyroidectomy.png': 'Figure 38.6 · p. 272 (1496) · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'norhafiza_fig9_7_ct_retrosternal_thyroid.png': 'Fig. 9.7 · p. 243 (234) · 2022_Norhafiza_Mat_Lazim_Head.pdf',
    'robbins_fig24_15_multinodular_goiter.png': 'Fig. 24.15 · p. 203 · 2020_Robbins Pathology PART 3.pdf'
  };

  function normalizeExplanation(container) {
    if (!container) return;
    const boxes = container.querySelectorAll('.doatap-exp-text');
    boxes.forEach(box => {
      // Enforce expl-card padding via setProperty('important')
      const isMob = window.innerWidth <= 600;
      box.querySelectorAll('.expl-card').forEach(card => {
        card.style.setProperty('padding', isMob ? '10px 10px' : '12px 14px', 'important');
        card.style.setProperty('margin-bottom', '10px', 'important');
      });

      // 1. Hide any HD Inspector / Zoom buttons inside .doatap-exp-text
      box.querySelectorAll('button').forEach(btn => {
        if (/Αναλυτικό Ζουμ|HD Inspector/i.test(btn.textContent || '') || btn.classList.contains('fig-zoom-btn')) {
          btn.style.setProperty('display', 'none', 'important');
        }
      });

      // Ensure onerror hides missing image containers & click opens zoom
      box.querySelectorAll('.notebook-img-container img, .fig-img-wrap img').forEach(img => {
        img.addEventListener('error', function () {
          const wrap = this.closest('.notebook-img-container, .fig-img-wrap');
          if (wrap) wrap.style.display = 'none';
        });
        if (!img.getAttribute('onclick')) {
          img.addEventListener('click', function () {
            if (typeof window.openMedZoom === 'function') window.openMedZoom(this);
          });
        }
        const wrap = img.closest('.notebook-img-container');
        if (wrap && !wrap.querySelector('.img-source-corner')) {
          const fname = (img.getAttribute('src') || '').split('/').pop().split('?')[0];
          if (FIGURE_SOURCES[fname]) {
            const srcTag = document.createElement('div');
            srcTag.className = 'img-source-corner';
            srcTag.textContent = FIGURE_SOURCES[fname];
            wrap.appendChild(srcTag);
          }
        }
      });

      // 2, 4, 5. Normalize paragraphs, lists, headings, fonts, spacing & alignment
      const allPs = Array.from(box.querySelectorAll('p'));
      let inBib = false;
      let prevListLevel = 0;
      let prevTextEndedColon = false;
      let prevWasNumbered = false;
      let firstVisibleSeen = false;

      // Track sibling groups for Section 3 (Bold consistency)
      // Key: stack of active groups by level; reset when level decreases or non-list p appears
      const levelGroups = {}; // level -> [p, ...]
      const completedGroups = [];
      const flushFromLevel = (minLvl) => {
        Object.keys(levelGroups).forEach(k => {
          const lvl = Number(k);
          if (lvl >= minLvl && levelGroups[k].length > 0) {
            completedGroups.push(levelGroups[k]);
            delete levelGroups[k];
          }
        });
      };

      allPs.forEach(p => {
        if (p.style.display === 'none' || p.classList.contains('blank')) return;

        // Monospace diagrams: do NOT change font-size, only line-height 1.15
        const ff = (p.style.fontFamily || '').toLowerCase();
        if (ff.includes('monospace') || ff.includes('courier') || p.querySelector('pre, code')) {
          p.style.setProperty('line-height', '1.15', 'important');
          flushFromLevel(1);
          prevListLevel = 0;
          prevTextEndedColon = false;
          prevWasNumbered = false;
          firstVisibleSeen = true;
          return;
        }

        const txt = (p.textContent || '').trim();
        const isFirst = !firstVisibleSeen;
        firstVisibleSeen = true;

        // Card titles with emoji
        if (p.classList.contains('nb-section-title')) {
          flushFromLevel(1);
          prevListLevel = 0;
          prevTextEndedColon = false;
          prevWasNumbered = false;
          inBib = txt.includes('📚') || /ΤΕΚΜΗΡΙΩΣΗ|ΒΙΒΛΙΟΓΡΑΦΙΑ/i.test(txt);
          p.style.setProperty('font-size', '1.1rem', 'important');
          p.style.setProperty('text-align', 'left', 'important');
          p.style.setProperty('margin', isFirst ? '0 0 4pt' : '10pt 0 4pt', 'important');
          return;
        }

        const padLeftMatch = (p.style.paddingLeft || '').match(/([\d.]+)pt/i);
        const padLeftPt = padLeftMatch ? parseFloat(padLeftMatch[1]) : 0;
        const textIndentPt = parseFloat((p.style.textIndent || '0').replace('pt', '')) || 0;
        const firstSpan = p.firstElementChild && p.firstElementChild.tagName === 'SPAN' ? p.firstElementChild : null;
        const sym = firstSpan ? (firstSpan.textContent || '').trim() : '';
        const symIsBullet = /^[•○▪–\-]$/.test(sym);
        const symIsNumOrLetter = /^(\d+\.|[α-ωΑ-Ωa-zA-Z]+\)|[ivxlcdm]+\))$/i.test(sym);
        const isListItem = (textIndentPt < 0 || padLeftPt >= 20) && (symIsBullet || symIsNumOrLetter);

        if (isListItem) {
          let level = 1;
          if (padLeftPt >= 60) level = 4;
          else if (padLeftPt >= 46) level = 3;
          else if (padLeftPt >= 33) level = 2;
          else level = 1;

          // Parent-child nesting guard: α) or ○ directly under ":" or numbered item
          const isSubSym = sym === '○' || /^[α-ωa-z]\)$/i.test(sym);
          if (isSubSym && (prevTextEndedColon || prevWasNumbered) && prevListLevel >= 1) {
            level = Math.min(4, Math.max(level, prevListLevel + 1));
          } else if (prevTextEndedColon && prevListLevel >= 1 && level <= prevListLevel) {
            level = Math.min(4, prevListLevel + 1);
          }

          flushFromLevel(level + 1);
          if (!levelGroups[level]) levelGroups[level] = [];
          levelGroups[level].push(p);

          const minW = symIsNumOrLetter ? 14 : 10;
          const indentPt = minW + 3;
          p.setAttribute('data-list-level', String(level));
          p.style.setProperty('--exp-indent', `${indentPt}pt`);
          p.style.setProperty('padding-left', `var(--exp-lvl${level})`, 'important');
          p.style.setProperty('text-indent', `-${indentPt}pt`, 'important');
          p.style.setProperty('text-align', 'left', 'important');
          p.style.setProperty('line-height', '1.45', 'important');
          p.style.setProperty('margin', '0 0 4pt', 'important');

          const origSizePt = parseFloat((p.style.fontSize || '12pt').replace('pt', '')) || 12;
          const targetSize = (inBib || origSizePt <= 10.5) ? '11pt' : '13pt';
          p.style.setProperty('font-size', targetSize, 'important');

          if (firstSpan) {
            firstSpan.style.setProperty('display', 'inline-block', 'important');
            firstSpan.style.setProperty('min-width', `${minW}pt`, 'important');
            firstSpan.style.setProperty('margin-right', '3pt', 'important');
            firstSpan.style.setProperty('text-indent', '0', 'important');
            if (sym === '○' || sym === '▪') {
              firstSpan.style.setProperty('font-size', '0.62em', 'important');
              firstSpan.style.setProperty('vertical-align', '0.15em', 'important');
            } else if (sym === '•') {
              firstSpan.style.setProperty('font-size', '0.85em', 'important');
            } else if (sym === '–' || sym === '-') {
              firstSpan.style.setProperty('font-size', '0.9em', 'important');
            } else if (symIsNumOrLetter) {
              firstSpan.style.setProperty('font-weight', '700', 'important');
            }
          }

          prevListLevel = level;
          prevTextEndedColon = txt.endsWith(':');
          prevWasNumbered = /^\d+\.$/.test(sym);
          return;
        }

        // Non-list paragraph
        flushFromLevel(1);
        prevListLevel = 0;
        prevWasNumbered = false;
        prevTextEndedColon = txt.endsWith(':');

        const origSizePt = parseFloat((p.style.fontSize || '12pt').replace('pt', '')) || 12;
        const isBold = p.style.fontWeight === 'bold' || parseInt(p.style.fontWeight || '400', 10) >= 600;

        if (isBold && origSizePt >= 12.5) {
          // Paragraph title (13pt bold -> 14pt)
          p.style.setProperty('font-size', '14pt', 'important');
          p.style.setProperty('margin', isFirst ? '0 0 4pt' : '10pt 0 4pt', 'important');
          p.style.setProperty('text-align', 'left', 'important');
        } else {
          // Normal text paragraph or bibliography paragraph
          const isCit = inBib || origSizePt <= 10.5 || p.classList.contains('surgery-citation-block');
          if (!isCit) p.setAttribute('data-exp-kind', 'text');
          p.style.setProperty('font-size', isCit ? '11pt' : '13pt', 'important');
          p.style.setProperty('line-height', '1.5', 'important');
          p.style.setProperty('margin', '0 0 7pt', 'important');
          p.style.setProperty('text-align', 'justify', 'important');
        }
      });
      flushFromLevel(1);

      // 4b. Wrap 💡 CLINICAL PEARL section in .surgery-pearl-box (yellow bg + slightly bolder text)
      const pearlEls = [];
      let inPearl = false;
      Array.from(box.querySelectorAll('p')).forEach(p => {
        const txt = (p.textContent || '').trim();
        if (p.classList.contains('nb-section-title')) {
          inPearl = txt.includes('💡') || /CLINICAL PEARL/i.test(txt);
          if (inPearl) pearlEls.push(p);
          return;
        }
        if (inPearl) pearlEls.push(p);
      });
      if (pearlEls.length > 0 && !pearlEls[0].closest('.surgery-pearl-box')) {
        const pearlDiv = document.createElement('div');
        pearlDiv.className = 'surgery-pearl-box';
        pearlEls[0].parentNode.insertBefore(pearlDiv, pearlEls[0]);
        pearlEls.forEach(el => pearlDiv.appendChild(el));
      }

      // 3. Bold consistency per sibling group
      const verbRe = /\b(είναι|αποτελεί|προκαλεί|οδηγεί|εμφανίζει|παρουσιάζει|σχετίζεται|μπορεί|πρέπει|is|are|causes)\b/i;
      completedGroups.forEach(group => {
        if (group.length < 2) return;
        const hasBoldColonLabel = group.some(p => {
          const children = Array.from(p.childNodes).filter(n => n !== p.firstElementChild);
          for (const node of children) {
            if (node.nodeType === 3 && !(node.textContent || '').trim()) continue;
            if (node.nodeType === 1) {
              const fw = node.style && node.style.fontWeight;
              const isB = node.tagName === 'STRONG' || node.tagName === 'B' || fw === 'bold' || parseInt(fw || '400', 10) >= 600;
              if (isB && (node.textContent || '').trim().endsWith(':')) return true;
            }
            break;
          }
          return false;
        });
        if (!hasBoldColonLabel) return;

        group.forEach(p => {
          const firstSpan = p.firstElementChild;
          let restNodes = Array.from(p.childNodes).filter(n => n !== firstSpan);
          // Skip leading whitespace text nodes
          while (restNodes.length && restNodes[0].nodeType === 3 && !(restNodes[0].textContent || '').trim()) {
            restNodes.shift();
          }
          if (!restNodes.length) return;
          const firstNode = restNodes[0];
          // Already bold? Skip
          if (firstNode.nodeType === 1) {
            const fw = firstNode.style && firstNode.style.fontWeight;
            if (firstNode.tagName === 'STRONG' || firstNode.tagName === 'B' || fw === 'bold' || parseInt(fw || '400', 10) >= 600) {
              return;
            }
          }
          // Find ":" within first 120 chars of body text
          const bodyText = restNodes.map(n => n.textContent || '').join('');
          const colonIdx = bodyText.indexOf(':');
          if (colonIdx <= 0 || colonIdx > 120) return;
          const prefix = bodyText.slice(0, colonIdx + 1).trim();
          if (verbRe.test(prefix)) return;

          // Wrap text up to colonIdx + 1 in <strong>
          if (firstNode.nodeType === 3) {
            const t = firstNode.textContent || '';
            const cPos = t.indexOf(':');
            if (cPos > 0 && cPos <= 120) {
              const strong = document.createElement('strong');
              strong.textContent = t.slice(0, cPos + 1);
              const after = document.createTextNode(t.slice(cPos + 1));
              p.insertBefore(strong, firstNode);
              p.insertBefore(after, firstNode);
              p.removeChild(firstNode);
            }
          }
        });
      });
    });
  }

  function tagCitationBlocks(container) {
    if (!container) return;
    const expTexts = container.querySelectorAll('.doatap-exp-text');
    expTexts.forEach(box => {
      let inBibSection = false;
      let bibItems = [];
      let bibTitleEl = null;

      const attachBibBtn = () => {
        if (!bibTitleEl || bibItems.length === 0) return;
        // Start closed by default
        bibItems.forEach(el => el.classList.add('surgery-citation-block'));
        if (!bibTitleEl.querySelector('.inline-cit-toggle-btn')) {
          bibTitleEl.classList.add('bib-title-with-toggle');
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'inline-cit-toggle-btn';
          btn.innerHTML = '<i class="fa-solid fa-chevron-down"></i> <span>Εμφάνιση Παραθέσεων</span>';
          const itemsRef = bibItems.slice();
          btn.addEventListener('click', () => {
            const isOpen = btn.classList.toggle('open');
            itemsRef.forEach(el => el.classList.toggle('open', isOpen));
            btn.innerHTML = isOpen
              ? '<i class="fa-solid fa-chevron-up"></i> <span>Απόκρυψη Παραθέσεων</span>'
              : '<i class="fa-solid fa-chevron-down"></i> <span>Εμφάνιση Παραθέσεων</span>';
          });
          bibTitleEl.appendChild(btn);
        }
      };

      box.querySelectorAll('p').forEach(p => {
        const txt = (p.textContent || '').trim();
        if (p.classList.contains('nb-section-title')) {
          if (inBibSection) {
            attachBibBtn();
            bibItems = [];
            bibTitleEl = null;
          }
          if (txt.includes('📚') || /ΤΕΚΜΗΡΙΩΣΗ|ΒΙΒΛΙΟΓΡΑΦΙΑ/i.test(txt)) {
            inBibSection = true;
            bibTitleEl = p;
          } else {
            inBibSection = false;
          }
          return;
        }
        if (inBibSection) {
          bibItems.push(p);
        }
      });
      if (inBibSection) {
        attachBibBtn();
      }
    });
  }

  window.scrollToQuestionTop = function () {
    const card = document.getElementById('questionCard');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function selectOption(selectedIndex) {
    if (filteredQuestions.length === 0) return;
    const q = filteredQuestions[currentIndex];

    // Toggle off / clear selection if clicked the same option again
    if (userAnswers[q.id] && userAnswers[q.id].selectedIndex === selectedIndex) {
      delete userAnswers[q.id];
      saveAnswers();
      renderCurrentQuestion();
      updateStats();
      return;
    }

    const isCorrect = (selectedIndex === q.correctAnswer);
    userAnswers[q.id] = {
      selectedIndex: selectedIndex,
      isCorrect: isCorrect,
      timestamp: Date.now()
    };

    saveAnswers();
    renderCurrentQuestion();
    updateStats();
  }

  function navigate(delta) {
    const nextIdx = currentIndex + delta;
    if (nextIdx >= 0 && nextIdx < filteredQuestions.length) {
      currentIndex = nextIdx;
      renderCurrentQuestion();
    }
  }

  function goToRandom() {
    if (filteredQuestions.length <= 1) return;
    let rand = Math.floor(Math.random() * filteredQuestions.length);
    if (rand === currentIndex) {
      rand = (rand + 1) % filteredQuestions.length;
    }
    currentIndex = rand;
    renderCurrentQuestion();
  }

  function jumpToQuestionId(qid) {
    let targetIdx = filteredQuestions.findIndex(q => q.id === qid);
    if (targetIdx === -1) {
      const targetQ = allQuestions.find(q => q.id === qid);
      if (targetQ) {
        currentChapter = 'all';
        chapterSelect.value = 'all';
        currentFilter = 'all';
        filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
        searchTerm = '';
        searchInput.value = '';
        applyFilters();
        targetIdx = filteredQuestions.findIndex(q => q.id === qid);
      } else {
        alert(`Η ερώτηση #${qid} δεν βρέθηκε.`);
        return;
      }
    }

    if (targetIdx !== -1) {
      currentIndex = targetIdx;
      renderCurrentQuestion();
    }
  }

  function toggleCurrentStarred() {
    if (filteredQuestions.length === 0) return;
    const q = filteredQuestions[currentIndex];
    if (starredSet.has(q.id)) {
      starredSet.delete(q.id);
    } else {
      starredSet.add(q.id);
    }
    saveStarred();
    renderCurrentQuestion();
  }

  function updateStats() {
    const totalAll = allQuestions.length;
    const totalInFilter = filteredQuestions.length;
    totalCountVal.textContent = (currentChapter === 'all' && currentFilter === 'all' && !searchTerm) ? totalAll : `${totalInFilter} (από ${totalAll})`;

    const answeredIds = Object.keys(userAnswers);
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter(id => userAnswers[id] && userAnswers[id].isCorrect).length;

    const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    scoreVal.textContent = `${correctCount} / ${answeredCount}`;
    scorePct.textContent = `${pct}%`;

    const progressPct = totalAll > 0 ? Math.round((answeredCount / totalAll) * 100) : 0;
    progressFill.style.width = `${progressPct}%`;
  }

  // Auto-launch
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
