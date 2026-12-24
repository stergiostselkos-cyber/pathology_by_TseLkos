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
    if (bankParam && (bankParam === 'bank_3000' || bankParam === 'bank_1009' || bankParam === 'bank_d2023' || bankParam === 'bank_4004' || bankParam === 'bank_doatap' || bankParam === 'bank_anatomia' || bankParam === 'anatomia')) {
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
    if (currentBank === 'bank_3000') {
      const source = (typeof surgery3000Questions !== 'undefined' && Array.isArray(surgery3000Questions)) ? surgery3000Questions :
                     (typeof window !== 'undefined' && Array.isArray(window.surgery3000Questions)) ? window.surgery3000Questions : [];
      allQuestions = source;
    } else if (currentBank === 'bank_1009') {
      const source = (typeof surgery1009Questions !== 'undefined' && Array.isArray(surgery1009Questions)) ? surgery1009Questions :
                     (typeof window !== 'undefined' && Array.isArray(window.surgery1009Questions)) ? window.surgery1009Questions : [];
      allQuestions = source;
    } else if (currentBank === 'bank_d2023') {
      const source = (typeof surgeryD2023Questions !== 'undefined' && Array.isArray(surgeryD2023Questions)) ? surgeryD2023Questions :
                     (typeof window !== 'undefined' && Array.isArray(window.surgeryD2023Questions)) ? window.surgeryD2023Questions : [];
      allQuestions = source;
    } else if (currentBank === 'bank_4004') {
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
    
    if (currentBank === 'bank_d2023' || currentBank === 'bank_1009' || currentBank === 'bank_3000') {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = `Όλα τα Κεφάλαια (1 - ${allQuestions.length})`;
      chapterSelect.appendChild(defaultOpt);

      const chMap = new Map();
      allQuestions.forEach(q => {
        const cid = q.chapterId;
        if (!chMap.has(cid)) {
          chMap.set(cid, { id: cid, title: q.chapterTitle || `Κεφάλαιο ${cid}`, count: 0 });
        }
        chMap.get(cid).count++;
      });
      Array.from(chMap.values()).sort((a, b) => a.id - b.id).forEach(ch => {
        const opt = document.createElement('option');
        opt.value = ch.id;
        opt.textContent = /^Κεφ\./.test(ch.title)
          ? `${ch.title} (${ch.count} Ερωτήσεις)`
          : `Κεφάλαιο ${ch.id}: ${ch.title} (${ch.count} Ερωτήσεις)`;
        chapterSelect.appendChild(opt);
      });
    } else if (currentBank === 'bank_4004') {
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
      const prefix = (currentBank === 'bank_3000') ? '3000 #' : (currentBank === 'bank_1009') ? '1009 #' : (currentBank === 'bank_d2023') ? 'Δ23 #' : (currentBank === 'bank_doatap') ? 'ΔΟΑΤΑΠ #' : (currentBank === 'bank_anatomia' ? 'ΑΝΑΤΟΜΙΑ #' : '#');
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

      // Search term (accent-insensitive across ID, chapter, stem, options & explanation)
      if (searchTerm) {
        const normEl = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const qNorm = normEl(searchTerm);
        const matchId = String(q.id || '') === searchTerm.trim();
        const matchStem = q.question && normEl(q.question).includes(qNorm);
        const matchOpt = q.options && q.options.some(o => normEl(o).includes(qNorm));
        const matchChap = q.chapterTitle && normEl(q.chapterTitle).includes(qNorm);
        const matchExp = q.explanation && normEl(q.explanation).includes(qNorm);
        if (!matchId && !matchStem && !matchOpt && !matchChap && !matchExp) return false;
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
        'bank_3000': '3000 Εξάσκηση',
        'bank_1009': 'Θέματα 1009',
        'bank_d2023': 'Δ\' Χειρουργική 2023',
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
    'neck_mass_diagnostic_algorithm_cameron.png': 'FIG. 1 · p. 116 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'solitary_neck_mass_differential_wheel.png': 'FIG. 3 · p. 117 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'cystic_metastatic_lymph_node_level2_ct.png': 'FIG. 4A · p. 120 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'secondary_carcinoma_cervical_nodes_das.png': 'Fig. 26.6 · p. 44 · 2026_Clinical-Surgery-by-s-Das - PART 2 of 2.pdf',
    'parathyroid_sestamibi_adenoma_scan.png': 'FIG. 16.6 · Ch. 16 · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'hyperparathyroidism_pepper_pot_skull_xray.png': 'Case 183d · p. 336 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'hyperparathyroidism_mindmap_summary.png': 'Map 5.7 · p. 107-108 (94-95) · mind-maps-for-medical-students-2nd-edition.pdf',
    'huether_fig18_5_common_causes_hyperthyroidism.png': 'FIGURE 18-5 · p. 78 · 2012_PART 2 Understanding-Pathophysiology-Sue-Huether.pdf',
    'cameron_fig2_i123_graves_vs_adenoma.png': 'FIG. 2 · p. 40 · 2023_Cameron_14η - PART 2 of 3 - PART 2 of 2.pdf',
    'davidson_table20_6_extrathyroidal_causes.png': 'Table 20.6 · p. 64 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'clinical_exam_fig10_2_thyroid_anatomy.png': 'Figure 10.2 · p. 310 · 2010_Clinical Examination - PART 2 of 3.pdf',
    'fischer_fig38_2_thyroid_anatomy_relations.png': 'Figure 38.2 · p. 266 · 2019_Fischer’s Mastery of Surgery - PART 1D of 2.pdf',
    'davidson_fig20_8_transient_thyroiditis_curve.png': 'Fig. 20.8 · p. 75 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'huether_fig18_7_evaluation_hyperthyroidism.png': 'FIGURE 18-7 · p. 79 · 2012_PART 2 Understanding-Pathophysiology-Sue-Huether.pdf',
    'alexander_fig16_2_thyroid_cross_section.png': 'FIG. 16.2 · p. 148 · 2023_Alexander s Care of the Patient in Surgery - PART 2 of 3.pdf',
    'sabiston_thyroid_nodule_sonographic_patterns_ata_risk.png': 'FIG. 37.15 · p. 196 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_multinodular_goiter_ct_gross_pathology.png': 'FIG. 37.13 · p. 194 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt_2025_clinical_evaluation_thyroid_nodules_table.png': 'Table 28-6 · p. 126 (1114) · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'davidsons_malignant_thyroid_tumours_frequency_table.png': 'Box 20.17 · p. 78 · 2014_Davidsons Principles - PART 2A of 2.pdf',
    'sabiston_papillary_thyroid_cancer_histology.png': 'FIG. 37.18 · p. 202 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_anaplastic_thyroid_cancer_histology.png': 'FIG. 37.27 · p. 212 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt_2025_thyroid_cancer_characteristics_table.png': 'Table 28-7 · p. 129 (1117) · Current Medical Diagnosis and Treatment 2025_part06.pdf',
    'apth_bethesda_system_fnab_table.png': 'Πίνακας 36.4 · p. 184 (817) · 2017_ΑΠΘ Γενική Χειρουργική - PART 3 of 3.pdf',
    'sabiston_follicular_hurthle_cell_cancer_histology.png': 'FIG. 37.20 · p. 204 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cmdt_2025_causes_of_secondary_hypertension_table.png': 'Table 13-2 · p. 127 (433) · Current Medical Diagnosis and Treatment 2025_part04.pdf',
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
    'q2863_shpt_pathogenesis.png': "PubMed Central · PMC10104924 (Παθογένεια δευτεροπαθούς υπερπαραθυρεοειδισμού και FGF23)",
    'salt_and_pepper_skull_hyperparathyroidism.png': "PubMed Central · PMC12909286 Fig. 1 (Sagittal CT Salt-and-Pepper Skull in sHPT)",
    'cervical_lymphadenopathy_necrosis_ene.png': "PubMed Central · PMC4225953 Fig. 2 (Cervical Lymph Node US, Loss of Fatty Hilum)",
    'cystic_metastatic_lymph_node_level2_ct.png': "PubMed Central · PMC13612848 Fig. 6 (Cystic Metastatic Level II Cervical LN CT)",
    'q2866_phpt_skeletal_xray.png': "PubMed Central · PMC13802938 (Ακτινογραφία άκρας χειρός με υποπεριοστική απορρόφηση και φαιό όγκο σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
    'q2867_graves_scintigraphy.png': "PubMed Central · PMC13322744 (Σπινθηρογράφημα θυρεοειδούς 99mTc-Pertechnetate σε νόσο Graves)",
    'q2867_causes_incidence.png': "Wikimedia Commons · Αίτια υπερθυρεοειδισμού (διάγραμμα επίπτωσης)",
    'q2870_tirads_us.png': "PubMed Central · PMC13367467 (Υπερηχογράφημα ύποπτου όζου θυρεοειδούς ACR TI-RADS 5)",
    'q2870_nodule_workup.png': "PubMed Central · PMC13600963 (Διαγνωστικός αλγόριθμος όζου θυρεοειδούς: US → US-FNA → Μοριακός έλεγχος)",
    'q2871_thyroid_ca_pie.png': "Wikimedia Commons · Κατανομή τύπων καρκίνου θυρεοειδούς κατά επίπτωση",
    'q2871_ptc_histopathology.png': "Wikimedia Commons · Ιστοπαθολογία θηλώδους καρκινώματος θυρεοειδούς (μεγάλη μεγέθυνση)",
    'q2873_ftc_histopathology.png': "Wikimedia Commons · Ιστοπαθολογία θηλακιώδους/θυλακιώδους καρκινώματος θυρεοειδούς",
    'q2878_carotid_body_doppler_angio.png': "PubMed Central · PMC13368760 (Παραγαγγλίωμα καρωτιδικού σωματίου: Doppler US, CT, DSA και MRI)",
    'q2879_graves_orbitopathy_mri.png': "PubMed Central · PMC13124395 (Μαγνητική τομογραφία οφθαλμικών κόγχων σε οφθαλμοπάθεια Graves)",
    'q2879_substernal_goiter_ct.png': "PubMed Central · PMC13719093 (Αξονική τομογραφία καταδυόμενης βρογχοκήλης με συμπίεση τραχείας)",
    'q2879_graves_thyroid_inferno_us.png': "PubMed Central · PMC13671156 (Έγχρωμο Doppler υπερηχογράφημα θυρεοειδούς «thyroid inferno» σε νόσο Graves)",
    'q2880_graves_goiter_us.png': "PubMed Central · PMC13781381 (Υπερηχογράφημα θυρεοειδούς σε βρογχοκήλη Graves)",
    'q2880_thyroid_doppler_goiter.png': "PubMed Central · PMC10758942 (Έγχρωμο Doppler υπερηχογράφημα υπεραγγείωσης σε νόσο Graves)",
    'q2880_hyperfunctioning_scint_us.png': "PubMed Central · PMC13409719 (Σπινθηρογράφημα και υπερηχογράφημα υπερλειτουργούντων όζων θυρεοειδούς)",
    'q2881_toxic_adenoma_scint.png': "PubMed Central · PMC11046320 (Σπινθηρογράφημα αυτόνομου τοξικού αδενώματος θυρεοειδούς)",
    'q2881_toxic_adenoma_us_scint.png': "PubMed Central · PMC12476553 (Υπερηχογράφημα και σπινθηρογράφημα 99mTc τοξικού όζου θυρεοειδούς)",
    'q2881_thyroid_nodule_ct_pet_us.png': "PubMed Central · PMC13247967 (Αξονική τομογραφία, PET/CT και υπερηχογράφημα όζου θυρεοειδούς)",
    'q2882_giant_substernal_mng_ct.png': "PubMed Central · PMC13747447 (Αξονική τομογραφία γιγαντιαίας καταδυόμενης πολυοζώδους βρογχοκήλης)",
    'q2882_tracheal_narrowing_ct.png': "PubMed Central · PMC13811076 (Αξονική τομογραφία οπισθοστερνικής βρογχοκήλης με στένωση τραχείας)",
    'q2882_posterior_mediastinal_goiter_ct.png': "PubMed Central · PMC13264838 (Οβελιαία αξονική τομογραφία βρογχοκήλης οπισθίου μεσοθωρακίου)",
    'q2883_cystic_pheochromocytoma_ct.png': "PubMed Central · PMC13330606 (Αξονική τομογραφία κυστικού φαιοχρωμοκυτώματος)",
    'q2883_adrenal_tumors_incidence.png': "Wikimedia Commons · Επίπτωση και πρόγνωση επινεφριδιακών όγκων",
    'q2885_myeloma_skull_xray.png': "Wikimedia Commons · Ακτινογραφία κρανίου με λυτικές βλάβες πολλαπλού μυελώματος",
    'q2887_warthin_parotid_ct_us.png': "PubMed Central · PMC13382173 (Αξονική τομογραφία και έγχρωμο Doppler όγκου Warthin παρωτίδας)",
    'q2888_parathyroid_sestamibi_pet.png': "Wikimedia Commons · Αδένωμα παραθυρεοειδούς σε 68Ga-Trivehexin PET έναντι 99mTc-Sestamibi",
    'q2889_pituitary_macroadenoma_mri.png': "Wikimedia Commons · Στεφανιαία MRI μη λειτουργικού μακροαδενώματος υπόφυσης",
    'q2890_fmd_renal_angiogram.png': "Wikimedia Commons · Αγγειογραφία ινομυϊκής δυσπλασίας νεφρικής αρτηρίας",
    'q2891_sestamibi_parathyroid.png': "PubMed Central · PMC4076066 (Διφασικό σπινθηρογράφημα 99mTc-Sestamibi αδενώματος παραθυρεοειδούς)",
    'q2891_parathyroid_adenoma_us.png': "Wikimedia Commons · Υπερηχογράφημα αδενώματος παραθυρεοειδούς",
    'q2891_phpt_brown_tumors_hands.png': "Wikimedia Commons · Φαιοί όγκοι άκρων χειρών σε πρωτοπαθή υπερπαραθυρεοειδισμό",
    'q2892_hpa_axis_cushing.png': "Wikimedia Commons · Άξονας υποθαλάμου-υπόφυσης-επινεφριδίων (HPA) στο σύνδρομο Cushing",
    'q2893_graves_scintigraphy.png': "Wikimedia Commons · Σπινθηρογράφημα θυρεοειδούς (Φυσιολογικός, Graves, πολυοζώδης βρογχοκήλη, τοξικό αδένωμα, θυρεοειδίτιδα)",
    'q2893_graves_doppler_us.png': "PubMed Central · PMC13178712 (Έγχρωμο Doppler υπερηχογράφημα «thyroid inferno» σε νόσο Graves)",
    'q2894_ptc_nodule_us.png': "Wikimedia Commons · Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς",
    'q2894_ptc_neck_ct.png': "Wikimedia Commons · Θηλώδες καρκίνωμα θυρεοειδούς σε CT, PET/CT και υπερηχογράφημα",
    'q2894_ptc_histopathology.png': "Wikimedia Commons · Ιστοπαθολογία θηλώδους καρκινώματος θυρεοειδούς",
    'q2894_ptc_lymph_node_us.png': "PubMed Central · PMC13313757 (Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς και μεταστατικού τραχηλικού λεμφαδένα)",
    'q2895_thyroid_nodule_us.png': "Wikimedia Commons · Υπερηχογράφημα όζου θυρεοειδούς",
    'q2896_hyperthyroidism_diagnosis.png': "PubMed Central · PMC13615296 (Διαγνωστικός αλγόριθμος υπερθυρεοειδισμού)",
    'q2896_graves_exophthalmos.png': "Wikimedia Commons · Εξόφθαλμος και ανάσπαση βλεφάρου σε νόσο Graves",
    'q2896_graves_scintigraphy.png': "PubMed Central · PMC12210679 (Σπινθηρογράφημα 99mTc-Pertechnetate σε νόσο Graves)",
    'q2897_toxic_adenoma_scintigraphy.png': "PubMed Central · PMC10547644 (Υπερηχογράφημα και σπινθηρογράφημα τοξικού αδενώματος θυρεοειδούς)",
    'q2897_multinodular_goiter_ct.png': "PubMed Central · PMC13773634 (Αξονική τομογραφία και ακτινογραφία θώρακος καταδυόμενης πολυοζώδους βρογχοκήλης)",
    'q2897_hyperthyroidism_mechanisms.png': "PubMed Central · PMC13615296 (Παθοφυσιολογικοί μηχανισμοί υπερθυρεοειδισμού)",
    'q2898_hashimoto_gross_specimen.png': "PubMed Central · PMC13411341 (Κλινική εικόνα, μακροσκοπικό παρασκεύασμα και ιστολογία βρογχοκήλης Hashimoto)",
    'q2899_mtc_c_cell_histology.png': "Wikimedia Commons · Ιστολογία μυελοειδούς καρκινώματος θυρεοειδούς (μικρή μεγέθυνση)",
    'q2899_calcium_calcitonin_balance.png': "Wikimedia Commons · Ισοζύγιο ασβεστίου: καλσιτονίνη, παραθορμόνη (PTH) και βιταμίνη D3",
    'q2902_advanced_thyroid_cancer_ct.png': "PubMed Central · PMC13747025 (Αξονική τομογραφία και 3D ανασύνθεση προχωρημένου καρκίνου θυρεοειδούς με διήθηση τραχείας)",
    'q2906_ckd_renal_ultrasound.png': "Wikimedia Commons · Υπερηχογράφημα νεφρών τελικού σταδίου χρόνιας νεφρικής νόσου",
    'q2907_thyroid_nodule_calcifications_us.png': "Wikimedia Commons · Υπερηχογράφημα θυρεοειδούς με κύστη δεξιού κάτω πόλου και αποτιτανωμένο όζο",
    'q2907_thyroid_fna_cytology.png': "PubMed Central · PMC13503071 (Κυτταρολογία FNA και ιστολογία θυρεοειδούς)",
    'q2913_parathyroid_4dct.png': "PubMed Central · PMC13739947 (Τετραδιάστατη αξονική τομογραφία 4D-CT αδενώματος παραθυρεοειδούς)",
    'q2931_hashimoto_us_ct.png': "Wikimedia Commons · Υπερηχογράφημα και αξονική τομογραφία θυρεοειδίτιδας Hashimoto",
    'q2931_thyroid_scintigraphy_comp.png': "PubMed Central · PMC5483725 (Συγκριτικό σπινθηρογράφημα θυρεοειδούς)",
    'q2931_substernal_goiter_ct.png': "PubMed Central · PMC13436016 (Οβελιαία και στεφανιαία αξονική τομογραφία καταδυόμενης βρογχοκήλης)",
    'q2931_rln_thyroidectomy.png': "PubMed Central · PMC5788198 (Διεγχειρητική διατήρηση παλίνδρομου λαρυγγικού νεύρου κατά τη θυρεοειδεκτομή)",
    'q2932_tgdc_ultrasound.png': "Wikimedia Commons · Υπερηχογράφημα κύστης θυρεογλωσσικού πόρου",
    'q2932_tgdc_neck_ct.png': "Wikimedia Commons · Υπερηχογράφημα και αξονική τομογραφία κύστης θυρεογλωσσικού πόρου",
    'q2932_branchial_cleft_cyst_ct.png': "PubMed Central · PMC4542795 (Αξονική τομογραφία και έγχρωμο Doppler κύστης βραγχιακής σχισμής)",
    'q2932_sistrunk_procedure.png': "PubMed Central · PMC11890811 (Επέμβαση Sistrunk και παρασκεύασμα υοειδούς οστού)",
    'q2933_tgdc_sagittal_t2_mri.png': "PubMed Central · PMC11929959 (Υπερηχογράφημα, εγκάρσια και οβελιαία T2 MRI κύστης θυρεογλωσσικού πόρου)",
    'q2933_lingual_thyroid_scintigraphy.png': "PubMed Central · PMC4996909 (Σπινθηρογράφημα έκτοπου γλωσσικού θυρεοειδούς)",
    'q2933_mediastinal_bronchogenic_cyst_ct.png': "PubMed Central · PMC13606000 (Αξονική τομογραφία θώρακος μεσοθωρακικής βρογχογενούς κύστης)",
    'q2933_tgdc_papillary_carcinoma_ct_mri.png': "Wikimedia Commons · CT και MRI θηλώδους καρκινώματος θυρεοειδούς επί κύστης θυρεογλωσσικού πόρου",
    'q2934_thyroid_venous_drainage_diagram.png': "PubMed Central · PMC10153794 (Ανατομικό διάγραμμα φλεβικής αποχέτευσης θυρεοειδούς)",
    'q2934_vagus_rln_anatomical_course.png': "Wikimedia Commons · Ανατομική πορεία πνευμονογαστρικών και παλίνδρομων λαρυγγικών νεύρων",
    'q2934_thyroid_transverse_us_anatomy.png': "PubMed Central · PMC3955795 (Φυσιολογική εγκάρσια υπερηχογραφική ανατομία θυρεοειδούς)",
    'q2934_substernal_goiter_ct_mri.png': "PubMed Central · PMC9580969 (CT/MRI καταδυόμενης βρογχοκήλης με συμπίεση τραχείας και μεγάλων αγγείων)",
    'q2935_hyperparathyroidism_lvh_calcification_echo_ct.png': "PubMed Central · PMC2804083 (Υπερτροφία αριστερής κοιλίας και μυοκαρδιακή/βαλβιδική αποτιτάνωση σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
    'q2935_salt_and_pepper_skull_xray.png': "PubMed Central · PMC3830302 (Ακτινογραφία κρανίου δίκην «άλατος και πιπεριού» σε υπερπαραθυρεοειδισμό)",
    'q2935_sestamibi_spect_ct_parathyroid_adenoma.png': "PubMed Central · PMC7220364 (Διφασικό 99mTc-Sestamibi και SPECT/CT αδενώματος παραθυρεοειδούς)",
    'q2935_parathyroid_4dct_arterial_washout.png': "PubMed Central · PMC8177685 (4D-CT παραθυρεοειδούς με αρτηριακή υπερένταση και φλεβική έκπλυση)",
    'q2936_superior_thyroid_artery_cadaveric_anatomy.png': "Wikimedia Commons · Ανατομία άνω θυρεοειδικής αρτηρίας και κίνδυνος μετεγχειρητικού υποπαραθυρεοειδισμού",
    'q2936_ebsln_sta_jolls_triangle_anatomy.png': "PubMed Central · PMC11908994 (Έξω κλάδος άνω λαρυγγικού νεύρου EBSLN και άνω θυρεοειδική αρτηρία στο τρίγωνο του Joll)",
    'q2936_graves_sta_color_spectral_doppler.png': "PubMed Central · PMC8448216 (Έγχρωμο και φασματικό Doppler άνω θυρεοειδικής αρτηρίας σε νόσο Graves)",
    'q2936_endoscopic_superior_pole_ebsln_preservation.png': "PubMed Central · PMC9450555 (Ενδοσκοπική παρασκευή άνω θυρεοειδικού πόλου και διατήρηση του EBSLN)",
    'q2937_hand_subperiosteal_resorption_acroosteolysis.png': "PubMed Central · PMC7054819 (Ακτινογραφία άκρας χειρός με υποπεριοστική απορρόφηση οστού και ακρο-οστεόλυση)",
    'q2937_rugger_jersey_spine_ct.png': "Wikimedia Commons · Αξονική τομογραφία σπονδυλικής στήλης «rugger-jersey» σε νεφρική οστεοδυστροφία",
    'q2937_ckd_renal_ultrasound_atrophy.png': "Wikimedia Commons · Υπερηχογράφημα ατροφικών νεφρών σε χρόνια νεφρική νόσο",
    'q2937_calciphylaxis_necrotic_eschar.png': "Wikimedia Commons · Νεκρωτική εσχάρα ασβεστιοφύλαξης (calciphylaxis)",
    'q2938_addison_buccal_hyperpigmentation.png': "PubMed Central · PMC7970155 (Υπερμελάγχρωση παρειακού βλεννογόνου σε νόσο Addison)",
    'q2938_bilateral_adrenal_calcifications_ct.png': "PubMed Central · PMC13002258 (Αξονική τομογραφία κοιλίας με αμφοτερόπλευρες επινεφριδιακές αποτιτανώσεις)",
    'q2938_empty_sella_sagittal_t2_mri.png': "Wikimedia Commons · Οβελιαία T2 MRI κενού τουρκικού εφιππίου (empty sella)",
    'q2938_miliary_tuberculosis_cxr.png': "Wikimedia Commons · Ακτινογραφία θώρακος κεγχροειδούς φυματίωσης",
    'q2939_multinodular_goiter_thyroid_us.png': "Wikimedia Commons · Υπερηχογράφημα θυρεοειδούς πολυοζώδους βρογχοκήλης",
    'q2939_multinodular_goiter_scintigraphy.png': "Wikimedia Commons · Σπινθηρογράφημα πολυοζώδους βρογχοκήλης",
    'q2939_substernal_goiter_ct_tracheal_compression.png': "PubMed Central · PMC4954193 (Πλάγια ακτινογραφία και αξονική τομογραφία καταδυόμενης βρογχοκήλης με συμπίεση τραχείας)",
    'q2939_retrosternal_goiter_cxr_tracheal_deviation.png': "PubMed Central · PMC10332692 (Ακτινογραφία θώρακος οπισθοστερνικής βρογχοκήλης με παρεκτόπιση τραχείας)",
    'q2940_mtc_histology_amyloid_stroma.png': "Wikimedia Commons · Ιστολογία μυελοειδούς καρκινώματος θυρεοειδούς με αμυλοειδές στρώμα (μέση μεγέθυνση)",
    'q2940_mtc_neck_doppler_ultrasound.png': "PubMed Central · PMC5266009 (B-mode και έγχρωμο Doppler υπερηχογράφημα μυελοειδούς καρκινώματος θυρεοειδούς)",
    'q2940_pheochromocytoma_coronal_ct.png': "Wikimedia Commons · Στεφανιαία αξονική τομογραφία φαιοχρωμοκυτώματος",
    'q2940_pheochromocytoma_mibg_scintigraphy.png': "Wikimedia Commons · Σπινθηρογράφημα MIBG φαιοχρωμοκυτώματος",
    'q2941_trousseau_sign_carpal_spasm.png': "Wikimedia Commons · Σημείο Trousseau (καρποποδικός σπασμός σε λανθάνουσα τετανία)",
    'q2941_hypocalcemia_prolonged_qt_ecg.png': "Wikimedia Commons · ΗΚΓ υπασβεστιαιμίας με παράταση διαστήματος QT",
    'q2941_fahr_basal_ganglia_calcification_ct.png': "Wikimedia Commons · Αξονική τομογραφία εγκεφάλου με αποτιτανώσεις βασικών γαγγλίων (σύνδρομο Fahr / 22q11.2)",
    'q2941_pseudohypoparathyroidism_short_metacarpals_xray.png': "PubMed Central · PMC12531179 (Ακτινογραφία άκρας χειρός με βράχυνση 4ου και 5ου μετακαρπίου σε ψευδοϋποπαραθυρεοειδισμό)",
    'q2942_graves_bilateral_exophthalmos.png': "Wikimedia Commons · Αμφοτερόπλευρος εξόφθαλμος σε νόσο Graves",
    'q2942_graves_thyroid_inferno_doppler.png': "PubMed Central · PMC9174819 (Έγχρωμο Doppler υπερηχογράφημα «thyroid inferno» σε νόσο Graves)",
    'q2942_graves_diffuse_uptake_scintigraphy.png': "Wikimedia Commons · Σπινθηρογράφημα θυρεοειδούς με διάχυτη αυξημένη πρόσληψη σε νόσο Graves",
    'q2942_pituitary_macroadenoma_coronal_mri.png': "Wikimedia Commons · Στεφανιαία MRI μακροαδενώματος υπόφυσης (μεγαλακρία)",
    'q2942_retrosternal_toxic_goiter_ct_trachea.png': "PubMed Central · PMC9380444 (Αξονική τομογραφία οπισθοστερνικής βρογχοκήλης με παρεκτόπιση και στένωση τραχείας)",
    'q2943_thyroid_scintigraphy_subacute_recovery.png': "Wikimedia Commons · Σπινθηρογράφημα θυρεοειδούς σε υποξεία θυρεοειδίτιδα μετά θεραπεία",
    'q2943_de_quervain_thyroiditis_doppler_us.png': "Wikimedia Commons · Υπερηχογράφημα Doppler υποξείας θυρεοειδίτιδας de Quervain",
    'q2943_131i_whole_body_scan_metastases.png': "PubMed Central · PMC2292795 (Ολοσωματικό σπινθηρογράφημα 131I με μετεγχειρητικό υπόλειμμα και μεταστάσεις)",
    'q2943_thyroid_carcinoma_tracheal_invasion_ct.png': "PubMed Central · PMC9878384 (Αξονική τομογραφία τραχήλου και βρογχοσκόπηση διήθησης τραχείας από καρκίνο θυρεοειδούς)",
    'q2944_hyperparathyroidism_brown_tumors_hands.png': "Wikimedia Commons · Φαιοί όγκοι άκρων χειρών σε υπερπαραθυρεοειδισμό",
    'q2944_medullary_nephrocalcinosis_renal_us.png': "Wikimedia Commons · Υπερηχογράφημα νεφρού με μυελική νεφρασβέστωση",
    'q2944_parathyroid_adenoma_polar_vessel_doppler.png': "PubMed Central · PMC6940251 (Υπερηχογράφημα αδενώματος παραθυρεοειδούς με σημείο πολικού αγγείου)",
    'q2944_parathyroid_adenoma_4dct_phases.png': "PubMed Central · PMC8163538 (4D-CT τραχήλου αδενώματος παραθυρεοειδούς με αρτηριακή πρόσληψη και φλεβική έκπλυση)",
    'q2945_thyroidectomy_types_comparison_diagram.png': "PubMed Central · PMC5179147 (Σύγκριση ολικής/σχεδόν ολικής, υφολικής και επέμβασης Dunhill θυρεοειδεκτομής)",
    'q2945_post_thyroidectomy_bed_us.png': "PubMed Central · PMC10783218 (Μετεγχειρητικό υπερηχογράφημα τραχηλικής κοίτης μετά θυρεοειδεκτομή)",
    'q2945_post_thyroidectomy_hematoma_ct.png': "PubMed Central · PMC11997359 (Αξονική τομογραφία μετεγχειρητικού αιματώματος τραχήλου και συμπίεσης αεραγωγού)",
    'q2945_intraoperative_rln_ita_anatomy.png': "PubMed Central · PMC11908994 (Διεγχειρητική ανατομία παλίνδρομου λαρυγγικού νεύρου και κάτω θυρεοειδικής αρτηρίας)",
    'q2946_us_guided_thyroid_fna_technique.png': "PubMed Central · PMC7758095 (Τεχνική υπερηχογραφικά καθοδηγούμενης βιοψίας FNA θυρεοειδούς)",
    'q2946_thyroid_nodule_microcalcifications_us.png': "PubMed Central · PMC5334375 (Υπερηχογράφημα υποηχογενούς όζου θυρεοειδούς με μικροαποτιτανώσεις)",
    'q2946_ptc_orphan_annie_nuclei_cytology.png': "Wikimedia Commons · Κυτταρολογία θηλώδους καρκινώματος θυρεοειδούς (πυρήνες Orphan Annie)",
    'q2946_thyroid_carcinoma_pet_ct_neck.png': "PubMed Central · PMC11034573 (Υπερηχογράφημα τραχήλου, PET/CT και ιστολογία καρκινώματος θυρεοειδούς)",
    'q2947_parathyroid_glands_arterial_anatomy.png': "Wikimedia Commons · Ανατομία και αρτηριακή αιμάτωση παραθυρεοειδών αδένων",
    'q2947_chvostek_sign_anatomical_points.png': "Wikimedia Commons · Ανατομικά σημεία ελέγχου σημείου Chvostek",
    'q2947_hypocalcemia_prolonged_qtc_ecg.png': "Wikimedia Commons · ΗΚΓ υπασβεστιαιμίας με παρατεταμένο διάστημα QTc",
    'q2947_parathyroid_autotransplantation_surgery.png': "PubMed Central · PMC5016605 (Διεγχειρητική παρασκευή και διατήρηση παραθυρεοειδούς αδένα)",
    'q2948_hyperparathyroidism_cortical_bone_loss_hrpqct.png': "PubMed Central · PMC5811985 (HR-pQCT άπω κερκίδας με φλοιώδη και δοκιδώδη οστική απώλεια)",
    'q2948_dual_phase_sestamibi_spect_ct.png': "Wikimedia Commons · Σπινθηρογράφημα παραθυρεοειδών 99mTc-Sestamibi SPECT/CT",
    'q2948_men1_pituitary_mri_sestamibi.png': "PubMed Central · PMC5592709 (Πολυαδενική νόσος παραθυρεοειδών και MRI αδενώματος υπόφυσης σε MEN-1)",
    'q2948_ectopic_carotid_sheath_parathyroid_mri.png': "PubMed Central · PMC6610238 (MRI έκτοπου αδενώματος παραθυρεοειδούς στο καρωτιδικό έλυτρο)",
    'q2949_pheochromocytoma_ct_central_necrosis.png': "PubMed Central · PMC4899568 (Αξονική τομογραφία κοιλίας φαιοχρωμοκυτώματος με κεντρική νέκρωση)",
    'q2949_pheochromocytoma_t2_mri_light_bulb.png': "PubMed Central · PMC4899568 (Στεφανιαία T2 MRI φαιοχρωμοκυτώματος με «σημείο λαμπτήρα» / light bulb sign)",
    'q2949_dotatate_pet_ct_paraganglioma.png': "PubMed Central · PMC11399174 (68Ga-DOTATATE PET/CT μεταστατικού παραγαγγλιώματος/φαιοχρωμοκυτώματος)",
    'q2949_laparoscopic_right_adrenal_vein_ivc.png': "PubMed Central · PMC10098395 (Λαπαροσκοπική επινεφριδεκτομή: δεξιά επινεφριδική φλέβα και κάτω κοίλη φλέβα)",
    'q2950_hyperparathyroidism_hand_xray_pa.png': "PubMed Central · PMC10064545 (Ακτινογραφία άκρας χειρός σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
    'q2950_parathyroid_adenoma_high_res_us.png': "PubMed Central · PMC7906106 (Υπερηχογράφημα υψηλής ευκρίνειας αδενώματος παραθυρεοειδούς σε εγκάρσια και επιμήκη τομή)",
    'q2950_parathyroid_adenoma_4dct_four_phase.png': "PubMed Central · PMC10300484 (Τετραφασική 4D-CT αδενώματος παραθυρεοειδούς με wash-in και wash-out)",
    'q2950_nephrolithiasis_nephrocalcinosis_ncct.png': "PubMed Central · PMC7538304 (Αξονική τομογραφία κοιλίας χωρίς σκιαγραφικό με αμφοτερόπλευρη νεφρολιθίαση και νεφρασβέστωση)",
    'q2951_rln_ligament_of_berry_intraoperative.png': "PubMed Central · PMC9582614 (Διεγχειρητική ανατομία παλίνδρομου λαρυγγικού νεύρου στον σύνδεσμο του Berry)",
    'q2951_bilateral_vocal_fold_paralysis_laryngoscopy.png': "PubMed Central · PMC10620266 (Λαρυγγοσκόπηση αμφοτερόπλευρης παράλυσης φωνητικών χορδών σε παράμεση θέση)",
    'q2951_vocal_cord_paralysis_neck_imaging.png': "PubMed Central · PMC2864859 (Ακτινογραφία τραχήλου σε παράλυση φωνητικών χορδών κατά τη φώνηση και εισπνοή)",
    'q2951_endoscopic_laser_posterior_cordotomy.png': "PubMed Central · PMC10620266 (Ενδοσκοπική οπίσθια χορδοτομή με laser σε αμφοτερόπλευρη παράλυση φωνητικών χορδών)",
    'q2952_insulinoma_multiphasic_ct_pet.png': "PubMed Central · PMC6009035 (Πολυφασική CT παγκρέατος, CT αιμάτωσης και 68Ga-DOTATATE PET/CT ινσουλινώματος)",
    'q2952_insulinoma_eus_hypoechoic_mass.png': "PubMed Central · PMC3038577 (Αξονική τομογραφία και EUS υποηχογενούς παγκρεατικού νευροενδοκρινούς όγκου)",
    'q2952_insulinoma_selective_arteriography.png': "PubMed Central · PMC4293551 (Αρτηριακή CT και εκλεκτική αγγειογραφία υπεραγγειακού παγκρεατικού ινσουλινώματος)",
    'q2952_insulinoma_ious_intraoperative_resection.png': "PubMed Central · PMC11750294 (Διεγχειρητικός εντοπισμός, ICG και διεγχειρητικό υπερηχογράφημα IOUS παγκρεατικού ινσουλινώματος)",
    'q2953_necrolytic_migratory_erythema.png': "Wikimedia Commons · Νεκρολυτικό μεταναστευτικό ερύθημα (κλινική δερματολογική εικόνα)",
    'q2953_glucagonoma_pancreatic_tail_ct.png': "PubMed Central · PMC5815774 (Αξονική τομογραφία με σκιαγραφικό γλουκαγονώματος ουράς παγκρέατος με ηπατική μετάσταση)",
    'q2953_glucagonoma_dotatate_pet_ct.png': "PubMed Central · PMC6849417 (68Ga-DOTATATE PET/CT όγκου σώματος/ουράς παγκρέατος και ηπατικής μετάστασης)",
    'q2953_distal_pancreatectomy_diagram.png': "Wikimedia Commons · Χειρουργικό διάγραμμα περιφερικής παγκρεατεκτομής",
    'q2954_somatostatinoma_ct_eus_mass.png': "PubMed Central · PMC3797949 (EUS και αξονική τομογραφία παγκρεατικού/περιληκυθικού σωματοστατινώματος)",
    'q2954_duodenal_somatostatinoma_endoscopy.png': "PubMed Central · PMC3056248 (Ενδοσκόπηση ανώτερου πεπτικού περιληκυθικού δωδεκαδακτυλικού σωματοστατινώματος)",
    'q2954_octreoscan_hepatic_metastases.png': "PubMed Central · PMC3784148 (Σπινθηρογράφημα 111In-Octreotide και CT ηπατικών μεταστάσεων νευροενδοκρινούς όγκου)",
    'q2954_whipple_pancreaticoduodenectomy_diagram.png': "Wikimedia Commons · Χειρουργικό διάγραμμα παγκρεατοδωδεκαδακτυλεκτομής κατά Whipple",
    'q2955_solitary_thyroid_nodule_us_calcifications.png': "Wikimedia Commons · Υπερηχογράφημα θυρεοειδούς με κύστη κάτω πόλου και αποτιτανωμένο όζο",
    'q2955_thyroid_scintigraphy_toxic_adenoma.png': "Wikimedia Commons · Σπινθηρογράφημα θυρεοειδούς (Φυσιολογικός, Graves, πολυοζώδης βρογχοκήλη, θερμό τοξικό αδένωμα)",
    'q2955_neck_ct_substernal_tracheal_deviation.png': "PubMed Central · PMC13188320 (Αξονική τομογραφία τραχήλου/άνω μεσοθωρακίου ετερόπλευρης θυρεοειδικής μάζας με παρεκτόπιση τραχείας)",
    'q2955_thyroid_lobectomy_rln_parathyroid.png': "PubMed Central · PMC7674724 (Διεγχειρητική άποψη θυρεοειδεκτομής: παλίνδρομο λαρυγγικό νεύρο και παραθυρεοειδής αδένας)",
    'q2956_ecg_hypercalcemia_short_qt_osborn.png': "PubMed Central · PMC9856270 (ΗΚΓ 12 απαγωγών βαριάς υπερασβεστιαιμίας με βραχύ διάστημα QT και κύματα Osborn)",
    'q2956_skull_xray_salt_and_pepper_hyperparathyroidism.png': "PubMed Central · PMC7590541 (Πλάγια ακτινογραφία κρανίου δίκην «άλατος και πιπεριού» σε υπερπαραθυρεοειδισμό)",
    'q2956_sestamibi_spect_ct_parathyroid_adenoma.png': "PubMed Central · PMC9303728 (99mTc-Sestamibi SPECT/CT εντοπισμού αδενώματος παραθυρεοειδούς)",
    'q2956_parathyroidectomy_intraoperative_adenoma.png': "PubMed Central · PMC6238585 (Διεγχειρητική εξαίρεση διογκωμένου αδενώματος παραθυρεοειδούς)",
    'q2957_hand_xray_subperiosteal_resorption.png': "PubMed Central · PMC8278612 (Ακτινογραφία άκρας χειρός με υποπεριοστική απορρόφηση μέσων φαλάγγων)",
    'q2957_parathyroid_us_polar_vessel_doppler.png': "PubMed Central · PMC7212332 (Υπερηχογράφημα τραχήλου, Power Doppler πολικού τροφοφόρου αγγείου και CT αδενώματος παραθυρεοειδούς)",
    'q2957_parathyroid_4dct_arterial_washout.png': "PubMed Central · PMC12056764 (4D-CT αδενώματος παραθυρεοειδούς: προ σκιαγραφικού έναντι αρτηριακής υπερέντασης)",
    'q2957_sestamibi_early_delayed_washout.png': "PubMed Central · PMC9797179 (CEUS και πρώιμο/καθυστερημένο 99mTc-Sestamibi με εμμένουσα καθήλωση σε αδένωμα παραθυρεοειδούς)",
    'q2958_ectopic_acth_lung_tumor_ct.png': "PubMed Central · PMC8495718 (Αξονική τομογραφία θώρακος και κοιλίας έκτοπου ACTH-εκκριτικού όγκου πνεύμονα και αμφοτερόπλευρης επινεφριδιακής υπερπλασίας)",
    'q2958_bilateral_adrenal_hyperplasia_ectopic_acth.png': "PubMed Central · PMC10578378 (CT και PET/CT κοιλίας αμφοτερόπλευρης διάχυτης επινεφριδιακής υπερπλασίας σε έκτοπο σύνδρομο ACTH)",
    'q2958_bronchial_carcinoid_dotatate_pet_ct.png': "PubMed Central · PMC5317069 (68Ga-DOTATATE PET/CT vs FDG PET/CT & CXR/CT — Αφανές Βρογχικό Καρκινοειδές)",
    'q2958_bilateral_adrenalectomy_vascular_anatomy.png': "PubMed Central · PMC7192258 (Χειρουργική αγγειακή ανατομία αμφοτερόπλευρης επινεφριδεκτομής, κάτω κοίλης και επινεφριδικών φλεβών)",
    'q2959_men1_dotatate_pet_ct_pnet.png': "PubMed Central · PMC10940262 (68Ga-DOTATATE PET/CT παγκρεατικού νευροενδοκρινούς όγκου σε MEN-1)",
    'q2959_men1_multiphasic_ct_pnet.png': "PubMed Central · PMC12143420 (Πολυφασική αξονική τομογραφία κοιλίας υπεραγγειακού παγκρεατικού NET σε MEN-1)",
    'q2959_men1_pituitary_macroadenoma_mri.png': "PubMed Central · PMC12574325 (Στεφανιαία και οβελιαία MRI εγκεφάλου μακροαδενώματος υπόφυσης με πίεση οπτικού χιάσματος σε MEN-1)",
    'q2959_men1_parathyroid_hyperplasia_histology.png': "PubMed Central · PMC10151417 (Διεγχειρητική Αμφοτερόπλευρη Διερεύνηση Τραχήλου, 4 Παραθυρεοειδείς Αδένες & Ιστολογία Υπερπλασίας)",
    'q2960_pheochromocytoma_ct_central_necrosis.png': "PubMed Central · PMC5297490 (Αξονική τομογραφία κοιλίας δεξιού επινεφριδιακού φαιοχρωμοκυτώματος με κεντρική νέκρωση)",
    'q2960_pheochromocytoma_mri_right_adrenal.png': "PubMed Central · PMC10040260 (Εγκάρσια και στεφανιαία MRI κοιλίας δεξιού επινεφριδιακού φαιοχρωμοκυτώματος)",
    'q2960_pheochromocytoma_mibg_dotatate_pet_ct.png': "PubMed Central · PMC5576090 (123I-MIBG και 68Ga-DOTATATE PET/CT φαιοχρωμοκυτώματος και εξωεπινεφριδιακού παραγαγγλιώματος)",
    'q2960_pheochromocytoma_intraoperative_resection.png': "PubMed Central · PMC5576090 (Διεγχειρητική εξαίρεση φαιοχρωμοκυτώματος με αγγειακό έλεγχο και χειρουργικό παρασκεύασμα)",
    'q2961_renal_artery_stenosis_cta_dsa.png': "PubMed Central · PMC9244686 (Αξονική αγγειογραφία CTA και DSA στένωσης αριστερής νεφρικής αρτηρίας)",
    'q2961_renal_artery_duplex_tardus_parvus.png': "PubMed Central · PMC12520252 (Έγχρωμο και φασματικό Doppler νεφρικής αρτηρίας με κυματομορφή tardus-parvus)",
    'q2961_renal_artery_angiography_angioplasty.png': "PubMed Central · PMC4122560 (Νεφρική αγγειογραφία αμφοτερόπλευρης στένωσης νεφρικής αρτηρίας προ και μετά αγγειοπλαστική)",
    'q2961_aortorenal_bypass_svg_cta.png': "PubMed Central · PMC6890267 (3D CTA και MIP αορτονεφρικής παράκαμψης με φλεβικό μόσχευμα μείζονος σαφηνούς)",
    'q2962_conn_adenoma_adrenal_ct.png': "PubMed Central · PMC11899669 (Αξονική τομογραφία κοιλίας αλδοστερονώματος δεξιού επινεφριδίου)",
    'q2962_conn_adenoma_eus_adrenal.png': "PubMed Central · PMC10340175 (Ενδοσκοπικό υπερηχογράφημα EUS αδενώματος αριστερού επινεφριδίου)",
    'q2962_adrenal_venous_sampling_dynact.png': "PubMed Central · PMC5120298 (Επινεφριδική φλεβική δειγματοληψία AVS με Dyna-CT καθετηριασμού δεξιάς επινεφριδικής φλέβας)",
    'q2962_laparoscopic_adrenalectomy_clipping.png': "PubMed Central · PMC2992657 (Λαπαροσκοπική επινεφριδεκτομή: απολίνωση επινεφριδικής φλέβας με clips)",
    'q2963_aldosterone_principal_cell_mechanism.png': "PubMed Central · PMC2755789 (Μηχανισμός δράσης αλδοστερόνης μέσω MR και ENaC στα κύρια κύτταρα του αθροιστικού σωληναρίου)",
    'q2963_ecg_hypokalemia_u_waves_conn.png': "PubMed Central · PMC7877088 (ΗΚΓ 12 απαγωγών υποκαλιαιμίας με κατάσπαση ST και προέχοντα κύματα U)",
    'q2963_chemical_shift_mri_adrenal_adenoma.png': "PubMed Central · PMC5894017 (Μαγνητική τομογραφία χημικής μετατόπισης in-phase έναντι opposed-phase επινεφριδιακής βλάβης)",
    'q2963_conn_adenoma_golden_yellow_gross.png': "PubMed Central · PMC10028271 (Μακροσκοπικό χρυσοκίτρινο παρασκεύασμα αδενώματος Conn, CT και ανοσοϊστοχημεία CYP11B2)",
    'q2964_cushing_syndrome_clinical_features.png': "PubMed Central · PMC4241739 (Κλινικά σημεία συνδρόμου Cushing: πανσεληνοειδές προσωπείο, αυχενικός ήβος και ιώδεις ραβδώσεις)",
    'q2964_cushing_disease_pituitary_microadenoma_mri.png': "PubMed Central · PMC12093048 (Στεφανιαία T1 MRI με σκιαγραφικό ACTH-εκκριτικού μικροαδενώματος υπόφυσης)",
    'q2964_adrenal_cushing_adenoma_ct.png': "PubMed Central · PMC11040272 (Αξονική τομογραφία κοιλίας κορτιζολοπαραγωγού αδενώματος αριστερού επινεφριδίου)",
    'q2964_endoscopic_transsphenoidal_pituitary_surgery.png': "PubMed Central · PMC4534737 (Ενδοσκοπική διαρρινική διασφηνοειδική αφαίρεση αδενώματος υπόφυσης)",
    'q2964_ectopic_cushing_bronchial_carcinoid_spect_ct.png': "PubMed Central · PMC8504045 (Σπινθηρογράφημα υποδοχέων σωματοστατίνης και SPECT/CT βρογχικού καρκινοειδούς έκτοπης ACTH)",
    'q2965_pheochromocytoma_gross_mri_ct.png': "PubMed Central · PMC5283962 (Επινεφριδιακό φαιοχρωμοκύτωμα: CT, T2-MRI, μακροσκοπική τομή και ιστολογία)",
    'q2965_left_cystic_pheochromocytoma_mri_ct.png': "PubMed Central · PMC8633142 (Κυστικό φαιοχρωμοκύτωμα αριστερού επινεφριδίου: CT, T2-MRI, MIBG και PET)",
    'q2965_multifocal_pheochromocytoma_dotatate_fdg.png': "PubMed Central · PMC13433214 (123I-MIBG, 68Ga-DOTATATE και 18F-FDG PET/CT πολυεστιακού φαιοχρωμοκυτώματος/παραγαγγλιώματος)",
    'q2965_laparoscopic_adrenalectomy_early_vein_clip.png': "PubMed Central · PMC7539373 (Ελάχιστα επεμβατική επινεφριδεκτομή: πρώιμη απολίνωση δεξιάς επινεφριδικής φλέβας)",
    'q2966_myasthenia_gravis_nmj_pathophysiology.png': "PubMed Central · PMC10585143 (Παθοφυσιολογία μυασθένειας gravis στη νευρομυϊκή σύναψη: αντισώματα anti-AChR και συμπλήρωμα)",
    'q2966_thymoma_cxr_and_chest_ct.png': "PubMed Central · PMC5894157 (Ακτινογραφία θώρακος και αξονική τομογραφία με σκιαγραφικό θυμώματος προσθίου μεσοθωρακίου)",
    'q2966_invasive_thymoma_ct_pet_ct.png': "PubMed Central · PMC9722296 (Αξονική τομογραφία θώρακος και FDG PET/CT διηθητικού μεσοθωρακικού θυμώματος)",
    'q2966_rats_thymectomy_phrenic_innominate.png': "PubMed Central · PMC12683066 (Ρομποτική θυμεκτομή: παρασκευή ανώνυμης φλέβας και φρενικού νεύρου)",
    'q2966_thymoma_gross_encapsulated_specimen.png': "PubMed Central · PMC5894157 (Διεγχειρητική θυμεκτομή και μακροσκοπικό εγκυστωμένο λοβωτό θύμωμα)",
    'q2967_collecting_duct_principal_intercalated_cells.png': "PubMed Central · PMC9925193 (Μεταφορά ιόντων στα κύρια και εμβόλιμα κύτταρα του φλοιώδους αθροιστικού σωληναρίου)",
    'q2967_ecg_severe_hypokalemia_st_u_waves.png': "PubMed Central · PMC11403023 (ΗΚΓ 12 απαγωγών βαριάς υποκαλιαιμίας με κατάσπαση ST και γιγαντιαία κύματα T-U)",
    'q2967_conn_left_adrenal_adenoma_ct.png': "PubMed Central · PMC6548218 (Στεφανιαία και εγκάρσια CT κοιλίας μικρού αλδοστερονώματος αριστερού επινεφριδίου)",
    'q2967_retroperitoneoscopic_adrenalectomy_ports.png': "PubMed Central · PMC11702066 (Τοποθέτηση θυρών οπίσθιας οπισθοπεριτοναϊκής επινεφριδεκτομής)",
    'q2968_malignant_insulinoma_liver_metastases_ct.png': "PubMed Central · PMC5892612 (Πολυφασική CT και MRI κακοήθους παγκρεατικού ινσουλινώματος με ηπατικές μεταστάσεις)",
    'q2968_insulinoma_tail_mri_ct_pet.png': "PubMed Central · PMC10501723 (Ινσουλίνωμα ουράς παγκρέατος σε T1/T2 MRI, πολυφασική CT και PET)",
    'q2968_insulinoma_ct_mri_dotatate.png': "PubMed Central · PMC12691267 (Παγκρεατικός νευροενδοκρινής όγκος σε CT, T2-MRI και 68Ga-DOTATATE PET/CT)",
    'q2968_insulinoma_laparoscopic_enucleation.png': "PubMed Central · PMC5749208 (Λαπαροσκοπική εκπυρήνιση παγκρεατικού ινσουλινώματος)",
    'q2969_cushing_syndrome_clinical_striae_hump.png': "PubMed Central · PMC4900127 (Κλινικά σημεία συνδρόμου Cushing: αυχενικός ήβος και ιώδεις ραβδώσεις)",
    'q2969_adrenal_cushing_ct_chemical_shift_mri.png': "PubMed Central · PMC11850109 (Πολυφασική CT κοιλίας και chemical-shift MRI λιπώδους επινεφριδιακού αδενώματος)",
    'q2969_cushing_disease_pituitary_microadenoma_spgr.png': "PubMed Central · PMC3687643 (Στεφανιαία T1 SPGR MRI υπόφυσης ACTH-εκκριτικού μικροαδενώματος)",
    'q2969_cushing_microadenoma_resected_pathology.png': "PubMed Central · PMC3687643 (Εξαιρεθέν μικροαδένωμα υπόφυσης: μακροσκοπική, H&E και ανοσοϊστοχημεία ACTH)",
    'q2970_conn_adenoma_ct_pet_ihc.png': "PubMed Central · PMC12303502 (Αδένωμα Conn: αξονική τομογραφία, 3D ανασύνθεση, λειτουργική PET και CYP11B2 IHC)",
    'q2970_pheo_paraganglioma_multiphasic_ct.png': "PubMed Central · PMC5919857 (Πολυφασική CT αριστερού επινεφριδιακού/παρααορτικού φαιοχρωμοκυτώματος-παραγαγγλιώματος)",
    'q2970_renal_fmd_string_of_beads_cta.png': "PubMed Central · PMC7360207 (Ινομυϊκή δυσπλασία νεφρικής αρτηρίας: κλασικό σημείο «κομπολογιού» / string-of-beads σε CTA και αγγειογραφία)",
    'q2970_renal_artery_ostial_stenosis_angioplasty.png': "PubMed Central · PMC5474241 (Αθηροσκληρωτική στομιακή στένωση νεφρικής αρτηρίας και διαδερμική αγγειοπλαστική)",
    'q2971_men1_dotatate_pet_sestamibi_pituitary.png': "PubMed Central · PMC11828640 (Πολυτροπική απεικόνιση MEN-1: 68Ga-DOTATATE PET/CT, 99mTc-Sestamibi και MRI υπόφυσης)",
    'q2971_men1_pituitary_microadenoma_mri.png': "PubMed Central · PMC11944600 (Μικροαδένωμα υπόφυσης σε στεφανιαία και οβελιαία T1 MRI με σκιαγραφικό)",
    'q2971_men1_parathyroid_sestamibi_spect_ct.png': "PubMed Central · PMC6758704 (Διφασικό επίπεδο και SPECT/CT σπινθηρογράφημα παραθυρεοειδών 99mTc-Sestamibi)",
    'q2971_men1_pancreatic_net_arterial_ct.png': "PubMed Central · PMC9088025 (Πολυτροπική απεικόνιση MEN-1: ηπατικές μεταστάσεις NET σε MRI, CT θώρακος και 99mTc-Sestamibi)",
    'q2972_pheochromocytoma_contrast_ct.png': "PubMed Central · PMC8175409 (Επινεφριδιακό φαιοχρωμοκύτωμα σε αξονική τομογραφία κοιλίας με σκιαγραφικό)",
    'q2972_pheochromocytoma_axial_coronal_ct.png': "PubMed Central · PMC8063253 (Φαιοχρωμοκύτωμα αριστερού επινεφριδίου: εγκάρσια και στεφανιαία CT κοιλίας)",
    'q2972_pheochromocytoma_dotatate_fdg_pet.png': "PubMed Central · PMC4989291 (Ολοσωματική 68Ga-DOTATATE και 18F-FDG PET/CT σε φαιοχρωμοκύτωμα)",
    'q2972_pheochromocytoma_laparoscopic_adrenal_vein.png': "PubMed Central · PMC10098395 (Λαπαροσκοπική επινεφριδεκτομή για φαιοχρωμοκύτωμα: έλεγχος επινεφριδικής φλέβας)",
    'q2973_insulinoma_arterial_ct_specimen_ihc.png': "PubMed Central · PMC10364768 (Παγκρεατικό ινσουλίνωμα: αρτηριακή CT, παρασκεύασμα, H&E και ανοσοϊστοχημεία συναπτοφυσίνης/χρωμογρανίνης/ινσουλίνης)",
    'q2973_insulinoma_eus_pancreatic_duct.png': "PubMed Central · PMC12286448 (Ενδοσκοπικό υπερηχογράφημα EUS υποηχογενών ινσουλινωμάτων παγκρέατος και παρακείμενης αγγειακής/χοληφόρου ανατομίας)",
    'q2973_insulinoma_68ga_exendin4_pet_ct.png': "PubMed Central · PMC12065591 (68Ga-Exendin-4 PET/CT υποδοχέων GLP-1 για εντοπισμό παγκρεατικού ινσουλινώματος)",
    'q2973_insulinoma_intraop_ious_specimen.png': "PubMed Central · PMC11750294 (Διεγχειρητική άποψη, φθορισμός ICG, παρασκεύασμα και IOUS ινσουλινώματος)",
    'q2974_insulinoma_dual_phase_ct_mri.png': "PubMed Central · PMC9793047 (Διφασική αρτηριακή/φλεβική CT και T2/DWI MRI νευροενδοκρινούς βλάβης σώματος-ουράς παγκρέατος)",
    'q2974_insulinoma_dwi_mri.png': "PubMed Central · PMC6096136 (MRI διάχυσης DWI με περιορισμένη διάχυση σε ινσουλίνωμα ουράς παγκρέατος)",
    'q2974_insulinoma_selective_arteriography_blush.png': "PubMed Central · PMC11784607 (Εκλεκτική αρτηριογραφία γαστροδωδεκαδακτυλικής αρτηρίας με υπεραγγειακή κηλίδα ινσουλινώματος κεφαλής παγκρέατος)",
    'q2974_insulinoma_laparoscopic_enucleation.png': "PubMed Central · PMC5749208 (Λαπαροσκοπική εκπυρήνιση μονήρους παγκρεατικού ινσουλινώματος)",
    'q2975_insulinoma_arterial_ct_pet.png': "PubMed Central · PMC9856271 (Αρτηριακή παγκρεατική CT και PET/CT υπεραγγειακού ινσουλινώματος ουράς παγκρέατος)",
    'q2975_insulinoma_eus_doppler_elastography.png': "PubMed Central · PMC10928855 (B-mode EUS, έγχρωμο Doppler και ελαστογραφία EUS παγκρεατικού ινσουλινώματος)",
    'q2975_insulinoma_contrast_mri.png': "PubMed Central · PMC11784607 (MRI κοιλίας με σκιαγραφικό που αναδεικνύει ινσουλίνωμα κεφαλής παγκρέατος)",
    'q2975_insulinoma_resected_gross_specimen.png': "PubMed Central · PMC9800099 (Μακροσκοπικό παρασκεύασμα περιφερικής παγκρεατεκτομής, σπληνεκτομής και ινσουλινώματος ουράς)",
    'q2976_glucagonoma_necrolytic_migratory_erythema.png': "PubMed Central · PMC11238691 (Νεκρολυτικό μεταναστευτικό ερύθημα σε σύνδρομο γλουκαγονώματος: κλινική εικόνα)",
    'q2976_glucagonoma_pancreatic_tail_ct_liver_mets.png': "PubMed Central · PMC11802232 (Νευροενδοκρινής όγκος ουράς παγκρέατος με σύγχρονες ηπατικές μεταστάσεις σε CT)",
    'q2976_pnet_68ga_dotatate_pet_ct_mri.png': "PubMed Central · PMC12245307 (68Ga-DOTATATE PET/CT, CT με σκιαγραφικό και MRI εντοπισμού παγκρεατικού NET)",
    'q2976_pnet_distal_pancreatectomy_splenectomy_specimen.png': "PubMed Central · PMC11633314 (Μακροσκοπικό παρασκεύασμα και τομές περιφερικής παγκρεατεκτομής με σπληνεκτομή)",
    'q2977_insulinoma_four_phase_ct.png': "PubMed Central · PMC11604390 (Τετραφασική CT πρωτοκόλλου παγκρέατος ινσουλινώματος)",
    'q2977_insulinoma_eus_fna.png': "PubMed Central · PMC11604390 (Ενδοσκοπικό υπερηχογράφημα EUS και EUS-FNA υποηχογενούς παγκρεατικού ινσουλινώματος)",
    'q2977_insulinoma_selective_splenic_arteriography.png': "PubMed Central · PMC11532048 (Εκλεκτική σπληνική αρτηριογραφία με υπεραγγειακή κηλίδα ινσουλινώματος)",
    'q2977_insulinoma_ct_laparoscopic_ious.png': "PubMed Central · PMC11688255 (Πολυεπίπεδη CT, λαπαροσκοπική διερεύνηση παγκρέατος και διεγχειρητικό υπερηχογράφημα IOUS)",
    'q2978_parathyroid_adenoma_retrotracheal_ct.png': "PubMed Central · PMC11752403 (Αξονική τομογραφία τραχήλου και άνω μεσοθωρακίου εντοπισμού οπισθοτραχειακού αδενώματος παραθυρεοειδούς)",
    'q2978_parathyroid_ectopic_sestamibi_spect_ct.png': "PubMed Central · PMC11752403 (99mTc-Sestamibi SPECT/CT εντοπισμού έκτοπου μεσοθωρακικού/οπισθοτραχειακού αδενώματος παραθυρεοειδούς)",
    'q2978_parathyroid_missed_left_adenoma_ct.png': "PubMed Central · PMC12225311 (Αξονική τομογραφία τραχήλου από 18F-Fluorocholine εντοπισμού διαφυγόντος αριστερού αδενώματος παραθυρεοειδούς)",
    'q2978_parathyroid_intraoperative_resection.png': "PubMed Central · PMC11838804 (Διεγχειρητική ενδοσκοπική παραθυρεοειδεκτομή)",
    'q2979_calcium_homeostasis_pth_axis.png': "PubMed Central · PMC11336440 (Άξονας ομοιόστασης ασβεστίου: παραθορμόνη PTH, βιταμίνη D, οστά, νεφροί και έντερο)",
    'q2979_hyperparathyroidism_pepper_pot_skull_hand_xray.png': "PubMed Central · PMC10226359 (Υποπεριοστική φαλαγγική απορρόφηση και κρανίο «pepper-pot» σε υπερπαραθυρεοειδισμό)",
    'q2979_hypocalcemia_trousseau_carpopedal_spasm.png': "PubMed Central · PMC6658147 (Καρποποδικός σπασμός / σημείο Trousseau σε οξεία υπασβεστιαιμία)",
    'q2979_parathyroid_adenoma_ultrasound_doppler.png': "PubMed Central · PMC11274996 (Υπερηχογράφημα τραχήλου και έγχρωμο Doppler εντοπισμού μονήρους αδενώματος παραθυρεοειδούς)",
    'q2979_parathyroid_adenoma_spect_ct_neck.png': "PubMed Central · PMC11604362 (Προεγχειρητική CT τραχήλου και SPECT/CT εντοπισμού αδενώματος παραθυρεοειδούς οπισθιοέσω του θυρεοειδικού λοβού)",
    'q1760_parietal_cell_acid_secretion_pathways.png': "PubMed Central · PMC8058681 (Κυτταρικές οδοί έκκρισης HCl από το τοιχωματικό κύτταρο: H2/cAMP, M3, CCK2 και H+/K+-ATPάση)",
    'q1760_cephalic_gastric_phases_hcl_secretion.png': "PubMed Central · PMC11492126 (Κεφαλική και γαστρική φάση έκκρισης γαστρικού οξέος: άξονας εγκεφάλου-πνευμονογαστρικού-άντρου-σώματος)",
    'q1760_duodenal_peptic_ulcer_egd.png': "PubMed Central · PMC12850843 (Ενδοσκόπηση ανώτερου πεπτικού EGD με καλοήθες πεπτικό έλκος δωδεκαδακτύλου)",
    'q1760_perforated_peptic_ulcer_pneumoperitoneum_ct.png': "PubMed Central · PMC11185873 (Αξονική τομογραφία κοιλίας με πνευμοπεριτόναιο από διάτρηση πεπτικού έλκους)",
    'q1761_malignant_gastric_ulcer_egd.png': "PubMed Central · PMC12285482 (Ενδοσκόπηση ανώτερου πεπτικού EGD κακοήθους γαστρικού έλκους ελάσσονος τόξου)",
    'q1761_gastric_carcinoma_eus_wall_layers.png': "PubMed Central · PMC11565008 (Ενδοσκοπικό υπερηχογράφημα EUS γαστρικού καρκινώματος με διήθηση τοιχωματικών στιβάδων)",
    'q1761_gastric_carcinoma_lesser_curvature_ct.png': "PubMed Central · PMC12285482 (Στεφανιαία αξονική τομογραφία κοιλίας με σκιαγραφικό σε καρκίνωμα ελάσσονος τόξου στομάχου)",
    'q1761_gastric_cancer_d2_lymphadenectomy_intraop.png': "PubMed Central · PMC13317091 (Διεγχειρητική άποψη λεμφαδενεκτομής D2 σε γαστρικό καρκίνο: LGA, CHA, SA και λεμφαδενικοί σταθμοί)",
    'q1762_vagus_nerve_branches_gastrectomy.png': "PubMed Central · PMC6441774 (Λαπαροσκοπική αναγνώριση και νευροπαρακολούθηση κλάδων πνευμονογαστρικού νεύρου)",
    'q1762_parietal_cell_hk_atpase_immunofluorescence.png': "PubMed Central · PMC8697999 (Ανοσοφθορισμός γαστρικού βλεννογόνου με εντόπιση H+/K+-ATPάσης και Na+/K+-ATPάσης)",
    'q1762_gastric_antrum_peptic_ulcer_egd.png': "PubMed Central · PMC12286107 (Ενδοσκόπηση ανώτερου πεπτικού EGD ενεργού πεπτικού έλκους γαστρικού άντρου)",
    'q1762_gastric_emptying_scintigraphy.png': "PubMed Central · PMC10284173 (Ραδιοϊσοτοπικό σπινθηρογράφημα γαστρικής κένωσης με διαδοχικές λήψεις)",
    'q1763_early_gastric_cancer_egd_nbi.png': "PubMed Central · PMC10930798 (Ενδοσκόπηση λευκού φωτός και μεγενθυντική NBI πρώιμου γαστρικού καρκίνου)",
    'q1763_gastric_wall_layers_eus.png': "PubMed Central · PMC11004393 (Ενδοσκοπικό υπερηχογράφημα EUS στιβάδων γαστρικού τοιχώματος σε πρώιμο καρκίνο)",
    'q1763_advanced_gastric_cancer_liver_metastases_ct.png': "PubMed Central · PMC11659121 (Αξονική τομογραφία με σκιαγραφικό προχωρημένου γαστρικού αδενοκαρκινώματος με ηπατικές μεταστάσεις)",
    'q1763_gastric_cancer_fdg_pet_ct.png': "PubMed Central · PMC11659121 (Τομογραφία 18F-FDG PET/CT σταδιοποίησης γαστρικού αδενοκαρκινώματος)",
    'q1764_gastrinoma_triangle_passaro.png': "Ιατρική Εικονογράφηση · Τρίγωνο Γαστρινώματος (Τρίγωνο του Passaro — Ανατομικά όρια και εντόπιση)",
    'q1764_zes_hypertrophic_gastric_folds_egd.png': "PubMed Central · PMC7700994 (Ενδοσκόπηση ανώτερου πεπτικού με υπερτροφικές γαστρικές πτυχές σε σύνδρομο Zollinger-Ellison)",
    'q1764_gastrinoma_arterial_ct.png': "PubMed Central · PMC10507545 (Αρτηριακή φάση αξονικής τομογραφίας κοιλίας και PET υπεραγγειακού γαστρινώματος)",
    'q1764_gastrinoma_ga68_dotatate_pet_ct.png': "PubMed Central · PMC7816826 (68Ga-DOTATATE PET/CT εντοπισμού γαστρινώματος)",
    'q1765_gastric_lymphoma_egd_eus.png': "PubMed Central · PMC5376472 (Ενδοσκόπηση EGD και ενδοσκοπικό υπερηχογράφημα EUS πρωτοπαθούς γαστρικού λεμφώματος)",
    'q1765_gastric_lymphoma_barium_upper_gi.png': "PubMed Central · PMC9257741 (Βαριούχο γεύμα ανώτερου πεπτικού σε πρωτοπαθές γαστρικό λέμφωμα)",
    'q1765_gastric_lymphoma_ct_wall_thickening.png': "PubMed Central · PMC13127174 (Αξονική τομογραφία με σκιαγραφικό γαστρικού λεμφώματος με διάχυτη πάχυνση τοιχώματος)",
    'q1765_gastric_dlbcl_fdg_pet_ct.png': "PubMed Central · PMC8746905 (18F-FDG PET/CT σταδιοποίησης και ανταπόκρισης στη θεραπεία σε γαστρικό DLBCL λέμφωμα)",
    'q1766_stomach_duodenum_arterial_supply.png': "Ιατρική Εικονογράφηση · Αρτηριακή αιμάτωση στομάχου και δωδεκαδακτύλου (Κοιλιακός άξονας και αναστομώσεις)",
    'q1766_dieulafoy_active_bleeding_egd.png': "PubMed Central · PMC10924729 (Ενδοσκόπηση ανώτερου πεπτικού ενεργώς αιμορραγούσας βλάβης Dieulafoy)",
    'q1766_gda_bleeding_dsa_embolization.png': "PubMed Central · PMC11264646 (Εκλεκτική ψηφιακή αγγειογραφία DSA εξαγγείωσης και εμβολισμού με coils γαστροδωδεκαδακτυλικής αρτηρίας)",
    'q1766_gda_pseudoaneurysm_cta.png': "PubMed Central · PMC11658869 (Στεφανιαία MIP αξονική αγγειογραφία CTA ψευδοανευρύσματος γαστροδωδεκαδακτυλικής αρτηρίας)",
    'q1767_melanoma_gastric_metastasis_egd.png': "PubMed Central · PMC6087584 (Ενδοσκόπηση ανώτερου πεπτικού γαστρικής μετάστασης από κακόηθες μελάνωμα)",
    'q1767_breast_lobular_linitis_plastica_egd.png': "PubMed Central · PMC10497422 (Ενδοσκόπηση δευτεροπαθούς πλαστικής λινίτιδας από μεταστατικό καρκίνο μαστού)",
    'q1767_melanoma_gi_target_intussusception_ct.png': "PubMed Central · PMC11439469 (Αξονική τομογραφία με σκιαγραφικό μεταστατικού μελανώματος γαστρεντερικού με σημείο στόχου)",
    'q1767_melanoma_wholebody_fdg_pet_ct.png': "PubMed Central · PMC8724662 (Ολοσωματική 18F-FDG PET/CT μεταστατικού μελανώματος)",
    'q1768_celiac_scalloped_duodenal_folds_egd.png': "PubMed Central · PMC6374975 (Ενδοσκόπηση δωδεκαδακτύλου με οδοντωτές πτυχές σε κοιλιοκάκη)",
    'q1768_small_bowel_angiodysplasia_vce.png': "PubMed Central · PMC8067254 (Ενδοσκόπηση με βιντεοκάψουλα αγγειοδυσπλασίας λεπτού εντέρου)",
    'q1768_afferent_loop_syndrome_ct.png': "PubMed Central · PMC9035941 (Αξονική τομογραφία με σκιαγραφικό συνδρόμου προσαγωγού έλικας)",
    'q1768_duodenal_perforation_pneumoperitoneum_cxr.png': "PubMed Central · PMC7542763 (Όρθια ακτινογραφία θώρακος και κοιλίας με αμφοτερόπλευρο πνευμοπεριτόναιο)",
    'q1768_duodenal_ulcer_gda_extravasation_cta.png': "PubMed Central · PMC11570892 (Αξονική αγγειογραφία CTA MIP ενεργού εξαγγείωσης από γαστροδωδεκαδακτυλική αρτηρία)",
    'q1769_linitis_plastica_barium_leather_bottle.png': "PubMed Central · PMC4665745 (Ακτινοσκοπική διάβαση διπλής αντίθεσης πλαστικής λινίτιδας / «δερμάτινος ασκός»)",
    'q1769_gastric_adenocarcinoma_chromoendoscopy.png': "PubMed Central · PMC10615163 (Ενδοσκόπηση λευκού φωτός και χρωμοενδοσκόπηση με indigo-carmine γαστρικού αδενοκαρκινώματος)",
    'q1769_gastric_adenocarcinoma_ct_thickening.png': "PubMed Central · PMC11745184 (Αξονική τομογραφία με σκιαγραφικό διάχυτου γαστρικού αδενοκαρκινώματος και περιγαστρικής διήθησης)",
    'q1769_gastric_carcinoma_eus_lymph_nodes.png': "PubMed Central · PMC8881163 (Ενδοσκοπικό υπερηχογράφημα EUS διήθησης τοιχώματος και λεμφαδένων σε γαστρικό καρκίνωμα)",
    'q1770_gastric_intestinal_metaplasia_light_blue_crest_nbi.png': "PubMed Central · PMC7385595 (Μεγενθυντική ενδοσκόπηση NBI γαστρικής εντερικής μετάπλασης με σημείο light blue crest)",
    'q1770_gastric_cancer_barium_filling_defect.png': "PubMed Central · PMC10034810 (Βαριούχο γεύμα ανώτερου πεπτικού και αξονική τομογραφία καρκινώματος γαστρικού άντρου)",
    'q1770_gastric_cancer_omental_caking_ct.png': "PubMed Central · PMC6006599 (Αξονική τομογραφία κοιλίας με διήθηση επιπλόου / omental caking σε γαστρικό αδενοκαρκίνωμα)",
    'q1770_gastric_cancer_eus_t1_vs_t2_layers.png': "PubMed Central · PMC9782842 (Ενδοσκόπηση και EUS σταδιοποίησης γαστρικού καρκινώματος κατά στιβάδες m/sm/pm/s)",
        'q1771_forrest_classification_stigmata_egd.png': "PubMed Central · PMC9139956 (Ενδοσκοπική ταξινόμηση Forrest αιμορραγούντος πεπτικού έλκους — Ia/Ib, IIa, IIb)",
        'q1771_peptic_ulcer_hemoclip_hemostasis_egd.png': "PubMed Central · PMC9649552 (Ενδοσκοπική αιμόσταση αιμορραγούντος πεπτικού έλκους με μεταλλικά clips / hemoclips)",
        'q1771_esophageal_varices_band_ligation_egd.png': "PubMed Central · PMC5967289 (Ενδοσκοπική απολίνωση κιρσών οισοφάγου με ελαστικούς δακτυλίους - EVL)",
        'q1771_gda_bleeding_dsa_coil_embolization.png': "PubMed Central · PMC10800679 (Εκλεκτική αγγειογραφία DSA κοιλιακού άξονα/GDA με εξαγγείωση και εμβολισμό με coils)",
        'q1772_zollinger_ellison_duodenal_ulcers_egd.png': "PubMed Central · PMC8757942 (Ενδοσκόπηση EGD σοβαρών δωδεκαδακτυλικών ελκών σε σύνδρομο Zollinger-Ellison)",
        'q1772_gastrinoma_dotatate_pet_ct.png': "PubMed Central · PMC9849991 (68Ga-DOTATATE PET/CT γαστρινώματος με παχυσμένες γαστρικές πτυχές και ηπατικές μεταστάσεις)",
        'q1772_gastrinoma_arterial_ct.png': "PubMed Central · PMC10864482 (Αξονική τομογραφία με σκιαγραφικό οζιδίου στο τρίγωνο του γαστρινώματος)",
        'q1772_gastrinoma_pnet_eus.png': "PubMed Central · PMC10481486 (Ενδοσκοπικό υπερηχογράφημα EUS και ελαστογραφία παγκρεατικού νευροενδοκρινικού όγκου)",
        'q1773_gastrocolic_fistula_barium_study.png': "PubMed Central · PMC11378216 (Ακτινοσκοπική διάβαση ανώτερου πεπτικού με σκιαγραφικό γαστροκολικού συριγγίου)",
        'q1773_gastrocolic_fistula_egd.png': "PubMed Central · PMC6188725 (Ενδοσκόπηση EGD ευρέος στομίου γαστροκολικού συριγγίου με κοπρανώδες υγρό)",
        'q1773_gastrocolic_fistula_ct_coronal.png': "PubMed Central · PMC11378216 (Στεφανιαία αξονική τομογραφία κοιλίας συριγγώδους πόρου γαστροκολικού συριγγίου)",
        'q1773_gastrocolic_fistula_colonoscopy.png': "PubMed Central · PMC6188725 (Κολονοσκόπηση κολικού στομίου γαστροκολικού συριγγίου)",
        'q1774_h_pylori_giemsa_ihc_histology.png': "PubMed Central · PMC11967533 (Ιστολογία γαστρικής βιοψίας με χρώση Giemsa και ανοσοϊστοχημεία για Helicobacter pylori)",
        'q1774_h_pylori_gastritis_egd_nbi.png': "PubMed Central · PMC7807129 (Ενδοσκόπηση EGD και NBI γαστρίτιδας σχετιζόμενης με Helicobacter pylori)",
        'q1774_h_pylori_malt_lymphoma_egd.png': "PubMed Central · PMC10063354 (Ενδοσκόπηση EGD και ιστολογία γαστρικού MALT λεμφώματος σχετιζόμενου με H. pylori)",
        'q1774_duodenal_ulcer_perforation_pneumoperitoneum_cxr.png': "PubMed Central · PMC7060911 (Όρθια ακτινογραφία θώρακος με αμφοτερόπλευρο υποδιαφραγματικό πνευμοπεριτόναιο)",
        'q1775_gastric_stasis_upper_gi_barium.png': "PubMed Central · PMC11612805 (Ακτινοσκοπική διάβαση ανώτερου πεπτικού με γαστρική στάση και υγροαερικό επίπεδο)",
        'q1775_gastroparesis_scintigraphy_99mtc.png': "PubMed Central · PMC11232722 (Σπινθηρογράφημα γαστρικής κένωσης 99mTc με σοβαρή γαστροπάρεση στις 4 ώρες)",
        'q1775_gastric_phytobezoar_ulcer_egd.png': "PubMed Central · PMC11459279 (Ενδοσκόπηση EGD μεγάλου γαστρικού φυτοπιλήματος bezoar και έλκους πίεσης)",
        'q1775_gastric_distension_bezoar_ct.png': "PubMed Central · PMC11612802 (Αξονική τομογραφία κοιλίας με γαστρική διάταση και ενδοαυλικό bezoar)",
        'q1776_highly_selective_vagotomy_anatomy.png': "Ιατρική Χειρουργική Ανατομία · Υπερεκλεκτική βαγοτομή (Ηπατικός, κοιλιακός κλάδος και νεύρο Latarjet)",
        'q1776_gastric_perforation_pneumoperitoneum_ct.png': "PubMed Central · PMC7452593 (Αξονική τομογραφία κοιλίας με γαστρική διάτρηση και πνευμοπεριτόναιο)",
        'q1776_normal_gastric_emptying_scintigraphy.png': "PubMed Central · PMC11232722 (Σπινθηρογράφημα γαστρικής κένωσης 99mTc — Διατηρημένη φυσιολογική κένωση)",
        'q1776_gastric_phytobezoar_mottled_gas_ct.png': "PubMed Central · PMC10667765 (Αξονική τομογραφία κοιλίας γαστρικού φυτοπιλήματος με σπογγώδες πρότυπο αέρα)",
        'q1777_normal_oxyntic_gastric_mucosa_he.png': "PubMed Central · PMC8942688 (Φυσιολογικός οξυντικός γαστρικός βλεννογόνος H&E — Τοιχωματικά και κύρια κύτταρα)",
        'q1777_pernicious_anemia_hypersegmented_neutrophil.png': "PubMed Central · PMC7245653 (Επίχρισμα περιφερικού αίματος — Υπερκατάτμητο ουδετερόφιλο και ωοειδή μακροκύτταρα)",
        'q1777_autoimmune_atrophic_gastritis_egd.png': "PubMed Central · PMC9938402 (Ενδοσκόπηση EGD αυτοάνοσης ατροφικής γαστρίτιδας και γαστρικών NETs τύπου I)",
        'q1777_gastric_outlet_obstruction_ct.png': "PubMed Central · PMC11327469 (Αξονική τομογραφία κοιλίας απόφραξης γαστρικής εξόδου με έντονη διάταση στομάχου)",
        'q1777_peptic_ulcer_perforation_free_air_fluid_ct.png': "PubMed Central · PMC7394140 (Αξονική τομογραφία κοιλίας διάτρησης πεπτικού έλκους — Πνευμοπεριτόναιο και ελεύθερο υγρό)",
        'q1778_electrogastrography_3cpm_vs_bradygastria.png': "PubMed Central · PMC10137512 (Ηλεκτρογαστρογράφημα EGG — Φυσιολογικός ρυθμός 3 cpm έναντι βραδυγαστρίας και ταχυγαστρίας)",
        'q1778_gastric_antral_ultrasound_retention.png': "PubMed Central · PMC10910806 (Υπερηχογράφημα γαστρικού άντρου — Κενό άντρο έναντι κατακράτησης υγρών και στερεών)",
        'q1778_gastrinoma_pancreas_liver_ct.png': "PubMed Central · PMC10577390 (Αξονική τομογραφία κοιλίας γαστρινώματος και ηπατικών μεταστάσεων σε σύνδρομο Zollinger-Ellison)",
        'q1778_g_poem_pyloromyotomy_endoscopy.png': "PubMed Central · PMC10052481 (Ενδοσκοπική πυλωρομυοτομή G-POEM — Υποβλεννογόνια σήραγγα, μυοτομή και σύγκλειση με clips)",
        'q1779_parietal_ecl_cell_signaling.png': "PubMed Central · PMC10912447 (Ανατομία γαστρικών αδένων άντρου και σώματος: κατανομή G κυττάρων, τοιχωματικών και ECL κυττάρων)",
        'q1779_hypertrophic_gastric_folds_egd.png': "PubMed Central · PMC7700994 (Ενδοσκόπηση EGD έντονα υπερτροφικών γαστρικών πτυχών)",
        'q1779_gastrinoma_arterial_hypervascular_ct.png': "PubMed Central · PMC9380295 (Αξονική τομογραφία αρτηριακής φάσης υπεραγγειακού νευροενδοκρινούς όγκου δωδεκαδακτύλου/παγκρέατος)",
        'q1779_gastrinoma_dotatate_pet_ct_uptake.png': "PubMed Central · PMC9380295 (68Ga-DOTATATE PET/CT με έντονη εστιακή πρόσληψη από γαστρίνωμα)",
        'q1779_pnet_pancreatic_duct_eus.png': "PubMed Central · PMC11866312 (Ενδοσκοπικό υπερηχογράφημα EUS, ελαστογραφία και ενίσχυση αντίθεσης PNET πλησίον παγκρεατικού πόρου)",
        'q1780_gi_fluid_balance_diagram.png': "PubMed Central · PMC12620780 (Αξονική τομογραφία κοιλίας με τεράστια διάταση στομάχου και κατακράτηση υγρών σε απόφραξη ανώτερου πεπτικού)",
        'q1780_metabolic_alkalosis_paradoxical_aciduria.png': "PubMed Central · PMC11449378 (Κλινική εικόνα ορατού γαστρικού περισταλτικού κύματος σε πυλωρική στένωση με υποχλωραιμική υποκαλιαιμική αλκάλωση)",
        'q1780_adult_goo_distended_stomach_ct.png': "PubMed Central · PMC11418109 (Αξονική τομογραφία κοιλίας ενήλικα με απόφραξη γαστρικής εξόδου και διάταση στομάχου)",
        'q1780_hypertrophic_pyloric_stenosis_us.png': "PubMed Central · PMC11199212 (Υπερηχογράφημα βρέφους με υπερτροφική πυλωρική στένωση — πάχος μυός 4,1 mm, μήκος 20,0 mm)",
        'q1780_pyloric_stenosis_string_sign_ugi.png': "PubMed Central · PMC10869319 (Διάβαση ανώτερου πεπτικού με σκιαγραφικό — Σημείο χορδής / string sign σε πυλωρική στένωση)",
        'q1781_erosion_vs_ulcer_vs_perforation_depth.png': "PubMed Central · PMC12215094 (Ενδοσκοπική όψη και χειρουργικό παρασκεύασμα διατιτραίνοντος γαστρικού έλκους)",
        'q1781_perforation_subdiaphragmatic_free_air_cxr.png': "PubMed Central · PMC11026102 (Όρθια ακτινογραφία θώρακος με μηνοειδές υποδιαφραγματικό πνευμοπεριτόναιο)",
        'q1781_perforation_lung_soft_tissue_ct.png': "PubMed Central · PMC10959728 (Αξονική τομογραφία άνω κοιλίας σε παράθυρο πνεύμονα και μαλακών μορίων με πνευμοπεριτόναιο)",
        'q1781_laparoscopic_graham_omental_patch.png': "PubMed Central · PMC6372872 (Λαπαροσκοπική αποκατάσταση διάτρησης δωδεκαδακτύλου με επιπλοοπλαστική κατά Graham)",
        'q1781_sealed_duodenal_perforation_ct.png': "PubMed Central · PMC11026102 (Αξονική και στεφανιαία τομή CT εντοπισμένης διάτρησης δωδεκαδακτύλου / sealed perforation)",
        'q1782_oxyntic_glands_vs_intestinal_metaplasia.png': "PubMed Central · PMC6587291 (Ιστολογία H&E — Φυσιολογικοί οξυντικοί αδένες έναντι εντερικής μεταπλασίας με καλυκοειδή κύτταρα)",
        'q1782_chronic_atrophic_gastritis_kimura_takemoto_egd.png': "PubMed Central · PMC11967481 (Ενδοσκοπική ταξινόμηση Kimura-Takemoto χρόνιας ατροφικής γαστρίτιδας C-1 έως O-3)",
        'q1782_gastric_adenocarcinoma_wall_thickening_ct.png': "PubMed Central · PMC11057026 (Αξονική τομογραφία με σκιαγραφικό πάχυνσης γαστρικού τοιχώματος από αδενοκαρκίνωμα και ηπατικών μεταστάσεων)",
        'q1782_early_gastric_cancer_5layer_eus.png': "PubMed Central · PMC8110219 (Ενδοσκόπηση EGD και EUS 5 στιβάδων γαστρικού τοιχώματος σε πρώιμο γαστρικό καρκίνο)",
        'q1782_post_gastrectomy_contrast_swallow.png': "PubMed Central · PMC10806227 (Διάβαση ανώτερου πεπτικού με σκιαγραφικό μετά από γαστρεκτομή — Βατή αναστόμωση χωρίς διαφυγή)",
        'q1783_gastrinoma_triangle_passaro_borders.png': "PubMed Central · PMC8380762 (Ενδοσκοπική εικόνα βαριάς ελκωτικής οισοφαγίτιδας και πεπτικών βλαβών από γαστρίνωμα / σύνδρομο Zollinger-Ellison)",
        'q1783_gastrinoma_arterial_phase_ct.png': "PubMed Central · PMC9525490 (Αξονική τομογραφία προ και κατά την αρτηριακή φάση υπεραγγειακού παγκρεατικού NET)",
        'q1783_gastrinoma_dotatate_pet_ct_zes.png': "PubMed Central · PMC11645528 (68Ga-DOTATATE PET/CT νευροενδοκρινούς όγκου σε σύνδρομο Zollinger-Ellison)",
        'q1783_total_gastrectomy_roux_en_y_schematic.png': "PubMed Central · PMC12484214 (Αξονική τομογραφία και ακτινοσκοπική διάβαση μετά από ολική γαστρεκτομή με αναστόμωση Roux-en-Y)",
        'q1783_roux_en_y_gastrografin_swallow.png': "PubMed Central · PMC10368299 (Μετεγχειρητική διάβαση με υδατοδιαλυτό σκιαγραφικό Gastrografin μετά ολική γαστρεκτομή Roux-en-Y)",
        'q1784_gastric_operations_dumping_risk.png': "Wikimedia Commons · Distal gastrectomy with Billroth 2 (Χειρουργική ανατομία περιφερικής γαστρεκτομής κατά Billroth II)",
        'q1784_early_vs_late_dumping_pathophysiology.png': "PubMed Central · PMC12525866 (Παθοφυσιολογία πρώιμου συνδρόμου dumping via VIP/PYY/NT και όψιμου dumping via GLP-1 και ινσουλίνη)",
        'q1784_rapid_gastric_emptying_dumping_scintigraphy.png': "PubMed Central · PMC6663054 (Σπινθηρογράφημα γαστρικής κένωσης 99mTc με ταχύτατη κένωση T1/2 = 4,99 min σε σύνδρομο dumping)",
        'q1784_post_gastrectomy_dumping_ugi_fluoroscopy.png': "PubMed Central · PMC6663054 (Ακτινοσκοπική διάβαση ανώτερου πεπτικού μετά μερική γαστρεκτομή με ταχεία διέλευση στη νήστιδα)",
    'q1785_zes_parietal_cell_pharmacology.png': "PubMed Central · PMC11309866 (Ενδοσκοπική εικόνα στομάχου σε χρόνια χορήγηση αναστολέων αντλίας πρωτονίων)",
    'q1785_zes_duodenal_ulcers_egd.png': "PubMed Central · PMC10507545 (Ενδοσκόπηση ανώτερου πεπτικού EGD βαθέων δωδεκαδακτυλικών ελκών σε σύνδρομο Zollinger-Ellison)",
    'q1785_gastrinoma_pnet_mri.png': "PubMed Central · PMC9525490 (Μαγνητική τομογραφία MRI κοιλίας T1/T2/DWI/MRCP παγκρεατικού νευροενδοκρινούς όγκου / γαστρινώματος)",
    'q1785_gastrinoma_submucosal_eus.png': "PubMed Central · PMC12062553 (Ενδοσκοπικό υπερηχογράφημα EUS με απεικόνιση ροής μικρού παγκρεατικού νευροενδοκρινούς όγκου)",
    'q1785_whipple_pancreaticoduodenectomy_schematic.png': "PubMed Central · PMC10827342 (Ανατομική εικονογράφηση επέμβασης Whipple: όρια εκτομής και ανακατασκευή)",
    'q1786_gastric_oxyntic_vs_pyloric_glands.png': "PubMed Central · PMC8005816 (Ανοσοφθορισμός γαστρικού άντρου με κύτταρα G έκκρισης γαστρίνης)",
    'q1786_parietal_cell_intracellular_signaling.png': "PubMed Central · PMC11761918 (Ιστολογική εικόνα H&E οξυντικών αδένων στομάχου με τοιχωματικά κύτταρα)",
    'q1786_gastric_net_submucosal_eus.png': "PubMed Central · PMC8460941 (Ενδοσκοπικό υπερηχογράφημα EUS καλά περιγεγραμμένου υποηχογενούς γαστρικού NET)",
    'q1786_zes_gastrinoma_coronal_ct.png': "PubMed Central · PMC10926117 (Στεφανιαία αξονική τομογραφία με σκιαγραφικό γαστρινώματος σε σύνδρομο Zollinger-Ellison)",
    'q1787_pneumoperitoneum_erect_cxr.png': "PubMed Central · PMC10997878 (Όρθια ακτινογραφία θώρακος με υποδιαφραγματικό ελεύθερο αέρα / πνευμοπεριτόναιο)",
    'q1787_pneumoperitoneum_supine_falciform_xray.png': "PubMed Central · PMC3162727 (Ύπτια ακτινογραφία κοιλίας με σημείο δρεπανοειδούς συνδέσμου / falciform ligament sign)",
    'q1787_perforated_duodenal_ulcer_ct.png': "PubMed Central · PMC11301569 (Αξονική τομογραφία με σκιαγραφικό διάτρησης δωδεκαδακτυλικού έλκους με εξωαυλικό αέρα)",
    'q1787_graham_patch_repair_schematic.png': "PubMed Central · PMC7660035 (Διεγχειρητική εικόνα διάτρησης δωδεκαδακτύλου και κινητοποίησης μείζονος επιπλόου)",
    'q1788_gastrinoma_triangle_passaro.png': "PubMed Central · PMC4921170 (Σπινθηρογράφημα In-111 Octreotide με εστιακή καθήλωση στο τρίγωνο του γαστρινώματος)",
    'q1788_gastrinoma_arterial_phase_ct.png': "PubMed Central · PMC9525490 (Αξονική τομογραφία αρτηριακής φάσης υπεραγγειούμενου νευροενδοκρινούς όγκου κεφαλής παγκρέατος)",
    'q1788_zes_ga68_dotatate_pet_ct.png': "PubMed Central · PMC12245307 (68Ga-DOTATATE PET/CT με έντονη εστιακή πρόσληψη σε δωδεκαδακτυλικό/παγκρεατικό NET)",
    'q1788_gastrinoma_laparotomy_localization.png': "PubMed Central · PMC4245667 (Αξονική τομογραφία και διεγχειρητικός εντοπισμός δωδεκαδακτυλικού γαστρινώματος)",
    'q1789_anterior_vs_posterior_duodenal_ulcer.png': "PubMed Central · PMC8139854 (Ενδοσκοπική εικόνα αιμορραγούντος δωδεκαδακτυλικού έλκους με αιμοστατικά κλιπ)",
    'q1789_subdiaphragmatic_free_air_cxr.png': "PubMed Central · PMC8216704 (Όρθια ακτινογραφία θώρακος με αμφοτερόπλευρο υποδιαφραγματικό ελεύθερο αέρα)",
    'q1789_duodenal_perforation_free_air_ct.png': "PubMed Central · PMC7793135 (Αξονική τομογραφία κοιλίας με ελεύθερο ενδοπεριτοναϊκό αέρα προσθίως του ήπατος)",
    'q1789_graham_omental_patch_intraoperative.png': "PubMed Central · PMC7660035 (Διεγχειρητική άποψη επιπλοοπλαστικής κατά Graham σε διάτρηση δωδεκαδακτυλικού έλκους)",
    'q1790_men1_men2a_men2b_comparison.png': "PubMed Central · PMC11828640 (Στεφανιαία MRI υπόφυσης με αδένωμα σε ασθενή με σύνδρομο MEN-1)",
    'q1790_parathyroid_sestamibi_spect_ct.png': "PubMed Central · PMC11703706 (Σπινθηρογράφημα 99mTc-Sestamibi και SPECT/CT έκτοπου μεσοθωρακικού και ορθότοπου παραθυρεοειδούς)",
    'q1790_parathyroid_4dct_arterial_washout.png': "PubMed Central · PMC8177685 (Τετραδιάστατη αξονική τομογραφία 4D-CT παραθυρεοειδούς με αρτηριακή ενίσχυση και φλεβική έκπλυση)",
    'q1790_men1_zes_hypervascular_pnet_ct.png': "PubMed Central · PMC12245307 (Αξονική τομογραφία αρτηριακής φάσης υπεραγγειακού παγκρεατικού/δωδεκαδακτυλικού NET)",
    'q1790_men1_subtotal_parathyroidectomy_thymectomy.png': "PubMed Central · PMC12243190 (Διεγχειρητική φωτογραφία παραθυρεοειδούς αδένα και παλίνδρομου λαρυγγικού νεύρου)",
    'q1791_zes_duodenal_ulcer_folds_egd.png': "PubMed Central · PMC7674545 (Ενδοσκόπηση ανώτερου πεπτικού EGD με δωδεκαδακτυλικά έλκη και οιδηματώδεις πτυχές σε ZES)",
    'q1791_gastrinoma_triphasic_ct.png': "PubMed Central · PMC8063702 (Τριφασική αξονική τομογραφία με σκιαγραφικό παγκρεατικού νευροενδοκρινούς όγκου)",
    'q1791_gastrinoma_dotatate_pet_ct.png': "PubMed Central · PMC11589347 (68Ga-DOTATATE PET/CT και MIP με έντονη εστιακή πρόσληψη σε παγκρεατικό NET)",
    'q1791_gastrinoma_pancreas_eus.png': "PubMed Central · PMC12062553 (Ενδοσκοπικό υπερηχογράφημα B-mode μικρού υποηχογενούς παγκρεατικού NET)",
    'q1792_bleeding_ulcer_forrest_iia_visible_vessel.png': "PubMed Central · PMC11180477 (Ενδοσκόπηση ανώτερου πεπτικού πεπτικού έλκους με ορατό αγγείο / Forrest IIA)",
    'q1792_bleeding_gastric_carcinoma_egd.png': "PubMed Central · PMC8876973 (Ενδοσκόπηση ανώτερου πεπτικού αιμορραγούντος ελκωμένου γαστρικού αδενοκαρκινώματος)",
    'q1792_esophageal_varices_egd.png': "PubMed Central · PMC12224665 (Ενδοσκόπηση ανώτερου πεπτικού κιρσών οισοφάγου)",
    'q1792_gda_bleeding_extravasation_angio.png': "PubMed Central · PMC9235422 (Εκλεκτική αγγειογραφία γαστροδωδεκαδακτυλικής αρτηρίας με ενεργό εξαγγείωση σκιαγραφικού)",
    'q1793_bezoar_post_gastrectomy_stasis.png': "PubMed Central · PMC10594844 (Αξονική τομογραφία κοιλίας με πίλημα μετά από γαστρεκτομή Billroth II)",
    'q1793_gastric_phytobezoar_egd.png': "PubMed Central · PMC11229917 (Ενδοσκόπηση EGD γαστρικού φυτοπιλήματος και συνοδού πιεστικού έλκους)",
    'q1793_bezoar_sbo_mottled_gas_ct.png': "PubMed Central · PMC8860496 (Στεφανιαία αξονική τομογραφία εντερικής απόφραξης από πίλημα με σπογγώδες πρότυπο αέρα)",
    'q1793_phytobezoar_endoscopic_fragmentation.png': "PubMed Central · PMC10310906 (Ενδοσκοπικός κατακερματισμός και αφαίρεση φυτοπιλήματος)",
    'q1793_rapunzel_trichobezoar_gastrotomy.png': "PubMed Central · PMC11726787 (Διεγχειρητική εξαγωγή γιγαντιαίου τριχοπιλήματος μέσω γαστροτομής σε σύνδρομο Rapunzel)",
    'q1794_polya_vs_hofmeister_billroth_ii.png': "PubMed Central · PMC10849266 (Δημοσιευμένο χειρουργικό σχήμα γαστρονηστιδικής αναστόμωσης Billroth II)",
    'q1794_afferent_loop_syndrome_ct.png': "PubMed Central · PMC8478987 (Στεφανιαία αξονική τομογραφία συνδρόμου προσιούσης έλικος μετά από γαστρεκτομή Billroth II)",
    'q1794_billroth_ii_two_lumens_egd.png': "PubMed Central · PMC10244303 (Ενδοσκόπηση EGD γαστρονηστιδικής αναστόμωσης Billroth II με προσιούσα και απαγωγό έλικα)",
    'q1794_duodenal_stump_leak_ct.png': "PubMed Central · PMC9259114 (Αξονική τομογραφία διαφυγής δωδεκαδακτυλικού κολοβώματος με εξωαυλικό αέρα και συλλογή υγρού)",
    'q1795_men1_zes_gastric_folds_net_egd.png': "PubMed Central · PMC8460941 (Ενδοσκόπηση ανώτερου πεπτικού: υπερτροφικές γαστρικές πτυχές και υποβλεννογόνιο οζίδιο γαστρικού νευροενδοκρινούς όγκου)",
    'q1795_men1_parathyroid_sestamibi_spect_ct.png': "PubMed Central · PMC7360288 (Σπινθηρογράφημα παραθυρεοειδών 99mTc-Sestamibi και SPECT/CT σε υπερπαραθυρεοειδισμό)",
    'q1795_men1_multifocal_pnet_arterial_ct.png': "PubMed Central · PMC12624287 (Αξονική τομογραφία αρτηριακής φάσης σε σύνδρομο MEN-1 με πολυεστιακούς νευροενδοκρινείς όγκους)",
    'q1795_men1_pancreatic_microadenomatosis_he.png': "PubMed Central · PMC6598297 (Ιστοπαθολογία H&E και ανοσοϊστοχημεία παγκρεατικής μικροαδενωμάτωσης σε MEN-1)",
        'q1796_parietal_cell_signaling_regulation.png': "PubMed Central · PMC11967455 (Ρύθμιση έκκρισης HCl από το τοιχωματικό κύτταρο μέσω ACh, γαστρίνης και ισταμίνης)",
        'q1796_gastric_emptying_scintigraphy_curve.png': "PubMed Central · PMC12490726 (Ραδιοϊσοτοπικό σπινθηρογράφημα γαστρικής κένωσης 99mTc με καμπύλη καθυστερημένης κένωσης)",
        'q1796_autoimmune_atrophic_gastritis_egd.png': "PubMed Central · PMC11967710 (Ενδοσκόπηση ανώτερου πεπτικού σε χρόνια αυτοάνοση ατροφική γαστρίτιδα σώματος-θόλου)",
        'q1796_billroth_ii_duodenal_bypass_ugi.png': "PubMed Central · PMC10244303 (Ακτινοσκοπική διάβαση ανώτερου πεπτικού με παράκαμψη δωδεκαδακτύλου μετά από Billroth II)",
        'q1796_gpoem_pyloromyotomy_egd.png': "PubMed Central · PMC13061516 (Ενδοσκοπική άποψη υποβλεννογόνιας σήραγγας και πυλωρομυοτομής κατά G-POEM)",
        'q1797_forrest_iia_visible_vessel_egd.png': "PubMed Central · PMC12534813 (Ενδοσκοπική εικόνα αιμορραγούντος γαστρικού και δωδεκαδακτυλικού έλκους κατά Forrest Ia/IIa)",
        'q1797_endoclips_ulcer_hemostasis_egd.png': "PubMed Central · PMC11877397 (Ενδοσκοπική αιμόσταση έλκους με τοποθέτηση μεταλλικών αιμοστατικών αγκτήρων - endoclips)",
        'q1797_gda_angiography_coil_embolization.png': "PubMed Central · PMC11938441 (Εκλεκτική αγγειογραφία γαστροδωδεκαδακτυλικής αρτηρίας με ψευδοανεύρυσμα και εμβολισμό με coils)",
        'q1797_vce_small_bowel_angiodysplasia.png': "PubMed Central · PMC12310308 (Ενδοσκόπηση με βιντεοκάψουλα PillCam SB3 που αναδεικνύει αγγειοδυσπλασία, έλκος και αιμορραγία λεπτού εντέρου)",
        'q1798_gave_watermelon_stomach_egd.png': "PubMed Central · PMC12444304 (Ενδοσκοπική εικόνα γαστρικής αγγειακής εκτασίας άντρου - GAVE / watermelon stomach προ και μετά APC)",
        'q1798_esophageal_varices_ebl_egd.png': "PubMed Central · PMC12595698 (Ενδοσκοπική άποψη κιρσών οισοφάγου με στίγματα πρόσφατης αιμορραγίας και απολίνωση με ελαστικούς δακτυλίους)",
        'q1798_rbc_scintigraphy_gi_bleeding.png': "PubMed Central · PMC6358573 (Δυναμικό σπινθηρογράφημα 99mTc-RBC με προοδευτική ενδοαυλική συγκέντρωση ραδιοφαρμάκου)",
        'q1798_aortoenteric_fistula_cta.png': "PubMed Central · PMC12673226 (Αξονική αγγειογραφία CTA κοιλίας σε δευτεροπαθές αορτοεντερικό συρίγγιο με απώλεια λιπώδους επιπέδου)",
        'q1799_johnson_type1_gastric_ulcer_egd.png': "PubMed Central · PMC8761870 (Ενδοσκόπηση χρόνιου γαστρικού έλκους στο έλασσον τόξο / γωνιαία εντομή κατά Johnson Type I)",
        'q1799_forrest_ia_gastric_ulcer_hemostasis.png': "PubMed Central · PMC12140839 (Ενδοσκόπηση σφύζουσας αρτηριακής αιμορραγίας γαστρικού έλκους Forrest Ia και θεραπευτική αιμόσταση)",
        'q1799_perforated_gastric_ulcer_pneumoperitoneum_ct.png': "PubMed Central · PMC12272768 (Αξονική τομογραφία κοιλίας ασθενούς με διάτρηση γαστρικού έλκους ελάσσονος τόξου και πνευμοπεριτόναιο)",
        'q1799_gastric_outlet_obstruction_ct.png': "PubMed Central · PMC11981338 (Αξονική τομογραφία κοιλίας με στένωση πυλωρού-δωδεκαδακτύλου και απόφραξη γαστρικής εξόδου)",
        'q1799_gastric_adenocarcinoma_wall_thickening_ct.png': "PubMed Central · PMC11031629 (Αξονική τομογραφία κοιλίας σε γαστρικό αδενοκαρκίνωμα με έντονη ασύμμετρη πάχυνση του τοιχώματος)",
        'q1800_volvulus_ct_closed_loop.png': "PubMed Central · PMC13716423 (Αξονική τομογραφία θώρακος-κοιλίας σε οξεία συστροφή στομάχου επί παρα-οισοφαγικής κήλης)",
        'q1800_volvulus_endo_fluoro.png': "PubMed Central · PMC13716423 (Ενδοσκοπική και ακτινοσκοπική εικόνα σπειροειδούς συστροφής στομάχου)",
        'q1800_volvulus_radiograph_endo.png': "PubMed Central · PMC13645970 (Απλή ακτινογραφία κοιλίας, ενδοσκόπηση και ακτινοσκόπηση σε γαστρική συστροφή)",
        'q1800_volvulus_intraop_ischemia.png': "PubMed Central · PMC13747569 (Διεγχειρητική εικόνα γαστρικής διάτασης και διατοιχωματικής νέκρωσης σε συστροφή στομάχου)",
        'q1801_pneumoperitoneum_erect_xray.png': "PubMed Central · PMC13416118 (Απλή ακτινογραφία σε όρθια θέση με αμφοτερόπλευρο υποδιαφραγματικό αέρα - πνευμοπεριτόναιο)",
        'q1801_duodenal_perf_ct_lesser_sac.png': "PubMed Central · PMC12440680 (Αξονική τομογραφία κοιλίας με πνευμοπεριτόναιο και αέρα στον ελάσσονα επιπλοϊκό θύλακο)",
        'q1801_duodenal_perf_intraop_d1.png': "PubMed Central · PMC12140785 (Διεγχειρητική ανάδειξη διάτρησης 1ης μοίρας δωδεκαδακτύλου D1 με εκροή χολής)",
        'q1801_graham_patch_repair.png': "PubMed Central · PMC11747607 (Χειρουργικό διάγραμμα αποκατάστασης κατά τροποποιημένο Graham patch)",
        'q1802_atrophic_border_egd.png': "PubMed Central · PMC6680010 (Ενδοσκοπικό ατροφικό όριο στο μείζον και έλασσον τόξο σε ατροφική γαστρίτιδα)",
        'q1802_kimura_takemoto_classification.png': "PubMed Central · PMC6680010 (Ενδοσκοπική ατροφική γαστρίτιδα κατά Kimura-Takemoto)",
        'q1802_ecl_hyperplasia_histology.png': "PubMed Central · PMC12781561 (Ιστοπαθολογία H&E και ανοσοϊστοχημεία υπερπλασίας κυττάρων ECL)",
        'q1802_correa_cascade_carcinogenesis.png': "PubMed Central · PMC13824295 (Καταρράκτης Correa: εξέλιξη από χρόνια/ατροφική γαστρίτιδα σε γαστρικό αδενοκαρκίνωμα)",
        'q1803_gastric_acid_vagal_gastrin.png': "PubMed Central · PMC6920182 (Υποδοχείς M3, CCK2, H2 και μεταφορείς τοιχωματικού κυττάρου)",
        'q1803_billroth_reconstructions.png': "PubMed Central · PMC9245895 (Αποκαταστάσεις Billroth I, Billroth II και Roux-en-Y μετά από αντρεκτομή)",
        'q1803_antrectomy_anastomosis_stapler.png': "PubMed Central · PMC9091015 (Στάδια γαστρονηστιδικής αναστόμωσης με συρραπτικό εργαλείο μετά από αντρεκτομή)",
        'q1803_antrectomy_final_anatomy.png': "PubMed Central · PMC9091015 (Λαπαροσκοπική εικόνα ολοκληρωμένης γαστρονηστιδικής αναστόμωσης)",
        'q1804_rygb_vs_normal_ercp.png': "PubMed Central · PMC8249251 (Ανατομία Roux-en-Y vs φυσιολογική προσπέλαση ERCP προς το φύμα Vater)",
        'q1804_b2_vs_rey_anatomy.png': "PubMed Central · PMC11604305 (Σύγκριση μετεγχειρητικών αναστομώσεων Billroth II και Roux-en-Y)",
        'q1804_rey_endoscopic_view.png': "PubMed Central · PMC11604305 (Ακτινοσκοπική πορεία εντεροσκοπίου σε αναστόμωση Roux-en-Y)",
        'q1804_b2_vs_rey_papilla_access.png': "PubMed Central · PMC11604305 (Ενδοσκοπικός καθετηριασμός φύματος Vater και ηπατικονηστιδικής αναστόμωσης)",
        'q1805_massive_blood_clots_view.png': "PubMed Central · PMC13521671 (Μαζική αιμορραγία ανωτέρου πεπτικού με κατακράτηση αίματος και θρόμβων)",
        'q1805_suction_overtube_clearance.png': "PubMed Central · PMC13521671 (Ενδοσκοπική αναρρόφηση και καθαρισμός αυλού σε επείγουσα γαστροσκόπηση)",
        'q1805_spurting_arterial_bleeding.png': "PubMed Central · PMC13811759 (Ενεργός σφύζουσα αρτηριακή αιμορραγία και αιμόσταση με clips)",
        'q1805_epinephrine_pub_hemostasis.png': "PubMed Central · PMC9341049 (Ενδοσκοπική αιμόσταση αιμορραγούντων ελκών κατά Forrest Ib, IIa και IIb)",
        'q1806_peg_pull_steps.png': "PubMed Central · PMC9157691 (Βήματα τοποθέτησης διαδερμικής ενδοσκοπικής γαστροστομίας PEG με τεχνική Pull)",
        'q1806_peg_pull_vs_introducer.png': "PubMed Central · PMC9157691 (Σχηματική σύγκριση τεχνικής Pull και Introducer στη γαστροστομία PEG)",
        'q1806_tbi_en_vs_pn_mortality.png': "PubMed Central · PMC13688120 (Λαπαροσκοπική εικόνα διαδερμικής τοποθέτησης γαστροστομίας PEG)",
        'q1806_peg_ct_positioning.png': "PubMed Central · PMC12665147 (Αξονική τομογραφία φυσιολογικής θέσης PEG και συνδρόμου buried bumper)",
        'q1807_preendoscopic_stabilization_algo.png': "PubMed Central · PMC12341858 (Αξονική τομογραφία πνευμοπεριτοναίου: απόλυτη αντένδειξη EGD)",
        'q1807_nvugib_management_algo.png': "PubMed Central · PMC13725116 (ΗΚΓ και προσωρινός βηματοδότης σε οξύ έμφραγμα μυοκαρδίου)",
        'q1807_acute_mi_ecg.png': "PubMed Central · PMC13717947 (ΗΚΓ 12 απαγωγών οξέος πρόσθιου εμφράγματος μυοκαρδίου STEMI)",
        'q1807_gi_bleeding_dapt_cardiac.png': "PubMed Central · PMC11809224 (Κίνδυνος γαστρεντερικής αιμορραγίας και καρδιαγγειακών συμβαμάτων σε ασθενείς με ΟΕΜ)",
        'q1808_stomach_arterial_supply.png': "PubMed Central · PMC13087664 (Λαπαροσκοπική και 3D-CTA απεικόνιση δεξιάς γαστροεπιπλοϊκής αρτηρίας)",
        'q1808_rgea_anatomy_diagram.png': "PubMed Central · PMC5355846 (Καθαρή 3D-CTA δεξιάς γαστροεπιπλοϊκής αρτηρίας)",
        'q1808_rgea_celiac_angiogram.png': "PubMed Central · PMC3741874 (Αρτηριογραφία κοιλιακού άξονα με ανάδειξη GDA και δεξιάς γαστροεπιπλοϊκής αρτηρίας)",
        'q1808_rgea_intraop_greater_curvature.png': "PubMed Central · PMC12651528 (Διεγχειρητικός φθορισμός ICG της δεξιάς γαστροεπιπλοϊκής αρτηρίας)",
        'q1809_stomach_cellular_anatomy.png': "PubMed Central · PMC7327232 (Κυτταρική ανατομία αδένων σώματος vs άντρου και επιφανειακά βλεννώδη κύτταρα)",
        'q1809_stomach_oxyntic_gland_schematic.png': "PubMed Central · PMC6920182 (Ανατομικές περιοχές στομάχου και οξυντικός αδένας με επιφανειακά βλεννώδη κύτταρα)",
        'q1809_antrum_vs_corpus_histology.png': "PubMed Central · PMC10082242 (Ιστολογία βλεννογόνου άντρου vs σώματος στομάχου με χρώση H&E)",
        'q1809_foveolar_mucous_histology.png': "PubMed Central · PMC13426524 (Ιστολογική εικόνα επιφανειακών βοθριακών βλεννοπαραγωγών κυττάρων στομάχου)",
        'q1810_pepsin_ph_stability_curve.png': "PubMed Central · PMC1552331 (Κλασικές καμπύλες δραστικότητας και σταθερότητας πεψίνης συναρτήσει του pH)",
        'q1810_pepsin_ph_temp_contours.png': "PubMed Central · PMC12996343 (Χάρτες ισοϋψών και 3D επιφάνειες δραστικότητας ανθρώπινης/χοίρειας πεψίνης vs pH)",
        'q1810_pepsin_digestion_ph_profile.png': "PubMed Central · PMC6920182 (Μικροσκοπία ανθρώπινου γαστρικού αδένα και χρώση pH)",
        'q1810_pepsin_ph_activity_curve.png': "PubMed Central · PMC12996343 (Θερμική αδρανοποίηση και φασματοσκοπία FTIR πεψίνης)",
        'q1811_gastric_secretion_phases_phys.png': "PubMed Central · PMC10656367 (Νευροενδοκρινικός μηχανισμός γαστρικής έκκρισης)",
        'q1811_neurohumoral_acid_regulation.png': "PubMed Central · PMC7327232 (Νευροορμονική ρύθμιση γαστρικής έκκρισης: κεφαλική, γαστρική και εντερική φάση)",
        'q1811_cellular_acid_control.png': "PubMed Central · PMC2297467 (Κεφαλική φάση έκκρισης κατά την εικονική σίτιση)",
        'q1811_parietal_ecl_receptors.png': "PubMed Central · PMC11761918 (Επίπεδα ACh, ισταμίνης, γαστρίνης και υποδοχέων AChR, H2R, CCKBR)",
        'q1812_somatostatin_gastric_acid.png': "PubMed Central · PMC12109247 (Αναστολή γαστρικής έκκρισης HCl από τη σωματοστατίνη μέσω SSTR2)",
        'q1812_somatostatin_hormones.png': "PubMed Central · PMC1770830 (Ανοσοϊστοχημεία G-κυττάρων γαστρίνης στο άντρο)",
        'q1812_antral_d_cells_ihc.png': "PubMed Central · PMC1770830 (Ανοσοϊστοχημεία D-κυττάρων σωματοστατίνης στον βλεννογόνο του άντρου)",
        'q1812_gut_hormones_nutrients.png': "PubMed Central · PMC12348040 (Διέγερση εντερογαστρονών GIP, CCK, GLP-1, PYY από θρεπτικά συστατικά)",
        'q1813_antacid_postprandial_ph.png': "PubMed Central · PMC13633034 (Ενδοσκοπική εξέλιξη γαστρικού έλκους)",
        'q1813_antacid_acid_exposure.png': "PubMed Central · PMC13633034 (Ενδοσκοπική αιμόσταση επιπλεγμένου γαστρικού έλκους)",
        'q1813_gastric_ulcer_active_egd.png': "PubMed Central · PMC13633034 (Ενδοσκοπική εικόνα ενεργού γαστρικού έλκους)",
        'q1813_gastric_ulcer_healing_egd.png': "PubMed Central · PMC13633034 (Ενδοσκοπική εικόνα επούλωσης γαστρικού έλκους)",
        'q1814_phytobezoar_ct.png': "PubMed Central · PMC12173564 (Αξονική τομογραφία μεγάλου γαστρικού φυτοπιλήματος)",
        'q1814_phytobezoar_egd.png': "PubMed Central · PMC12173564 (Ενδοσκοπική εικόνα γαστρικού φυτοπιλήματος και έλκους πίεσης)",
        'q1814_phytobezoar_fragmentation.png': "PubMed Central · PMC12173564 (Ενδοσκοπικός κατακερματισμός φυτοπιλήματος με λαβίδα, κάλαθο και βρόχο)",
        'q1814_phytobezoar_treatment_algo.png': "PubMed Central · PMC12173564 (Πλήρης ενδοσκοπική κάθαρση και επούλωση μετά από αφαίρεση φυτοπιλήματος)",
        'q1815_distal_esophageal_ulcer_egd.png': "PubMed Central · PMC13005919 (Ενδοσκοπική εικόνα πεπτικών ελκών κάτω οισοφάγου λόγω ΓΟΠΝ)",
        'q1815_meckel_ectopic_ulcer.png': "PubMed Central · PMC5610599 (Ιστοπαθολογία έκτοπου γαστρικού βλεννογόνου και έλκους σε απόφυση Meckel)",
        'q1815_meckel_laparoscopic.png': "PubMed Central · PMC5610599 (Λαπαροσκοπική εκτομή αιμορραγούσας απόφυσης Meckel στον τελικό ειλεό)",
        'q1815_peptic_ulcer_locations_table.png': "PubMed Central · PMC12341858 (Ενδοσκοπική ανάδειξη και σύγκλειση διατρηθέντος πεπτικού έλκους)",
        'q1816_achlorhydria_atrophic_egd.png': "PubMed Central · PMC9449610 (Ενδοσκοπική εικόνα αυτοάνοσης ατροφικής γαστρίτιδας με αχλωρυδρία)",
        'q1816_achlorhydria_histology_metaplasia.png': "PubMed Central · PMC13330512 (Ιστοπαθολογία σώματος στομάχου σε αχλωρυδρία: απώλεια τοιχωματικών και μεταπλασία)",
        'q1816_achlorhydria_gastric_nen.png': "PubMed Central · PMC9449610 (Γαστρικά νευροενδοκρινικά νεοπλάσματα λόγω υπεργαστριναιμίας από αχλωρυδρία)",
        'q1816_achlorhydria_ph_scale_table.png': "PubMed Central · PMC13615871 (Ενδοσκοπικά χαρακτηριστικά αυτοάνοσης γαστρίτιδας με αχλωρυδρία)",
        'q1817_pyloroplasty_longitudinal_incision.png': "PubMed Central · PMC13494911 (Διεγχειρητική επιμήκης τομή πυλωρού/στομάχου κατά Heineke-Mikulicz)",
        'q1817_pyloroplasty_transverse_closure.png': "PubMed Central · PMC13494911 (Διεγχειρητική εγκάρσια σύγκλειση πυλωροπλαστικής Heineke-Mikulicz)",
        'q1817_pyloroplasty_contrast_passage.png': "PubMed Central · PMC13494911 (Μετεγχειρητική ακτινοσκόπηση ελεύθερης διόδου μετά από πυλωροπλαστική)",
        'q1817_bleeding_pyloric_surgery_algo.png': "PubMed Central · PMC13494911 (Προεγχειρητική ενδοσκοπική όψη πριν από πυλωροπλαστική)",
        'q1818_duodenal_stump_fistula_egd.png': "PubMed Central · PMC11584285 (Ενδοσκοπική εικόνα ρήξης και συριγγίων δωδεκαδακτυλικού κολοβώματος)",
        'q1818_duodenal_stump_leak_fluoro.png': "PubMed Central · PMC11584285 (Ακτινοσκοπική διαφυγή σκιαγραφικού από ρήξη δωδεκαδακτυλικού κολοβώματος)",
        'q1818_duodenal_stump_dilation_ct.png': "PubMed Central · PMC12344922 (Αξονική τομογραφία μετεγχειρητικής διάτασης δωδεκαδακτυλικού κολοβώματος)",
        'q1818_roux_stump_blowout_table.png': "PubMed Central · PMC12991746 (Διεγχειρητική εικόνα ρήξης και συρραφής δωδεκαδακτυλικού κολοβώματος)",
        'q1819_duodenal_bulb_ulcer_egd.png': "PubMed Central · PMC13715370 (Ενδοσκοπική εικόνα έλκους βολβού δωδεκαδακτύλου πριν και μετά αιμόσταση)",
        'q1819_posterior_duodenal_ulcer_egd.png': "PubMed Central · PMC12140839 (Ενδοσκοπική και μακροσκοπική εικόνα οπίσθιου δωδεκαδακτυλικού έλκους)",
        'q1819_gastric_antral_ulcer_egd.png': "PubMed Central · PMC12820514 (Ενδοσκοπική πορεία επούλωσης πεπτικού έλκους σε φάση έξαρσης και ύφεσης)",
        'q1819_ulcer_pain_character_table.png': "PubMed Central · PMC12173583 (Οξύ δωδεκαδακτυλικό έλκος και ενδοσκοπική αιμόσταση)",
        'q1820_vagus_celiac_anatomy.png': "PubMed Central · PMC6028327 (Κοιλιακή κατανομή πρόσθιου και οπίσθιου πνευμονογαστρικού νεύρου)",
        'q1820_gastric_emptying_scintigraphy.png': "PubMed Central · PMC6646879 (Σπινθηρογράφημα γαστρικής κένωσης 4 ωρών: φυσιολογική vs καθυστερημένη)",
        'q1820_eus_celiac_plexus_neurolysis.png': "PubMed Central · PMC5836082 (Ενδοσκοπική υπερηχογραφική νευρόλυση κοιλιακού πλέγματος EUS-CPN)",
        'q1820_highly_selective_vagotomy.png': "PubMed Central · PMC10546111 (Υπερεκλεκτική βαγοτομή HSV με διατήρηση ηπατικού και κοιλιακού κλάδου)",
        'q1821_barium_malignant_gastric.png': "PubMed Central · PMC4665745 (Βαριούχο γεύμα στομάχου σε κακοήθη διηθητική στένωση/σκλήρυνση)",
        'q1821_egd_ulcerative_gastric_cancer.png': "PubMed Central · PMC10753630 (Ενδοσκοπική όψη εξελκωμένου γαστρικού καρκινώματος ελάσσονος τόξου)",
        'q1821_eus_gastric_wall_layers.png': "PubMed Central · PMC11565008 (Ενδοσκοπικό υπερηχογράφημα EUS στιβάδων γαστρικού τοιχώματος)",
        'q1821_d2_lymph_node_stations.png': "PubMed Central · PMC6060987 (Λεμφαδενικοί σταθμοί D1/D2 κατά Japanese Gastric Cancer Guidelines)",
        'q1822_dumping_pathophysiology.png': "PubMed Central · PMC7351708 (Παθοφυσιολογικό διάγραμμα πρώιμου και όψιμου συνδρόμου Dumping)",
        'q1822_dumping_ogtt_curve.png': "PubMed Central · PMC5371453 (Καμπύλη γλυκόζης και ινσουλίνης OGTT σε σύνδρομο Dumping)",
        'q1822_dumping_ugi_fluoroscopy.png': "PubMed Central · PMC9119775 (Ακτινοσκοπική διάβαση ανώτερου πεπτικού μετά γαστρενηστιδοστομία)",
        'q1822_dumping_roux_en_y_revision.png': "PubMed Central · PMC9121732 (Σχηματική και ακτινοσκοπική απεικόνιση ανακατασκευής Roux-en-Y)",
        'q1823_stress_ulcer_mucosal_defense.png': "PubMed Central · PMC13356852 (Παθοφυσιολογία διαταραχής βλεννογονικής άμυνας στομάχου)",
        'q1823_stress_gastritis_egd.png': "PubMed Central · PMC10158405 (Ενδοσκοπική εικόνα οξείας αιμορραγικής γαστρίτιδας)",
        'q1823_left_gastric_artery_embolization.png': "PubMed Central · PMC4199069 (Αγγειογραφία και εμβολισμός αριστερής γαστρικής αρτηρίας)",
        'q1823_gastrotomy_ulcer_suture.png': "PubMed Central · PMC4709458 (Διεγχειρητική γαστροτομή και συρραφή αιμορραγούντος έλκους θόλου)",
        'q1824_gastric_mucosal_layers_erosion.png': "PubMed Central · PMC10341309 (Στιβάδες γαστρικού βλεννογόνου και παθογένεση διάβρωσης/έλκους)",
        'q1824_acute_gastritis_erosions_egd.png': "PubMed Central · PMC13102369 (Ενδοσκοπική εικόνα οξείας διαβρωτικής και αιμορραγικής γαστρίτιδας)",
        'q1824_erect_cxr_pneumoperitoneum.png': "PubMed Central · PMC7060911 (Όρθια ακτινογραφία θώρακος με πνευμοπεριτόναιο)",
        'q1824_forrest_ulcer_hemoclip_egd.png': "PubMed Central · PMC5644331 (Ενδοσκοπική αιμόσταση αιμορραγούντος έλκους με μεταλλικά clips)",
        'q1825_duodenal_bulb_ulcer_egd.png': "PubMed Central · PMC7310177 (Ενδοσκοπική όψη έλκους βολβού δωδεκαδακτύλου D1)",
        'q1825_duodenal_perforation_ct.png': "PubMed Central · PMC12066166 (Αξονική τομογραφία διάτρησης έλκους δωδεκαδακτύλου)",
        'q1825_gda_coil_embolization.png': "PubMed Central · PMC5644331 (Αγγειογραφία και εμβολισμός GDA με microcoils)",
        'q1825_graham_cellan_jones_patch.png': "PubMed Central · PMC12066166 (Επιπλοοπλαστική κατά Cellan-Jones / Graham για διάτρηση δωδεκαδακτύλου)",
        'q1826_prostaglandin_mucosal_defense.png': "PubMed Central · PMC13795134 (Κυτταροπροστασία γαστροδωδεκαδακτυλικού βλεννογόνου από προσταγλανδίνες)",
        'q1826_duodenal_visible_vessel_egd.png': "PubMed Central · PMC11180477 (Ενδοσκοπική εικόνα έλκους δωδεκαδακτύλου με ορατό αγγείο Forrest IIa)",
        'q1826_duodenal_perforation_xray.png': "PubMed Central · PMC8616671 (Ακτινογραφία θώρακος και κοιλίας με πνευμοπεριτόναιο επί διάτρησης D1)",
        'q1826_gda_extravasation_dsa.png': "PubMed Central · PMC11302938 (Εκλεκτική αγγειογραφία GDA με ενεργό εξαγγείωση στο δωδεκαδάκτυλο)",
        'q1827_late_dumping_glp1_insulin.png': "PubMed Central · PMC12525866 (Παθοφυσιολογία πρώιμου και όψιμου συνδρόμου Dumping / GLP-1 & ινσουλίνη)",
        'q1827_late_dumping_glucose_miglitol.png': "PubMed Central · PMC5593436 (Καμπύλη γλυκόζης σε όψιμο Dumping πριν και μετά miglitol)",
        'q1827_rygb_candy_cane_lap.png': "PubMed Central · PMC11152870 (Λαπαροσκοπική ανάδειξη επιμήκους τυφλής έλικας / candy cane & αναστόμωσης)",
        'q1827_anastomotic_reduction_egd.png': "PubMed Central · PMC13552001 (Ενδοσκοπική μείωση εύρους γαστρονηστιδικού στομίου σε ανθεκτικό Dumping)",
        'q1828_selective_vagotomy_celiac_branch.png': "PubMed Central · PMC10546111 (Διατήρηση ηπατικού και κοιλιακού κλάδου στην εκλεκτική βαγοτομή)",
        'q1828_enterohepatic_bile_acids.png': "PubMed Central · PMC9450808 (Εντεροηπατικός κύκλος χολικών αλάτων και χολερετική διάρροια)",
        'q1828_gastrojejunocolic_fistula_barium.png': "PubMed Central · PMC3222688 (Ακτινοσκοπική διάβαση βαρίου με γαστρονηστιδοκολικό συρίγγιο)",
        'q1828_sibo_lactulose_breath_test.png': "PubMed Central · PMC6393144 (Δοκιμασία αναπνοής λακτουλόζης με διφασική κορύφωση SIBO)",
        'q1829_roux_stasis_barium_bezoar.png': "PubMed Central · PMC4855426 (Βαριούχο γεύμα ανώτερου πεπτικού με κατακράτηση/φυτοπίλημα)",
        'q1829_roux_stasis_bezoar_egd.png': "PubMed Central · PMC8789371 (Ενδοσκοπική εικόνα ευμεγέθους γαστρικού φυτοπιλήματος)",
        'q1829_roux_stasis_bezoar_ct.png': "PubMed Central · PMC4855426 (Αξονική τομογραφία ενδογαστρικού φυτοπιλήματος επί στάσης)",
        'q1829_uncut_roux_en_y_diagram.png': "PubMed Central · PMC9992889 (Τεχνική Uncut Roux-en-Y έναντι Billroth II με Braun)",
        'q1830_bile_reflux_pathogenesis.png': "PubMed Central · PMC9484982 (Παθογένεση αλκαλικής παλινδρομικής γαστρίτιδας)",
        'q1830_bile_reflux_gastritis_egd.png': "PubMed Central · PMC9484982 (Ενδοσκοπική εικόνα αλκαλικής γαστρίτιδας με λίμνη χολής)",
        'q1830_afferent_loop_c_loop_ct.png': "PubMed Central · PMC6722374 (Αξονική τομογραφία συνδρόμου προσιούσης έλικος C-loop)",
        'q1830_hida_bile_reflux_scan.png': "PubMed Central · PMC8883020 (Σπινθηρογράφημα 99mTc-HIDA εντερογαστρικής χολικής παλινδρόμησης)",
        'q1831_gastric_ischemia_egd.png': "PubMed Central · PMC8502374 (Ενδοσκοπική εικόνα γαστρικής ισχαιμίας από υποάρδευση)",
        'q1831_hemorrhagic_gastritis_corpus_egd.png': "PubMed Central · PMC6296277 (Ενδοσκοπική όψη οξείας αιμορραγικής γαστρίτιδας στο σώμα)",
        'q1831_gastric_clip_lga_embolization.png': "PubMed Central · PMC11068415 (Ενδοσκοπικά clips και εμβολισμός αριστερής γαστρικής αρτηρίας)",
        'q1831_anterior_pneumoperitoneum_ct.png': "PubMed Central · PMC8610461 (Αξονική τομογραφία πρόσθιου πνευμοπεριτοναίου από διάτρηση)",
        'q1832_eus_t1_to_t4_staging.png': "PubMed Central · PMC8881163 (Ενδοσκοπικό υπερηχογράφημα EUS σταδιοποίησης T1–T4 στον γαστρικό καρκίνο)",
        'q1832_gastric_cancer_egd_ct_histo.png': "PubMed Central · PMC6539528 (Πολυτροπική εικόνα EGD, CT και ιστολογίας γαστρικού καρκινώματος)",
        'q1832_gastric_wall_ct_t2.png': "PubMed Central · PMC4570799 (Αξονική τομογραφία και ιστολογία γαστρικού καρκινώματος σταδίου T2)",
        'q1832_d2_lymph_node_drainage.png': "PubMed Central · PMC13623381 (Ανατομικό διάγραμμα λεμφαδενικών σταθμών D1/D2 με διατήρηση σπληνός)",
        'q1833_eus_t3_subserosa_invasion.png': "PubMed Central · PMC6380108 (Ενδοσκοπικό υπερηχογράφημα EUS και CEUS όγκου T3 στον στόμαχο)",
        'q1833_borrmann_iii_egd_pet_ct.png': "PubMed Central · PMC5789122 (Ενδοσκόπηση, CT και PET/CT προχωρημένου καρκινώματος Borrmann III)",
        'q1833_eus_regional_lymph_nodes.png': "PubMed Central · PMC8881163 (Ενδοσκοπικό υπερηχογράφημα επιχώριων λεμφαδενικών μεταστάσεων)",
        'q1833_gastric_ct_t3_subserosal.png': "PubMed Central · PMC4570799 (Αξονική τομογραφία και ιστολογία γαστρικού καρκινώματος σταδίου T3)",
        'q1834_laparoscopy_t4a_serosa.png': "PubMed Central · PMC10340245 (Διαγνωστική λαπαροσκόπηση γαστρικού καρκίνου σταδίου T4a με διήθηση ορογόνου)",
        'q1834_ct_t4b_adjacent_invasion.png': "PubMed Central · PMC7265700 (Αξονική τομογραφία προχωρημένου γαστρικού όγκου T4b)",
        'q1834_eus_t4_serosal_breach.png': "PubMed Central · PMC6380108 (Ενδοσκοπικό υπερηχογράφημα EUS/CEUS σταδίου T4)",
        'q1834_laparoscopy_peritoneal_carcinomatosis.png': "PubMed Central · PMC10340245 (Λαπαροσκοπική ανάδειξη περιτοναϊκής καρκινωμάτωσης και ασκίτη)",
        'q1835_d2_stations_metastasis_map.png': "PubMed Central · PMC13623381 (Χάρτης λεμφαδενικών σταθμών D1/D2 στον καρκίνο στομάχου)",
        'q1835_eus_gastric_tumor_node.png': "PubMed Central · PMC6378837 (Ενδοσκοπική και EUS εκτίμηση γαστρικού όγκου και επιχώριου λεμφαδένα)",
        'q1835_pet_ct_lymph_node_staging.png': "PubMed Central · PMC12081493 (Συνδυαστική PET/CT σταδιοποίηση περιοχικών λεμφαδένων)",
        'q1835_d2_laparoscopic_vessels_intraop.png': "PubMed Central · PMC11833313 (Διεγχειρητική λαπαροσκοπική D2 λεμφαδενεκτομή αγγειακών σταθμών)",
        'q1836_krukenberg_ovarian_ct.png': "PubMed Central · PMC2275731 (Αξονική τομογραφία αμφοτερόπλευρων όγκων Krukenberg σταδίου M1)",
        'q1836_hepatic_metastasis_ct_egd.png': "PubMed Central · PMC1939849 (Αξονική τομογραφία ηπατικής μετάστασης και ενδοσκόπηση γαστρικού καρκίνου)",
        'q1836_pet_ct_m1_paraaortic_liver.png': "PubMed Central · PMC9283765 (PET/CT απομακρυσμένων μεταστάσεων M1 σε ήπαρ και παρααορτικούς λεμφαδένες)",
        'q1836_laparoscopy_parietal_peritoneum.png': "PubMed Central · PMC10340245 (Διαγνωστική λαπαροσκόπηση περιτοναϊκής καρκινωμάτωσης τοιχωματικού περιτοναίου)",
        'q1837_borrmann_ii_egd_chromo.png': "PubMed Central · PMC5658322 (Ενδοσκόπηση και χρωμοενδοσκόπηση γαστρικού καρκίνου Borrmann II)",
        'q1837_gastric_tumor_station_node_ct.png': "PubMed Central · PMC12688514 (Αξονική τομογραφία γαστρικού όγκου και επιχώριου μεταστατικού λεμφαδένα)",
        'q1837_eus_doppler_lymph_node.png': "PubMed Central · PMC5727004 (Ενδοσκοπικό υπερηχογράφημα EUS Doppler παρακείμενου λεμφαδένα)",
        'q1837_para_aortic_dissection_intraop.png': "PubMed Central · PMC6437915 (Διεγχειρητική ανατομία εκτεταμένου λεμφαδενικού καθαρισμού)",
        'q1838_ct_pet_laparoscopy_n3.png': "PubMed Central · PMC9949778 (Πολυτροπική σταδιοποίηση cN3: CT, PET/CT και λαπαροσκόπηση)",
        'q1838_eus_fna_lymph_node.png': "PubMed Central · PMC6144711 (Βιοψία περιγαστρικού μεταστατικού λεμφαδένα με EUS-FNA)",
        'q1838_pet_ct_lesser_curvature.png': "PubMed Central · PMC12893797 (FDG-PET/CT ελάσσονος τόξου χωρίς απομακρυσμένες μεταστάσεις M0)",
        'q1838_n3_tnm_survival_curves.png': "PubMed Central · PMC6323664 (Καμπύλες επιβίωσης AJCC 8η έκδοση σε N3 γαστρικό καρκίνο)",
        'q1839_ex_vivo_specimen_stations.png': "PubMed Central · PMC10462494 (Ex vivo παρασκεύασμα γαστρεκτομής με σήμανση λεμφαδενικών σταθμών)",
        'q1839_coronal_ct_lesser_curvature.png': "PubMed Central · PMC5346926 (Στεφανιαία CT κοιλίας με χαρτογράφηση ελάσσονος τόξου και αγγείων)",
        'q1839_pet_ct_confluent_n3.png': "PubMed Central · PMC5346926 (FDG-PET/CT συρρέουσας περιοχικής λεμφαδενοπάθειας cN3 M0)",
        'q1839_total_gastrectomy_eea_roux.png': "PubMed Central · PMC4802707 (Ολική γαστρεκτομή και οισοφαγονηστιδοαναστόμωση Roux-en-Y με EEA)",
        'q1840_tis_mucosal_endoscopy_eus_histo.png': "PubMed Central · PMC9524487 (Ενδοσκόπηση, EUS και ιστολογία πρώιμης βλεννογονιακής βλάβης στομάχου)",
        'q1840_eus_gastric_wall_layers_t1a.png': "PubMed Central · PMC9782842 (Ενδοσκόπηση και EUS διαστρωμάτωσης γαστρικού τοιχώματος m/sm/pm/s)",
        'q1840_ct_pet_gastric_cancer_staging.png': "PubMed Central · PMC11849710 (Στεφανιαία CT και FDG-PET/CT σταδιοποίησης γαστρικού καρκίνου)",
        'q1840_esd_step_by_step_sequence.png': "PubMed Central · PMC4612246 (Βήμα-βήμα ενδοσκοπική υποβλεννογόνια διατομή ESD)",
        'q1841_t1b_submucosal_endoscopy_eus_histo.png': "PubMed Central · PMC9524487 (Ενδοσκόπηση, EUS και ιστολογία υποβλεννογόνιας διήθησης T1b)",
        'q1841_eus_antral_t1_contrast.png': "PubMed Central · PMC6380108 (Συμβατικό και δυναμικό EUS με αντίθεση σε πρώιμο όγκο T1 άντρου)",
        'q1841_msct_eus_t1_t4_staging.png': "PubMed Central · PMC3815220 (MSCT και EUS σταδιοποίησης βάθους διήθησης T1–T4 στομάχου)",
        'q1841_esd_marking_enbloc_pathology.png': "PubMed Central · PMC10753630 (Σήμανση ESD, en bloc παρασκεύασμα και ιστοπαθολογία H&E)",
        'q1842_eus_submucosal_t1b_layers.png': "PubMed Central · PMC9782842 (Ενδοσκόπηση και EUS διαστρωμάτωσης γαστρικού τοιχώματος m/sm/pm/s)",
        'q1842_ct_eus_lymph_node_metastases.png': "PubMed Central · PMC3815220 (MSCT και EUS επιχώριων μεταστατικών λεμφαδένων N1/N2)",
        'q1842_ct_gastric_cancer_morphologies.png': "PubMed Central · PMC11849710 (Αξονική τομογραφία μορφολογιών γαστρικού καρκίνου)",
        'q1842_esd_nbi_marking_pathology.png': "PubMed Central · PMC6353714 (Χαρτογράφηση NBI, σήμανση ESD και παθολογοανατομική τομή)",
        'q1843_gastroscopy_eus_histo_wall_type.png': "PubMed Central · PMC12080688 (Γαστροσκόπηση, EUS και ιστολογία διήθησης στιβάδων τοιχώματος)",
        'q1843_eus_m_sm_pm_s_invasion.png': "PubMed Central · PMC9782842 (Αξιολόγηση στιβάδων m/sm/pm/s στο EUS και βαθύτερη διήθηση)",
        'q1843_dce_mri_perfusion_gastric_wall.png': "PubMed Central · PMC10996959 (Δυναμική MRI αιμάτωσης γαστροοισοφαγικού όγκου)",
        'q1843_esd_chromo_nbi_pdl_pathology.png': "PubMed Central · PMC10836745 (Χρωμοενδοσκόπηση, ME-NBI, en bloc ESD και ιστολογική γραμμή PDL)",
        'q1844_subserosal_t3_gross_histology.png': "PubMed Central · PMC12319062 (Μακροσκοπική και ιστολογική διήθηση υποορογονίου T3 στομάχου)",
        'q1844_eus_endoscopy_wall_invasion.png': "PubMed Central · PMC12319062 (Ενδοσκόπηση και EUS βαθιάς τοιχωματικής διήθησης στομάχου)",
        'q1844_ct_antral_subserosal_tumor.png': "PubMed Central · PMC12319062 (Ενδοσκόπηση και CT προχωρημένου όγκου άντρου)",
        'q1844_esd_traction_technique_schematic.png': "PubMed Central · PMC4612246 (Σχηματική τεχνική έλξης και υποβλεννογόνιας διατομής ESD)",
        'q1845_laparoscopic_d2_station7_lga.png': "PubMed Central · PMC13317091 (Λαπαροσκοπική ανατομία λεμφαδένων σταθμού 7 κατά μήκος της LGA)",
        'q1845_cardia_endoscopy_nbi_eus_histo.png': "PubMed Central · PMC10666314 (Ενδοσκόπηση, ME-NBI, EUS και ιστολογία καρδίας στομάχου)",
        'q1845_ct_antral_wall_thickening_enhancement.png': "PubMed Central · PMC9803973 (CT κοιλίας πάχυνσης και ετερογενούς ενίσχυσης τοιχώματος άντρου)",
        'q1845_esd_dynamic_traction_dissection.png': "PubMed Central · PMC12850902 (Δυναμική έλξη και υποβλεννογόνια διατομή ESD)",
        'q1846_t4b_pancreas_anatomy_ct_diagram.png': "PubMed Central · PMC9748461 (Ανατομικό διάγραμμα και CT διάκρισης T4a vs T4b διήθησης παγκρέατος)",
        'q1846_ct_pet_eus_ln_staging.png': "PubMed Central · PMC10996959 (CT, FDG-PET/CT και EUS σταδιοποίησης όγκου και λεμφαδένων)",
        'q1846_ct_t4b_pancreatic_invasion.png': "PubMed Central · PMC9748461 (CT κοιλίας άμεσης παγκρεατικής διήθησης T4b)",
        'q1846_esd_lesion_marking_measuring.png': "PubMed Central · PMC12850902 (Σήμανση ορίων και μέτρηση βλάβης προ της ESD)",
        'q1847_laparoscopic_d2_cha_sa_pancreas.png': "PubMed Central · PMC13317091 (Λαπαροσκοπική λεμφαδενεκτομή D2 σταθμών 7, 8a, 9, 11p)",
        'q1847_t4b_ct_and_gross_pancreas_specimen.png': "PubMed Central · PMC9748461 (CT και μακροσκοπικό παρασκεύασμα pT4b διήθησης παγκρέατος)",
        'q1847_ct_endoscopy_sems_antral_obstruction.png': "PubMed Central · PMC12966091 (CT, ενδοσκόπηση και ακτινογραφία αποφρακτικού όγκου άντρου με SEMS)",
        'q1847_sems_fluoroscopic_deployment_goo.png': "PubMed Central · PMC12966091 (Ακτινοσκοπική τοποθέτηση παρηγορικού stent SEMS)",
        'q1848_ebv_gastric_carcinoma_he_eber1.png': "PubMed Central · PMC10172166 (Ιστοπαθολογία H&E και EBER1 σε γαστρικό αδενοκαρκίνωμα)",
        'q1848_endoscopy_eus_submucosal_invasion.png': "PubMed Central · PMC10172166 (Ενδοσκόπηση και EUS διήθησης γαστρικού τοιχώματος)",
        'q1848_dect_iodine_neoadjuvant_response_1.png': "PubMed Central · PMC11813476 (Διπλής ενέργειας CT DECT προ και μετά νεοεπικουρική χημειοθεραπεία)",
        'q1848_esd_triangle_clip_band_traction.png': "PubMed Central · PMC9829818 (Τριγωνική έλξη clip-band σε πυλωρική ESD)",
        'q1849_gastrectomy_histopathology_adenocarcinoma.png': "PubMed Central · PMC9437538 (Ιστοπαθολογία παρασκευάσματος ολικής γαστρεκτομής)",
        'q1849_wle_nbi_miniprobe_eus_histo.png': "PubMed Central · PMC10666314 (Λευκό φως, ME-NBI, miniprobe EUS 20 MHz και H&E)",
        'q1849_dect_neoadjuvant_response_2.png': "PubMed Central · PMC11813476 (Αξιολόγηση ανταπόκρισης σε χημειοθεραπεία με DECT και H&E)",
        'q1849_eftr_endoscopic_full_thickness.png': "PubMed Central · PMC12850878 (Ενδοσκοπική ολικού πάχους εκτομή EFTR και σύγκλειση)",
        'q1850_gastrectomy_omentum_lymph_nodes.png': "PubMed Central · PMC9902107 (Παρασκεύασμα γαστρεκτομής, μείζονος επιπλόου και λεμφαδένων)",
        'q1850_eus_decision_algorithm_staging.png': "PubMed Central · PMC10666314 (Αλγόριθμος EUS για εκτίμηση υποβλεννογόνιας διήθησης)",
        'q1850_ct_laparoscopy_occult_peritoneal_1.png': "PubMed Central · PMC7060153 (CT και διαγνωστική λαπαροσκόπηση κρυφών περιτοναϊκών μεταστάσεων)",
        'q1850_gi_contrast_gastric_outlet_obstruction.png': "PubMed Central · PMC12966091 (Ακτινοσκοπική διάβαση κακοήθους πυλωρικής απόφραξης)",
        'q1851_icg_fluorescence_gi_staging.png': "PubMed Central · PMC10431291 (Απεικόνιση φθορισμού ICG σε ογκολογική σταδιοποίηση γαστρεντερικού)",
        'q1851_krukenberg_abdominopelvic_mri.png': "PubMed Central · PMC6256177 (MRI κοιλίας και πυέλου μεταστατικών όγκων Krukenberg Σταδίου IV)",
        'q1851_ct_laparoscopy_occult_peritoneal_2.png': "PubMed Central · PMC7060153 (Περιτοναϊκή καρκινωμάτωση M1: CT έναντι διαγνωστικής λαπαροσκόπησης)",
        'q1851_endoscopic_hemostasis_purastat_hemospray.png': "PubMed Central · PMC12952305 (Ενδοσκοπική αιμόσταση και επούλωση γαστρικού ελλείμματος)",
        'q1852_dieulafoy_tattoo_specimen_histology.png': "PubMed Central · PMC8238262 (Σήμανση tattoo, παρασκεύασμα με clip και ιστολογία βλάβης Dieulafoy)",
        'q1852_dieulafoy_spurting_arterial_bleed.png': "PubMed Central · PMC10467642 (Ενεργός αρτηριακός πίδακας από γαστρική βλάβη Dieulafoy στην EGD)",
        'q1852_dieulafoy_retroflexed_hemoclip.png': "PubMed Central · PMC10686316 (Ανάστροφη ενδοσκοπική αιμόσταση βλάβης Dieulafoy με hemoclips)",
        'q1852_dieulafoy_dsa_coil_embolization.png': "PubMed Central · PMC10106220 (Εκλεκτική DSA και υπερεκλεκτικός εμβολισμός με microcoils)",
        'q1853_dieulafoy_retroflexed_normal_mucosa.png': "PubMed Central · PMC10686316 (Ανάστροφη EGD βλάβης Dieulafoy επί φυσιολογικού βλεννογόνου θόλου)",
        'q1853_dieulafoy_active_bleeding_egd.png': "PubMed Central · PMC10467642 (Οξεία αιμορραγική εκδήλωση γαστρικής βλάβης Dieulafoy στην EGD)",
        'q1853_dieulafoy_ct_gastric_blood_clots.png': "PubMed Central · PMC8891784 (CT κοιλίας διάτασης στομάχου με ενδοαυλικούς θρόμβους σε Dieulafoy)",
        'q1853_dieulafoy_otsc_clip_hemostasis.png': "PubMed Central · PMC7544426 (Ενδοσκοπική αιμόσταση ανθεκτικής βλάβης Dieulafoy με clip OTSC)",
        'q1854_gastric_diverticulum_gross_histo.png': "PubMed Central · PMC6560974 (Μακροσκοπική και ιστολογική διαστρωμάτωση γαστρικού εκκολπώματος)",
        'q1854_gastric_diverticulum_barium_lateral.png': "PubMed Central · PMC6906696 (Βαριούχο γεύμα καρδιοθολικού γαστρικού εκκολπώματος)",
        'q1854_gastric_diverticulum_egd_ostium.png': "PubMed Central · PMC7676761 (Ανάστροφη EGD στομίου γαστρικού εκκολπώματος θόλου)",
        'q1854_gastric_diverticulum_ct_adrenal_sagittal_axial.png': "PubMed Central · PMC7676761 (Οβελιαία και εγκάρσια CT θολικού εκκολπώματος πλησίον επινεφριδίου)",
        'q1855_gastric_diverticulum_egd_bleed_clip.png': "PubMed Central · PMC11308740 (CT, EGD και αιμόσταση αιμορραγούντος γαστρικού εκκολπώματος)",
        'q1855_gastric_diverticulum_barium_decubitus.png': "PubMed Central · PMC7686928 (Βαριούχο γεύμα σε πλάγια κατάκλιση θολικού εκκολπώματος)",
        'q1855_gastric_diverticulum_ct_coronal_axial_sagittal.png': "PubMed Central · PMC7686928 (CT κοιλίας με υδραερικό επίπεδο πλησίον αριστερού επινεφριδίου)",
        'q1855_gastric_diverticulum_laparoscopic_resection.png': "PubMed Central · PMC7686928 (Λαπαροσκοπική κινητοποίηση και εκτομή γαστρικού εκκολπώματος)",
        'q1856_dumping_stepwise_management_algorithm.png': "PubMed Central · PMC10637186 (Κλιμακωτός αλγόριθμος αντιμετώπισης συνδρόμου Dumping)",
        'q1856_dumping_nuclear_scintigraphy_tac.png': "PubMed Central · PMC10345052 (Σπινθηρογράφημα γαστρικής κένωσης και καμπύλη TAC)",
        'q1856_dumping_tore_endoscopic_suturing.png': "PubMed Central · PMC10666552 (Ενδοσκοπική μείωση αναστόμωσης TORe με APC και ραφές)",
        'q1856_dumping_outlet_narrowing_schematic.png': "PubMed Central · PMC10666552 (Σχηματική μείωση διαμέτρου γαστρονηστιδοαναστόμωσης)",
        'q1857_late_dumping_cgm_glucose_curves.png': "PubMed Central · PMC11157299 (Καμπύλες γλυκόζης CGM μεταγαστρεκτομικού συνδρόμου Dumping)",
        'q1857_afferent_loop_cloop_ct_endoscopy.png': "PubMed Central · PMC11307604 (CT διατεταμένης προσιούσας έλικας C-loop και ενδοσκόπηση)",
        'q1857_gastrojejunocolic_fistula_ct_coronal.png': "PubMed Central · PMC10389687 (Στεφανιαία CT γαστρονηστιδοκολικού συριγγίου)",
        'q1857_jejunocolic_fistula_intraoperative.png': "PubMed Central · PMC10010786 (Διεγχειρητική εικόνα γαστρονηστιδοκολικού συριγγίου)",
        'q1858_correa_cascade_carcinogenesis.png': "PubMed Central · PMC11033716 (Παθοφυσιολογικός καταρράκτης του Correa στη γαστρική καρκινογένεση)",
        'q1858_borrmann_macroscopic_gastric_cancer.png': "PubMed Central · PMC11565008 (Ενδοσκοπική εικόνα παχυμένων πτυχών και διάχυτου γαστρικού καρκίνου)",
        'q1858_eus_gastric_wall_thickening_cancer.png': "PubMed Central · PMC11565008 (EUS διαφορική διάγνωση πάχυνσης γαστρικού τοιχώματος)",
        'q1858_d1_d2_lymph_node_stations_diagram.png': "PubMed Central · PMC10701975 (Ανατομικό διάγραμμα λεμφαδενικών σταθμών D1 και D2 στομάχου)",
        'q1859_celiac_trunk_stomach_arterial_dissection.png': "PubMed Central · PMC10759946 (Ανατομική παρασκευή κοιλιακού άξονα και αρτηριών στομάχου)",
        'q1859_dieulafoy_bleeding_hemoclip_egd.png': "PubMed Central · PMC10627415 (Ενδοσκοπική αιμόσταση βλάβης Dieulafoy με hemoclips)",
        'q1859_celiac_trunk_3d_cta_branches.png': "PubMed Central · PMC10772341 (3D-CTA ανασύνθεση κοιλιακού άξονα, LGA, CHA και SA)",
        'q1859_icg_fluorescence_gastric_conduit.png': "PubMed Central · PMC11708602 (Διεγχειρητική αγγειογραφία ICG γαστρικού σωλήνα)",
        'q1860_malt_lymphoma_he_cd20_hpylori.png': "PubMed Central · PMC10417821 (Ιστολογία H&E, CD20+ και H. pylori γαστρικού MALT λεμφώματος)",
        'q1860_malt_lymphoma_egd_morphologies.png': "PubMed Central · PMC10417821 (Ενδοσκοπικές μορφές γαστρικού λεμφώματος MALT στην EGD)",
        'q1860_malt_lymphoma_eus_wall_layers.png': "PubMed Central · PMC5376472 (Ακτινωτό EUS γαστρικού λεμφώματος έναντι φυσιολογικού τοιχώματος)",
        'q1860_gastric_lymphoma_ct_wall_thickening.png': "PubMed Central · PMC5327875 (CT κοιλίας πρωτοπαθούς γαστρικού λεμφώματος)",
        'q1861_fgp_vs_hyperplastic_polyp_egd_histo.png': "PubMed Central · PMC12285845 (Πολύποδες αδένων θόλου FGP έναντι υπερπλαστικού πολύποδα)",
        'q1861_polyp_chromoendoscopy_iscan_oe.png': "PubMed Central · PMC10018302 (Χρωμοενδοσκόπηση και I-SCAN OE γαστρικής νεοπλασίας/αδενώματος)",
        'q1861_antral_polypoid_lesion_eus.png': "PubMed Central · PMC12286296 (EUS εκτίμηση πολυποειδούς βλάβης άντρου προ της εκτομής)",
        'q1861_antral_polypoid_mass_coronal_ct.png': "PubMed Central · PMC10422895 (Στεφανιαία CT ευμεγέθους πολυποειδούς μάζας άντρου)",
        'q1862_wilkie_sma_3d_cta_angle.png': "PubMed Central · PMC9829198 (3D-CTA αορτομεσεντερικής γωνίας στη νόσο Wilkie)",
        'q1862_wilkie_barium_vertical_cutoff_d3.png': "PubMed Central · PMC9829198 (Βαριούχος διάβαση και εγκάρσια CT συμπίεσης 3ης μοίρας δωδεκαδακτύλου)",
        'q1862_wilkie_sagittal_cta_angle_11deg.png': "PubMed Central · PMC11307480 (Οβελιαία και στεφανιαία CT μέτρησης γωνίας 11,7° στο σύνδρομο Wilkie)",
        'q1862_wilkie_massive_gastroduodenal_dilation_ct.png': "PubMed Central · PMC10158292 (Μεγάλη γαστροδωδεκαδακτυλική διάταση σε βαριά νόσο Wilkie)",
        'q1863_borrmann_classification_types.png': "PubMed Central · PMC10510621 (Μακροσκοπική ταξινόμηση γαστρικού καρκίνου κατά Borrmann I–IV)",
        'q1863_borrmann4_dceus_mdct_linitis.png': "PubMed Central · PMC9773426 (DCEUS και MDCT διάχυτου καρκινώματος Borrmann IV / linitis plastica)",
        'q1863_t4a_gastric_cancer_ct_nodes.png': "PubMed Central · PMC10093088 (CT κοιλίας προχωρημένου γαστρικού καρκίνου T4a και λεμφαδένων)",
        'q1863_virchow_node_pet_ct_supraclavicular.png': "PubMed Central · PMC9106788 (Λεμφαδένας Virchow αριστερού υπερκλείδιου βόθρου σε FDG-PET/CT)",
        'q1864_pad_subtypes_ercp_endoscopy.png': "PubMed Central · PMC10369787 (Ενδοσκοπική ταξινόμηση παραφατέρειων εκκολπωμάτων στην ERCP)",
        'q1864_lemmel_syndrome_mrcp_ercp.png': "PubMed Central · PMC10159321 (MRCP και ERCP παραφατέρειου εκκολπώματος / συνδρόμου Lemmel)",
        'q1864_lemmel_syndrome_ct_axial_coronal.png': "PubMed Central · PMC10159321 (CT κοιλίας παραφατέρειου εκκολπώματος και διάτασης χοληδόχου)",
        'q1864_duodenal_diverticulum_resection_schematic.png': "PubMed Central · PMC9735393 (Σχηματική εκτομή δωδεκαδακτυλικού εκκολπώματος)",
        'q1865_peptic_ulcer_forrest_iia_clip.png': "PubMed Central · PMC9649552 (Ενδοσκοπική εικόνα πεπτικού έλκους Forrest IIa και σύγκλειση με clips)",
        'q1865_pneumoperitoneum_cxr_erect.png': "PubMed Central · PMC10187087 (Όρθια ακτινογραφία θώρακος πνευμοπεριτοναίου σε διάτρηση έλκους)",
        'q1865_duodenal_ulcer_gda_arteriography.png': "PubMed Central · PMC12850843 (Εκλεκτική αρτηριογραφία GDA σε αιμορραγούν δωδεκαδακτυλικό έλκος)",
        'q1865_perforated_ulcer_laparoscopic_repair.png': "PubMed Central · PMC10019970 (Λαπαροσκοπική εξερεύνηση και αποκατάσταση διάτρησης έλκους)",
        'q1866_lauren_intestinal_vs_diffuse_he.png': "PubMed Central · PMC5582552 (Ιστοπαθολογική ταξινόμηση γαστρικού καρκίνου κατά Lauren, H&E)",
        'q1866_linitis_plastica_barium_ct.png': "PubMed Central · PMC2770832 (Πλαστική λινίτιδα στομάχου: βαριούχο γεύμα, CT και ιστολογία)",
        'q1866_staging_laparoscopy_peritoneal_carcinomatosis.png': "PubMed Central · PMC10340245 (Διαγνωστική λαπαροσκόπηση σταδιοποίησης: περιτοναϊκή καρκινωμάτωση)",
        'q1866_gastric_d1_d2_lymph_node_stations.png': "PubMed Central · PMC10701975 (Ανατομικό διάγραμμα λεμφαδενικών σταθμών D1 και D2 στομάχου)",
        'q1867_oxyntic_gland_cellular_diagram.png': "PubMed Central · PMC6920182 (Ανατομικό και κυτταρικό διάγραμμα γαστρικού οξυντικού αδένα)",
        'q1867_megaloblastic_anemia_blood_smear.png': "PubMed Central · PMC9480660 (Περιφερικό επίχρισμα μεγαλοβλαστικής/κακοήθους αναιμίας)",
        'q1867_autoimmune_atrophic_gastritis_endoscopy.png': "PubMed Central · PMC11967710 (Ενδοσκοπική εικόνα αυτοάνοσης ατροφικής γαστρίτιδας)",
        'q1867_vagotomy_selective_surgical_diagram.png': "PubMed Central · PMC10546111 (Χειρουργικό σχήμα υπερεκλεκτικής βαγοτομής και αποκατάστασης)",
        'q1868_parietal_cell_stimulators_inhibitors.png': "PubMed Central · PMC7327232 (Διεγέρτες και αναστολείς του τοιχωματικού κυττάρου)",
        'q1868_gastric_acid_brain_gut_axis.png': "PubMed Central · PMC7327232 (Άξονας εγκεφάλου-εντέρου και ενδοκρινική ρύθμιση γαστρικής έκκρισης)",
        'q1868_cephalic_phase_vagal_gastrin.png': "PubMed Central · PMC6759725 (Κεφαλική φάση γαστρικής έκκρισης και πνευμονογαστρική διέγερση)",
        'q1868_zes_gastrinoma_ct_pet.png': "PubMed Central · PMC10507545 (Σύνδρομο Zollinger-Ellison / Γαστρίνωμα σε CT και PET/CT)",
        'q1869_gastric_corpus_antrum_glands.png': "PubMed Central · PMC7327232 (Κυτταρική αρχιτεκτονική αδένων σώματος και άντρου στομάχου)",
        'q1869_ppi_parietal_canaliculus_mechanism.png': "PubMed Central · PMC3616221 (Μηχανισμός δράσης PPIs στο εκκριτικό σωληνάριο τοιχωματικού κυττάρου)",
        'q1869_zes_duodenal_ulcer_ppi_healing.png': "PubMed Central · PMC7336717 (Δωδεκαδακτυλικό έλκος από υπερέκκριση οξέος και επούλωση υπό PPIs)",
        'q1869_multiple_gastrinomas_ct_rugae.png': "PubMed Central · PMC5341352 (Αξονική τομογραφία πολλαπλών γαστρινωμάτων και υπερτροφικών πτυχών)",
        'q1870_parietal_cell_intracellular_signaling.png': "PubMed Central · PMC7327232 (Ενδοκυττάρια σηματοδότηση τοιχωματικού κυττάρου)",
        'q1870_parietal_cell_resting_secreting_cycle.png': "PubMed Central · PMC7327232 (Μορφολογικός κύκλος ηρεμίας και έκκρισης τοιχωματικού κυττάρου)",
        'q1870_hk_atpase_catalytic_cycle.png': "PubMed Central · PMC7327232 (Δομή και καταλυτικός κύκλος H+/K+-ATPase)",
        'q1870_intragastric_24h_ph_curves.png': "PubMed Central · PMC10582672 (Καμπύλες 24ωρης ενδογαστρικής pH-μετρίας)",
        'q1871_parietal_ecl_g_d_neuroendocrine_network.png': "PubMed Central · PMC7327232 (Νευροενδοκρινικό και παρακρινικό δίκτυο γαστρικής έκκρισης)",
        'q1871_ppi_vs_pcab_canaliculus.png': "PubMed Central · PMC7600708 (Σύγκριση μηχανισμού δράσης PPIs έναντι P-CABs)",
        'q1871_hp_gastritis_endoscopic_signs.png': "PubMed Central · PMC11967521 (Ενδοσκοπικά σημεία γαστρίτιδας από Helicobacter pylori)",
        'q1871_fundic_gland_vs_hyperplastic_polyp.png': "PubMed Central · PMC12285845 (Πολύποδας θολικών αδένων από χρόνια PPIs vs υπερπλαστικός πολύποδας)",
        'q1872_duodenal_ulcer_somatostatin_hp_gastrin.png': "PubMed Central · PMC12109247 (Ρύθμιση D/G/ECL κυττάρων, σωματοστατίνης και H. pylori)",
        'q1872_duodenal_ulcer_bleeding_clot_angiography.png': "PubMed Central · PMC9902009 (Ενδοσκόπηση αιμορραγούντος δωδεκαδακτυλικού έλκους και αγγειογραφία GDA)",
        'q1872_duodenal_perforation_ct_free_air_fluid.png': "PubMed Central · PMC8377549 (CT κοιλίας διάτρησης δωδεκαδακτυλικού έλκους με ελεύθερο αέρα και υγρό)",
        'q1872_gda_extravasation_selective_angiography.png': "PubMed Central · PMC10627650 (Εκλεκτική αγγειογραφία GDA με ενεργό εξαγγείωση σκιαγραφικού)",
        'q1873_peptic_ulcer_aggressive_vs_defensive_balance.png': "PubMed Central · PMC7699562 (Ισορροπία επιθετικών και αμυντικών παραγόντων στο πεπτικό έλκος)",
        'q1873_duodenal_ulcer_pulsating_vessel_coils.png': "PubMed Central · PMC9902009 (EGD ορατού αγγείου Forrest IIa και αγγειογραφικός εμβολισμός με coils)",
        'q1873_duodenal_perforation_ct_anterior_liver_air.png': "PubMed Central · PMC7394140 (Σκιαγραφική CT διάτρησης δωδεκαδακτύλου με περιηπατικό αέρα και υγρό)",
        'q1873_gda_pre_post_coil_embolization.png': "PubMed Central · PMC9926059 (Αγγειογραφία GDA προ και μετά επιτυχή εμβολισμό με coils)",
        'q1874_antral_ulcer_forrest_hemoclip.png': "PubMed Central · PMC10752134 (Ενδοσκόπηση αντρικού/προπυλωρικού έλκους και αιμόσταση με clip)",
        'q1874_gastric_ulcer_radiology_ugi_egd.png': "PubMed Central · PMC10781538 (Σκιαγραφική μελέτη UGI, CT και EGD πεπτικού έλκους)",
        'q1874_gastric_perforation_pneumoperitoneum_cxr.png': "PubMed Central · PMC13556276 (Όρθια ακτινογραφία θώρακος πνευμοπεριτοναίου με αμφοτερόπλευρο υποδιαφραγματικό αέρα)",
        'q1874_billroth_i_ii_roux_reconstructions.png': "PubMed Central · PMC8766235 (Χειρουργικές αποκαταστάσεις Billroth I, Billroth II και Roux-en-Y)",
        'q1875_high_lesser_cardia_ulcer_retroflexion.png': "PubMed Central · PMC5051154 (Ενδοσκόπηση υψηλού γαστρικού έλκους τύπου IV σε αναστροφή)",
        'q1875_gastric_perforation_pneumoperitoneum_ct.png': "PubMed Central · PMC13602586 (Αξονική τομογραφία κοιλίας με εκτεταμένο πνευμοπεριτόναιο πρόσθια του ήπατος)",
        'q1875_left_gastric_artery_extravasation_embo.png': "PubMed Central · PMC10315107 (Εκλεκτική αρτηριογραφία αριστεράς γαστρικής αρτηρίας και εμβολισμός)",
        'q1875_type_iv_gastric_ulcer_reconstructions.png': "PubMed Central · PMC8599427 (Σχηματική σύγκριση αποκαταστάσεων Billroth I, II και Roux-en-Y)",
        'q1876_gastrinoma_triangle_scintigraphy.png': "PubMed Central · PMC4921170 (Τρίγωνο γαστρινώματος Passaro και εντόπιση σε σπινθηρογράφημα)",
        'q1876_zes_hypertrophic_gastric_folds_egd.png': "PubMed Central · PMC8281174 (Ενδοσκόπηση υπερτροφικών γαστρικών πτυχών σε σύνδρομο Zollinger-Ellison)",
        'q1876_gastrinoma_ct_axial_coronal.png': "PubMed Central · PMC4921170 (Αξονική τομογραφία υπεραγγειωμένου γαστρινώματος)",
        'q1876_gastrinoma_in111_octreoscan.png': "PubMed Central · PMC4921170 (Σπινθηρογράφημα In-111 Octreotide σε γαστρίνωμα)",
        'q1877_polypoid_gastric_ca_egd_ct.png': "PubMed Central · PMC10615163 (Πολυποειδές γαστρικό καρκίνωμα Borrmann I: EGD, CT και CEUS)",
        'q1877_polypoid_gastric_lesion_egd.png': "PubMed Central · PMC9762920 (Ενδοσκοπική εικόνα προβάλλοντος πολυποειδούς γαστρικού όγκου)",
        'q1877_polypoid_gastric_lesion_histology.png': "PubMed Central · PMC9762920 (Ιστοπαθολογία H&E πολυποειδούς γαστρικής αλλοίωσης)",
        'q1877_borrmann_i_polypoid_specimen.png': "PubMed Central · PMC9282031 (Μακροσκοπικό παρασκεύασμα γαστρεκτομής πολυποειδούς καρκινώματος Borrmann I)",
        'q1878_ulcerated_gastric_ca_egd_ct_pet.png': "PubMed Central · PMC5789122 (Ελκωτικό γαστρικό καρκίνωμα Borrmann III: EGD, CT και PET/CT)",
        'q1878_ulcerated_gastric_ca_nbi_eus.png': "PubMed Central · PMC10011978 (Χρωμοενδοσκόπηση, NBI και EUS σταδιοποίησης ελκωτικού γαστρικού καρκίνου)",
        'q1878_borrmann_iii_ulcerative_specimen.png': "PubMed Central · PMC9282031 (Μακροσκοπικό παρασκεύασμα ελκωτικού καρκίνου Borrmann III)",
        'q1878_ulcerative_gastric_ca_double_specimen.png': "PubMed Central · PMC4754118 (Χειρουργικό παρασκεύασμα ελκωτικού γαστρικού αδενοκαρκινώματος)",
        'q1879_linitis_plastica_rigid_folds_egd.png': "PubMed Central · PMC4977748 (Ενδοσκοπική εικόνα πλαστικής λινίτιδας με δύσκαμπτες πτυχές)",
        'q1879_linitis_plastica_pet_ct.png': "PubMed Central · PMC6024047 (PET/CT και CT σε πλαστική λινίτιδα στομάχου)",
        'q1879_linitis_plastica_ct_egd_eus.png': "PubMed Central · PMC8828176 (Πολυτροπική διάγνωση πλαστικής λινίτιδας: CT, PET, EGD και EUS)",
        'q1879_linitis_plastica_histology_ihc.png': "PubMed Central · PMC8828176 (Ιστοπαθολογία H&E και ανοσοϊστοχημεία πλαστικής λινίτιδας)",
        'q1880_superficial_gastric_ca_0iic_nbi_eus.png': "PubMed Central · PMC10714053 (Επιφανειακά αναπτυσσόμενο γαστρικό καρκίνωμα Paris 0-IIc: WLI, NBI και EUS)",
        'q1880_superficial_gastric_ca_magnifying_nbi_patterns.png': "PubMed Central · PMC10694948 (Μεγεθυντική ενδοσκόπηση NBI σε διαφοροποιημένο vs αδιαφοροποίητο επιφανειακό καρκίνωμα)",
        'q1880_esd_specimen_mapping_histology.png': "PubMed Central · PMC10714053 (Χαρτογράφηση παρασκευάσματος ESD και βάθος διήθησης M vs SM)",
        'q1880_esd_intramucosal_submucosal_he_ihc.png': "PubMed Central · PMC9276177 (Ιστοπαθολογία ESD και ανοσοϊστοχημεία D2-40/CD31 λεμφαγγειακής διήθησης)",
        'q2818_hashimoto_thyroid_us_heterogeneous.png': "PubMed Central · PMC13818212 (Υπερηχογράφημα θυρεοειδούς σε διάχυτη υποηχογενή βρογχοκήλη)",
        'q2818_hashimoto_goiter_cervicothoracic_ct.png': "PubMed Central · PMC13833195 (Αξονική τομογραφία τραχήλου-θώρακος βρογχοκήλης με παρεκτόπιση τραχείας)",
        'q2818_hashimoto_mediastinal_goiter_cxr.png': "PubMed Central · PMC13815594 (Ακτινογραφία θώρακος καταδυόμενης βρογχοκήλης άνω μεσοθωρακίου)",
        'q2818_thyroidectomy_intraop_goiter_parathyroid.png': "PubMed Central · PMC13839619 (Διεγχειρητική τεχνική ολικής θυρεοειδεκτομής και διαφύλαξη παραθυρεοειδούς)",
        'q2819_cushing_pituitary_microadenoma_mri.png': "PubMed Central · PMC8417750 (Ενισχυμένη T1 MRI τουρκικού εφιππίου: μικροαδένωμα υπόφυσης σε νόσο Cushing)",
        'q2819_cushing_pituitary_adenoma_t2_mri.png': "PubMed Central · PMC13770777 (T2-weighted MRI αδενώματος υπόφυσης)",
        'q2819_cushing_bipss_venography.png': "PubMed Central · PMC13819095 (Αμφοτερόπλευρη φλεβογραφία κάτω λιθοειδών κόλπων BIPSS)",
        'q2819_cushing_bilateral_adrenal_hyperplasia_ct.png': "PubMed Central · PMC13658274 (Αξονική τομογραφία αμφοτερόπλευρης επινεφριδιακής υπερπλασίας σε νόσο Cushing)",
        'q2820_mtc_thyroid_nodule_us.png': "PubMed Central · PMC13822052 (Υπερηχογράφημα συμπαγούς υποηχογενούς όζου θυρεοειδούς)",
        'q2820_mtc_color_doppler_us.png': "PubMed Central · PMC13815594 (Έγχρωμο Doppler υπερηχογράφημα υπεράγγειας θυρεοειδικής μάζας)",
        'q2820_pheochromocytoma_adrenal_ct.png': "PubMed Central · PMC13810347 (Αξονική τομογραφία δεξιού επινεφριδιακού φαιοχρωμοκυττώματος)",
        'q2820_men2_somatostatin_pet_ct.png': "PubMed Central · PMC13761952 (68Ga-DOTATOC PET/CT σταδιοποίησης νευροενδοκρινούς νεοπλασίας)",
        'q2821_ptc_taller_than_wide_us.png': "PubMed Central · PMC13833308 (Υπερηχογραφική διάκριση κακοήθους θηλώδους όζου θυρεοειδούς έναντι καλοήθους)",
        'q2821_ptc_capsular_invasion_doppler_us.png': "PubMed Central · PMC13830048 (B-mode και Doppler US θηλώδους καρκινώματος με καψική διήθηση)",
        'q2821_ptc_i131_whole_body_scan.png': "PubMed Central · PMC13640805 (Ολόσωμο σπινθηρογράφημα I-131 μετά από θυρεοειδεκτομή για θηλώδες καρκίνωμα)",
        'q2821_thyroidectomy_rln_parathyroid_technique.png': "PubMed Central · PMC13834011 (Χειρουργική ανατομία θυρεοειδεκτομής: προστασία RLN και παραθυρεοειδών)",
        'q2822_mtc_occult_nodule_us.png': "PubMed Central · PMC13667493 (Υπερηχογράφημα δεξιού θυρεοειδικού όζου)",
        'q2822_cervical_lymph_node_levels_vi.png': "PubMed Central · PMC13705480 (Τραχηλικά λεμφαδενικά διαμερίσματα Levels I–VI)",
        'q2822_neck_dissection_thoracic_duct_intraop.png': "PubMed Central · PMC13705480 (Διεγχειρητική τεχνική τραχηλικού καθαρισμού: διαφύλαξη θωρακικού πόρου)",
        'q2822_thyroidectomy_specimen_mtc.png': "PubMed Central · PMC13822052 (Χειρουργικό παρασκεύασμα ολικής θυρεοειδεκτομής)",
        'q2823_mtc_shear_wave_elastography.png': "PubMed Central · PMC13815594 (Υπερηχογραφική ελαστογραφία SWE θυρεοειδικού όζου)",
        'q2823_mtc_neck_ct_staging.png': "PubMed Central · PMC13822052 (Αξονική τομογραφία τραχήλου μυελοειδούς καρκινώματος και λεμφαδένων)",
        'q2823_mtc_chest_ct_metastases.png': "PubMed Central · PMC13822052 (Αξονική τομογραφία θώρακος σταδιοποίησης)",
        'q2823_net_dotatate_pet_scintigraphy.png': "PubMed Central · PMC13825298 (Ολόσωμο σπινθηρογράφημα και 68Ga-DOTATATE PET/CT νευροενδοκρινούς νεοπλασίας)",
        'q2824_atc_ultrasound_serial.png': "PubMed Central · PMC13823656 (Υπερηχογράφημα αναπλαστικού καρκίνου θυρεοειδούς)",
        'q2824_atc_neck_ct_tracheal_compression.png': "PubMed Central · PMC13823656 (Αξονική τομογραφία τραχήλου ATC με πίεση τραχείας)",
        'q2824_atc_ct_ijv_tumor_thrombus.png': "PubMed Central · PMC13798369 (CT τραχήλου με ενδοαυλικό νεοπλασματικό θρόμβο έσω σφαγίτιδας)",
        'q2824_atc_intraop_ijv_thrombus_resection.png': "PubMed Central · PMC13798369 (Διεγχειρητική αντιμετώπιση νεοπλασματικού θρόμβου έσω σφαγίτιδας)",
        'q2825_graves_tc99m_scintigraphy.png': "PubMed Central · PMC13801844 (Σπινθηρογράφημα θυρεοειδούς Tc-99m διάχυτης υπερπρόσληψης)",
        'q2825_graves_thyroid_inferno_microvascular_us.png': "PubMed Central · PMC13747774 (Μικροαγγειακό Doppler US 'thyroid inferno' σε νόσο Graves)",
        'q2825_graves_orbitopathy_t2_mri.png': "PubMed Central · PMC13815461 (T2 MRI κόγχων σε θυρεοειδική οφθαλμοπάθεια Graves)",
        'q2825_subacute_thyroiditis_multiparametric_us.png': "PubMed Central · PMC13804831 (Πολυπαραμετρικό US υποξείας θυρεοειδίτιδας de Quervain)",
        'q2826_mtc_bilateral_thyroid_us.png': "PubMed Central · PMC13460669 (Υπερηχογράφημα αμφοτερόπλευρων θυρεοειδικών όζων)",
        'q2826_mtc_neck_ct_scintigraphy.png': "PubMed Central · PMC13839619 (CT τραχήλου και σπινθηρογράφημα θυρεοειδούς)",
        'q2826_mtc_whole_body_pet_ct.png': "PubMed Central · PMC13789665 (Ολόσωμο PET/CT σταδιοποίησης MTC)",
        'q2826_retroperitoneal_pheo_resection_intraop.png': "PubMed Central · PMC13667493 (Διεγχειρητική εξαίρεση παρανεφρικής/επινεφριδιακής μάζας)",
        'q2827_men2_parathyroid_sestamibi_spect_ct.png': "PubMed Central · PMC13788756 (Σπινθηρογράφημα Tc-99m Sestamibi και SPECT/CT υπερπαραθυρεοειδισμού)",
        'q2827_men2_multiple_parathyroid_4dct_pet.png': "PubMed Central · PMC13785468 (18F-FECh PET-CT και διφασική CT πολλαπλών παραθυρεοειδικών αδενωμάτων)",
        'q2827_men2_pheochromocytoma_adrenal_ct.png': "PubMed Central · PMC13687284 (Αξονική τομογραφία αριστερού επινεφριδιακού φαιοχρωμοκυττώματος)",
        'q2827_men2_bilateral_adrenal_dotanoc_pet_ct.png': "PubMed Central · PMC13818797 (68Ga-DOTANOC PET/CT αμφοτερόπλευρων επινεφριδιακών αλλοιώσεων)",
        'q2828_phpt_parathyroid_doppler_polar_vessel.png': "PubMed Central · PMC11719470 (EcoColor Doppler US παραθυρεοειδικού αδενώματος με πολική αρτηρία)",
        'q2828_phpt_sestamibi_early_delayed.png': "PubMed Central · PMC13839637 (Διφασικό σπινθηρογράφημα Tc-99m Sestamibi παραθυρεοειδούς)",
        'q2828_phpt_hand_subperiosteal_resorption_xray.png': "PubMed Central · PMC13802938 (Ακτινογραφία άκρας χειρός με υποπεριοστική απορρόφηση)",
        'q2828_phpt_parathyroidectomy_specimen.png': "PubMed Central · PMC13838020 (Χειρουργικό παρασκεύασμα παραθυρεοειδεκτομής)",
        'q2829_thpt_parathyroid_us_spect_ct.png': "PubMed Central · PMC13796337 (Υπερηχογράφημα και SPECT/CT αυτόνομου παραθυρεοειδούς)",
        'q2829_thpt_brown_tumor_cranial_ct.png': "PubMed Central · PMC13802938 (Αξονική τομογραφία κρανίου με φαιό όγκο brown tumor)",
        'q2829_thpt_brown_tumor_ilium_ct.png': "PubMed Central · PMC13802938 (Αξονική τομογραφία πυέλου με φαιό όγκο λαγονίου οστού)",
        'q2829_renal_osteodystrophy_radiographs.png': "PubMed Central · PMC13824685 (Ακτινογραφίες νεφρικής οστεοδυστροφίας σε χρόνια νεφρική νόσο)",
        'q2830_mtc_bmode_doppler_us.png': "PubMed Central · PMC13462562 (B-mode και Color Doppler US θυρεοειδικών εστιών)",
        'q2830_mtc_18f_dopa_pet_ct_neck.png': "PubMed Central · PMC13797920 (18F-DOPA PET/CT τραχήλου σε μυελοειδές καρκίνωμα)",
        'q2830_mtc_coronal_fdg_pet_ct.png': "PubMed Central · PMC13773037 (Στεφανιαία FDG PET/CT αριστερού θυρεοειδικού λοβού)",
        'q2830_mtc_dopa_vs_fap_mip_pet.png': "PubMed Central · PMC13731261 (Συγκριτική ολόσωμη MIP PET σε μυελοειδές καρκίνωμα)",
        'q2831_thyroid_cold_nodule_tc99m_scintigraphy.png': "PubMed Central · PMC12695418 (Σπινθηρογράφημα θυρεοειδούς Tc-99m ψυχρού όζου)",
        'q2831_thyroid_calcifications_us_types.png': "PubMed Central · PMC13832048 (Υπερηχογραφική μορφολογία επασβεστώσεων θυρεοειδικών όζων)",
        'q2831_thyroid_multimodal_us_scan_ct.png': "PubMed Central · PMC13839678 (Πολυτροπική απεικόνιση θυρεοειδούς: US, σπινθηρογράφημα και CT)",
        'q2831_thyroid_postop_i131_wbs.png': "PubMed Central · PMC13020144 (Μετεγχειρητικό ολόσωμο σπινθηρογράφημα I-131)",
        'q2832_mtc_doppler_feeding_vessel_us.png': "PubMed Central · PMC13735074 (B-mode και Color Doppler US υπεράγγειου θυρεοειδικού όζου)",
        'q2832_mtc_neck_fdg_pet_ct.png': "PubMed Central · PMC13792587 (18F-FDG PET/CT τραχήλου)",
        'q2832_mtc_hepatic_metastases_cect.png': "PubMed Central · PMC13792587 (Ενισχυμένη CT κοιλίας ηπατικών μεταστάσεων)",
        'q2832_mtc_neck_mri_t1_t2.png': "PubMed Central · PMC13815944 (MRI τραχήλου T1/T2)",
        'q2833_ptc_hypoechoic_nodule_us.png': "PubMed Central · PMC13728306 (Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς)",
        'q2833_ptc_cervical_lymph_node_us.png': "PubMed Central · PMC13757118 (Υπερηχογράφημα μεταστατικών τραχηλικών λεμφαδένων Level IV)",
        'q2833_ptc_psammoma_bodies_histology.png': "PubMed Central · PMC13612848 (Ιστοπαθολογία H&E θηλώδους καρκινώματος με ψαμμώδη σωμάτια)",
        'q2833_ptc_i131_wbs_spect_ct.png': "PubMed Central · PMC13743352 (Ολόσωμο σπινθηρογράφημα I-131 και SPECT/CT)",
        'q2834_hashimoto_diffuse_us_grading.png': "PubMed Central · PMC12971154 (Υπερηχογραφική βαθμονόμηση διάχυτης θυρεοειδοπάθειας Hashimoto)",
        'q2834_riedel_thyroiditis_tracheal_cxr.png': "PubMed Central · PMC13627733 (Ακτινογραφίες θώρακος σε ινώδη θυρεοειδίτιδα Riedel)",
        'q2834_riedel_thyroiditis_fdg_pet_ct.png': "PubMed Central · PMC13627733 (FDG-PET/CT τραχήλου σε θυρεοειδίτιδα Riedel)",
        'q2834_thyroid_scintigraphy_nodule_vs_hypo.png': "PubMed Central · PMC12508645 (Σπινθηρογράφημα Tc-99m αυτόνομου όζου)",
        'q2835_hashimoto_septa_micronodules_doppler_us.png': "PubMed Central · PMC13814638 (Υπερηχογράφημα Hashimoto: ινώδη διαφράγματα, μικροοζίδια και Doppler)",
        'q2835_hashimoto_nodular_swe_elastography.png': "PubMed Central · PMC13178369 (Ελαστογραφία SWE οζώδους θυρεοειδίτιδας Hashimoto)",
        'q2835_thyroid_nodule_sw_propagation_map.png': "PubMed Central · PMC13565322 (Χάρτης διάδοσης εγκαρσίων κυμάτων SWE θυρεοειδούς)",
        'q2835_thyroiditis_reduced_vascularity_doppler_us.png': "PubMed Central · PMC13816202 (Color Doppler US μειωμένης αγγείωσης σε θυρεοειδίτιδα)",
        'q2836_mng_benign_nodule_us_elastography.png': "PubMed Central · PMC13835382 (Υπερηχογράφημα και ελαστογραφία καλοήθους θυρεοειδικού όζου)",
        'q2836_mng_substernal_tracheal_deviation_cxr.png': "PubMed Central · PMC13833355 (Ακτινογραφία θώρακος καταδυόμενης βρογχοκήλης με παρεκτόπιση τραχείας)",
        'q2836_mng_retrosternal_tracheal_compression_ct.png': "PubMed Central · PMC13833355 (CT θώρακος οπισθοστερνικής βρογχοκήλης με συμπίεση τραχείας)",
        'q2836_mng_scintigraphy_us_correlation.png': "PubMed Central · PMC13725232 (Σπινθηρογράφημα θυρεοειδούς και US σε ασύμμετρη βρογχοκήλη)",
        'q2837_pa_adrenal_multiplanar_ct.png': "PubMed Central · PMC13819044 (Πολυεπίπεδη CT επινεφριδίων σε πρωτοπαθή υπεραλδοστερονισμό)",
        'q2837_pa_avs_bilateral_venography.png': "PubMed Central · PMC13781191 (Αμφοτερόπλευρη φλεβογραφία επινεφριδικών φλεβών AVS)",
        'q2837_pa_selective_avs_angiography.png': "PubMed Central · PMC13663619 (Εκλεκτική αγγειογραφία και δειγματοληψία AVS)",
        'q2837_pa_retroperitoneoscopic_adrenalectomy.png': "PubMed Central · PMC13794984 (Οπισθοπεριτονεοσκοπική επινεφριδεκτομή)",
        'q2838_phpt_4dct_parathyroid_adenoma.png': "PubMed Central · PMC13739947 (4D-CT τραχήλου παραθυρεοειδικού αδενώματος)",
        'q2838_phpt_parathyroid_adenoma_us_doppler.png': "PubMed Central · PMC13739947 (Υπερηχογράφημα B-mode και Color Doppler παραθυρεοειδικού αδενώματος)",
        'q2838_phpt_nephrocalcinosis_unenhanced_ct.png': "PubMed Central · PMC13817185 (CT κοιλίας αμφοτερόπλευρης νεφρασβέστωσης)",
        'q2838_phpt_minimally_invasive_parathyroidectomy.png': "PubMed Central · PMC13739947 (Ελάχιστα επεμβατική παραθυρεοειδεκτομή MIP)",
        'q2839_phpt_ectopic_mediastinal_scintigraphy.png': "PubMed Central · PMC13645578 (Σπινθηρογράφημα Tc-99m Sestamibi έκτοπου μεσοθωρακικού αδενώματος)",
        'q2839_phpt_ectopic_mediastinal_ct.png': "PubMed Central · PMC13645578 (CT θώρακος έκτοπου μεσοθωρακικού παραθυρεοειδικού αδενώματος)",
        'q2839_phpt_ectopic_mediastinal_mri.png': "PubMed Central · PMC13645578 (MRI θώρακος έκτοπου μεσοθωρακικού παραθυρεοειδικού αδενώματος)",
        'q2839_phpt_skeletal_genu_valgum_xray.png': "PubMed Central · PMC13780119 (Ακτινογραφία κάτω άκρων σε χρόνιο υπερπαραθυρεοειδισμό)",
        'q2840_phpt_jaw_brown_tumor_cbct.png': "PubMed Central · PMC13763939 (CBCT γνάθου με φαιό όγκο σε οστική μορφή PHPT)",
        'q2840_phpt_bone_superscan_ectopic_calc.png': "PubMed Central · PMC13571905 (Σπινθηρογράφημα 99mTc-MDP superscan και CT έκτοπων αποτιτανώσεων)",
        'q2840_phpt_metabolic_bone_superscan.png': "PubMed Central · PMC12999700 (Μεταβολικό superscan σπινθηρογράφημα οστών 99mTc-MDP)",
        'q2840_phpt_renal_staghorn_calculi_us.png': "PubMed Central · PMC13794235 (Υπερηχογράφημα νεφρών με νεφρολιθίαση σε νεφρική μορφή PHPT)",
        'q2841_phpt_fch_met_pet_ct.png': "PubMed Central · PMC13727939 (18F-Fluorocholine και 11C-Methionine PET/CT παραθυρεοειδικού αδενώματος)",
        'q2841_phpt_ectopic_parathyroid_us.png': "PubMed Central · PMC13675872 (Υπερηχογράφημα τραχήλου προεγχειρητικού εντοπισμού παραθυρεοειδούς)",
        'q2841_phpt_missed_parathyroid_locations.png': "PubMed Central · PMC13800766 (Ανατομικές θέσεις παραλειφθέντων παραθυρεοειδών)",
        'q2841_phpt_giant_parathyroid_adenoma_specimen.png': "PubMed Central · PMC13784386 (Παρασκεύασμα και ιστολογία μονήρους παραθυρεοειδικού αδενώματος)",
        'q2842_adrenal_incidentaloma_serial_ct_growth.png': "PubMed Central · PMC13658264 (Σειριακή CT επινεφριδιακού τυχαιώματος με αύξηση μεγέθους)",
        'q2842_adrenal_incidentaloma_fdg_pet_ct.png': "PubMed Central · PMC13838583 (18F-FDG PET/CT αριστερής επινεφριδιακής βλάβης)",
        'q2842_adrenal_incidentaloma_ddx_hu_size.png': "PubMed Central · PMC13801025 (Διαφοροδιαγνωστικά κριτήρια HU και μεγέθους επινεφριδιακού τυχαιώματος)",
        'q2842_adrenal_tumor_histology_ihc.png': "PubMed Central · PMC13658264 (Ιστοπαθολογία και ανοσοϊστοχημεία όγκου επινεφριδίου)",
        'q2843_ckd_atrophic_kidneys_us.png': "PubMed Central · PMC13840950 (Υπερηχογράφημα ατροφικών νεφρών σε χρόνια νεφρική ανεπάρκεια)",
        'q2843_ckd_cortical_thinning_cect.png': "PubMed Central · PMC13840636 (CT νεφρών με φλοιώδη λέπτυνση σε χρόνια νεφρική νόσο)",
        'q2843_cystic_parathyroid_adenoma_us_doppler.png': "PubMed Central · PMC13586838 (Υπερηχογράφημα B-mode και Doppler κυστικού παραθυρεοειδικού αδενώματος)",
        'q2843_cystic_parathyroid_adenoma_histology.png': "PubMed Central · PMC13746972 (Ιστοπαθολογία κυστικού παραθυρεοειδικού αδενώματος)",
        'q2844_men1_pancreas_ct_parathyroid_doppler.png': "PubMed Central · PMC13693847 (CT παγκρέατος και Doppler US παραθυρεοειδούς σε MEN-1)",
        'q2844_men1_parathyroid_hyperplasia_histology.png': "PubMed Central · PMC13797355 (Ιστοπαθολογία υπερπλασίας παραθυρεοειδών αδένων)",
        'q2844_men1_pancreatic_net_dopa_pet_ihc.png': "PubMed Central · PMC13717193 (PET παγκρεατικής εστίας και ανοσοϊστοχημεία)",
        'q2844_men1_pituitary_macroadenoma_mri.png': "PubMed Central · PMC13774872 (MRI υπόφυσης μακροαδενώματος σε MEN-1)",
        'q2845_men2a_mtc_thyroid_calcifications_us.png': "PubMed Central · PMC13727991 (Υπερηχογράφημα θυρεοειδούς με επασβεστώσεις σε MEN-2A)",
        'q2845_men2a_neck_ct_central_compartment.png': "PubMed Central · PMC13657454 (Στεφανιαία CT τραχήλου σε MEN-2A)",
        'q2845_men2a_bilateral_pheochromocytoma_ct.png': "PubMed Central · PMC13561630 (CT αμφοτερόπλευρων φαιοχρωμοκυττωμάτων σε MEN-2A)",
        'q2845_men2a_18f_dopa_pet_ct.png': "PubMed Central · PMC13393570 (18F-DOPA PET/CT σε σύνδρομο MEN-2A / MTC)",
        'q2846_men2b_marfanoid_scoliosis_xray.png': "PubMed Central · PMC13839642 (Ακτινογραφία ΣΣ μαρφανοειδούς σκολίωσης)",
        'q2846_men2b_adrenal_pheochromocytoma_ct.png': "PubMed Central · PMC13609912 (CT επινεφριδιακού φαιοχρωμοκυττώματος)",
        'q2846_men2b_gi_ganglioneuroma_endoscopy.png': "PubMed Central · PMC13793457 (Ενδοσκόπηση γαστρεντερικού γαγγλιονευρώματος)",
        'q2846_men2b_megacolon_intraoperative.png': "PubMed Central · PMC13692320 (Διεγχειρητική εικόνα μεγακόλου)",
        'q2847_zes_duodenal_ulcer_egd.png': "PubMed Central · PMC5339521 (EGD μεταβολβικού δωδεκαδακτυλικού έλκους σε ZES)",
        'q2847_zes_esophagitis_ulcers_egd.png': "PubMed Central · PMC6188020 (EGD οισοφαγίτιδας & πολλαπλών ελκών σε ZES)",
        'q2847_zes_gastrinoma_duodenal_ct.png': "PubMed Central · PMC1181810 (CT κοιλίας δωδεκαδακτυλικού γαστρινώματος)",
        'q2847_zes_gastrinoma_axial_coronal_ct.png': "PubMed Central · PMC12305086 (Εγκάρσια και στεφανιαία CT γαστρινώματος)",
        'q2848_thyroidectomy_vocal_cord_laryngoscopy.png': "PubMed Central · PMC11230793 (Λαρυγγοσκόπηση φωνητικών χορδών μετεγχειρητικά)",
        'q2848_thyroidectomy_neck_doppler_us.png': "PubMed Central · PMC13736215 (Υπερηχογράφημα & Color Doppler θυρεοειδούς)",
        'q2848_thyroidectomy_parathyroid_autofluorescence.png': "PubMed Central · PMC13336786 (Διεγχειρητικός αυτοφθορισμός παραθυρεοειδών PTeye)",
        'q2848_thyroidectomy_parathyroid_icg_angiography.png': "PubMed Central · PMC10570973 (Αγγειογραφία φθορισμού ICG παραθυρεοειδών)",
        'q2849_phpt_upper_extremity_brown_tumors_xray.png': "PubMed Central · PMC8122575 (Ακτινογραφία άνω & κάτω άκρων σε PHPT)",
        'q2849_phpt_spine_pelvis_osteopenia_xray.png': "PubMed Central · PMC3687060 (Ακτινογραφία ΣΣ/πυέλου οστεοπενίας σε PHPT)",
        'q2849_phpt_sestamibi_spect_ct.png': "PubMed Central · PMC6481205 (Σπινθηρογράφημα 99mTc-Sestamibi & SPECT/CT)",
        'q2849_phpt_parathyroid_crisis_ct.png': "PubMed Central · PMC3665140 (CT τραχήλου-μεσοθωρακίου σε υπερπαραθυρεοειδική κρίση)",
        'q2850_vipoma_arterial_ct_pet.png': "PubMed Central · PMC9306119 (Δυναμική CT και PET παγκρεατικού VIPώματος)",
        'q2850_vipoma_pancreatic_head_ct.png': "PubMed Central · PMC13616065 (CT κοιλίας VIPώματος κεφαλής παγκρέατος)",
        'q2850_vipoma_68ga_dotatate_pet_ct.png': "PubMed Central · PMC11750990 (68Ga-DOTATATE PET/CT μεταστατικού VIPώματος)",
        'q2850_vipoma_liver_metastases_mri.png': "PubMed Central · PMC8655459 (MRI ήπατος μεταστάσεων VIPώματος)",
        'q2851_cushing_right_adrenal_adenoma_ct.png': "PubMed Central · PMC8784700 (CT αδενώματος δεξιού επινεφριδίου σε Cushing)",
        'q2851_cushing_lipid_rich_adenoma_ct.png': "PubMed Central · PMC10773207 (Μη ενισχυμένη CT λιπώδους επινεφριδιακού αδενώματος 5 HU)",
        'q2851_cushing_chemical_shift_mri_avs.png': "PubMed Central · PMC9749782 (MRI χημικής μετατόπισης & φλεβοληψία επινεφριδίων)",
        'q2851_cushing_bilateral_adrenal_adenoma_ct.png': "PubMed Central · PMC6824822 (CT αμφοτερόπλευρων επινεφριδιακών αδενωμάτων)",
        'q2852_pheo_pelvic_paraganglioma_ct.png': "PubMed Central · PMC4220420 (CT πυέλου παραγαγγλιώματος με αυξημένες μετανεφρίνες)",
        'q2852_pheo_vhl_bilateral_ct_mibg.png': "PubMed Central · PMC3362869 (CT κοιλίας και σπινθηρογράφημα MIBG σε φαιοχρωμοκύττωμα σε VHL)",
        'q2852_pheo_mri_left_adrenal_specimen.png': "PubMed Central · PMC3025878 (MRI και χειρουργικό παρασκεύασμα αριστερού φαιοχρωμοκυττώματος)",
        'q2852_pheo_adrenal_mass_axial_coronal_ct.png': "PubMed Central · PMC5539805 (Εγκάρσια και στεφανιαία ενισχυμένη CT επινεφριδιακής μάζας)",
        'q2853_pheo_123i_mibg_spect_ct.png': "PubMed Central · PMC10066163 (123I-MIBG σπινθηρογράφημα και SPECT/CT δεξιού φαιοχρωμοκυττώματος)",
        'q2853_pheo_ct_fdg_pet_right_adrenal.png': "PubMed Central · PMC10580479 (CT και PET/CT μεγάλου δεξιού φαιοχρωμοκυττώματος)",
        'q2853_pheo_ct_ga68_dotatate_pet.png': "PubMed Central · PMC13663621 (CT και Ga-68 DOTATATE PET/CT επινεφριδιακής μάζας)",
        'q2853_pheo_18f_fdopa_pet_mip.png': "PubMed Central · PMC11439680 (18F-FDOPA PET/CT MIP εικόνες μεταστατικού φαιοχρωμοκυττώματος/παραγαγγλιώματος)",
        'q2854_thyroid_nodule_us_ai_malignant.png': "PubMed Central · PMC13477881 (Υπερηχογράφημα θυρεοειδικού όζου με ενδείξεις κακοήθειας)",
        'q2854_papillary_carcinoma_microcalcifications_us.png': "PubMed Central · PMC2627417 (Υπερηχογράφημα θυρεοειδούς με υποηχογενή όζο και μικροαποτιτανώσεις (θηλώδες καρκίνωμα))",
        'q2854_papillary_vs_benign_nodule_us.png': "PubMed Central · PMC6924132 (Υπερηχογραφικά χαρακτηριστικά θηλώδους καρκινώματος: υποηχογένεια, ανώμαλα όρια, ύψος>πλάτος)",
        'q2854_thyroid_nodule_ceus_hypoechoic.png': "PubMed Central · PMC11441858 (Συμβατικό υπερηχογράφημα και υπερηχογράφημα με σκιαγραφικό (CEUS) μικρού υποηχογενούς θυρεοειδικού όζου)",
        'q2855_graves_99mtc_thyroid_scan.png': "PubMed Central · PMC6481210 (Σπινθηρογράφημα θυρεοειδούς με 99mTc-υπερτεχνητικό σε νόσο Graves)",
        'q2855_graves_doppler_thyroid_inferno.png': "PubMed Central · PMC11080503 (Color Doppler υπερηχογράφημα θυρεοειδούς με αυξημένη αιμάτωση σε νόσο Graves)",
        'q2855_graves_orbitopathy_coronal_ct.png': "PubMed Central · PMC3488994 (Στεφανιαίες CT οφθαλμικών κόγχων σε οφθαλμοπάθεια Graves)",
        'q2855_graves_us_and_scan.png': "PubMed Central · PMC2650990 (Υπερηχογράφημα θυρεοειδούς και σπινθηρογράφημα 99mTc σε νόσο Graves)",
        'q2856_conn_adrenal_ct_mri_multimodal.png': "PubMed Central · PMC13477915 (CT και MRI επινεφριδίων σε πρωτοπαθή υπεραλδοστερονισμό)",
        'q2856_conn_aldosteronoma_8mm_right_adrenal_ct.png': "PubMed Central · PMC7585337 (CT μικρού αδενώματος 8 mm δεξιού επινεφριδίου (αλδοστερόνωμα))",
        'q2856_conn_adrenal_vein_sampling_anatomy.png': "PubMed Central · PMC12622668 (Ανατομία δεξιάς επινεφριδιακής φλέβας: CT και αγγειογραφία για επιλεκτική φλεβοληψία (AVS))",
        'q2856_conn_11c_metomidate_pet_ct.png': "PubMed Central · PMC4405075 (11C-metomidate PET/CT ετερόπλευρου πρωτοπαθούς υπεραλδοστερονισμού)",
        'q2857_neck_mass_airway_compression_ct.png': "PubMed Central · PMC6915117 (Εξωτερική κλινική εικόνα και CT τραχήλου με μεγάλη μάζα που συμπιέζει τον αεραγωγό)",
        'q2857_neck_mass_tracheal_displacement_ct_photo.png': "PubMed Central · PMC10795351 (CT τραχήλου και κλινική φωτογραφία ασθενούς με τραχηλική μάζα και τραχειακή παρεκτόπιση)",
        'q2857_neck_mass_ct_axial_coronal_sagittal.png': "PubMed Central · PMC12751811 (Στεφανιαία, εγκάρσια και οβελιαία CT τραχήλου με μεγάλη μάζα που συμπιέζει τα γειτονικά όργανα)",
        'q2857_large_goiter_clinical_photo.png': "PubMed Central · PMC4024433 (Κλινική φωτογραφία μεγάλης βρογχοκήλης (πρόσθια όψη))",
        'q2858_pheo_pgl_functional_imaging_sdha_mip.png': "PubMed Central · PMC6395427 (Λειτουργική απεικόνιση μεταστατικού φαιοχρωμοκυττώματος/παραγαγγλιώματος (PET και σπινθηρογράφημα))",
        'q2858_pheo_pgl_sdhb_whole_body_pet_mip.png': "PubMed Central · PMC13428017 (Ολόσωμη πρόσθια MIP PET/CT σε μεταστατική νόσηση σε μετάλλαξη SDHB)",
        'q2858_paraganglioma_retroperitoneal_multiphase_ct.png': "PubMed Central · PMC10757060 (Πολυφασική CT μεγάλης οπισθοπεριτοναϊκής μάζας (παραγαγγλίωμα) με έντονη αρτηριακή ενίσχυση και έκπλυση)",
        'q2858_retroperitoneal_cystic_necrotic_mass_ct.png': "PubMed Central · PMC3908537 (CT κοιλίας με μεγάλη οπισθοπεριτοναϊκή μάζα με νεκρωτικό/κυστικό κέντρο)",
        'q2859_adrenal_adenoma_unenhanced_ct_low_density.png': "PubMed Central · PMC3908507 (Μη ενισχυμένη CT δεξιού επινεφριδιακού αδενώματος με χαμηλή πυκνότητα)",
        'q2859_adrenal_incidentaloma_growth_follow_up_ct.png': "PubMed Central · PMC13658283 (Αρχική και επαναληπτική μη ενισχυμένη CT αριστερού τυχαιώματος επινεφριδίου με αύξηση μεγέθους)",
        'q2859_adrenal_nodule_fdg_pet_ct.png': "PubMed Central · PMC3884186 (18F-FDG PET/CT με έντονη πρόσληψη σε αριστερό επινεφριδιακό όζο (SUVmax 9,5))",
        'q2859_adrenocortical_carcinoma_mri_fdg_pet_ct.png': "PubMed Central · PMC12208392 (MRI και FDG PET/CT μεγάλης επινεφριδιακής μάζας (επινεφριδιοφλοιώδες καρκίνωμα))",
        'q2860_parathyroid_us_ct_multi_gland.png': "PubMed Central · PMC9107977 (Υπερηχογράφημα και CT τραχήλου με βλάβες παραθυρεοειδών αδένων)",
        'q2860_parathyroid_sestamibi_planar_early_late.png': "PubMed Central · PMC10768879 (Πρόσθιες planar εικόνες 99mTc-sestamibi τραχήλου και θώρακα στα 20 και 120 λεπτά)",
        'q2860_parathyroid_18f_fch_pet_ct.png': "PubMed Central · PMC10172498 (18F-FCH PET/CT παραθυρεοειδών με εστιακές προσλήψεις (RI, LS))",
        'q2860_ectopic_mediastinal_parathyroid_ct_pet_scinti.png': "PubMed Central · PMC12300348 (CT, PET/CT και σπινθηρογράφημα έκτοπου μεσοθωρακικού παραθυρεοειδούς αδένα)",
        'q2861_insulinoma_eus_hypoechoic_pancreatic_body.png': "PubMed Central · PMC12617529 (Ενδοσκοπικό υπερηχογράφημα παγκρέατος με υποηχογενή μάζα 9×18 mm στο σώμα)",
        'q2861_insulinoma_eus_doppler_head_of_pancreas.png': "PubMed Central · PMC8084425 (EUS με Doppler σε υποηχογενή στρογγυλό όγκο στην κεφαλή του παγκρέατος)",
        'q2861_insulinoma_68ga_exendin_pet_ct.png': "PubMed Central · PMC11505447 (68Ga-exendin PET (MIP) και PET/CT εστιακού ινσουλινώματος)",
        'q2861_insulinoma_ct_pancreatic_tail_nodule.png': "PubMed Central · PMC11713962 (CT κοιλίας με οζώδη βλάβη 17×15 mm παρά την ουρά του παγκρέατος (ινσουλίνωμα))",
        'q2862_glucagonoma_large_pancreatic_mass_liver_met_ct.png': "PubMed Central · PMC10580484 (CT κοιλίας με μεγάλη λοβώδη ενισχυόμενη μάζα παγκρέατος και ηπατική μετάσταση)",
        'q2862_glucagonoma_rash_ct_octreoscan_mri.png': "PubMed Central · PMC6432982 (Εξάνθημα (νεκρολυτικό μεταναστευτικό ερύθημα), CT, σπινθηρογράφημα οκτρεοτίδης και MRI γλουκαγονώματος)",
        'q2862_glucagonoma_tail_mass_measured_ct.png': "PubMed Central · PMC12817005 (CT παγκρέατος με καλά αφοριζόμενη ετερογενή μάζα στην ουρά (29×33 mm))",
        'q2862_glucagonoma_ct_histology_ihc.png': "PubMed Central · PMC3171381 (Αξονική και στεφανιαία CT με οζώδη μάζα 5–7 cm στο πάγκρεας, ιστολογία (H&E) και ανοσοϊστοχημεία)",
        'q2863_shpt_four_gland_hyperplasia_fch_pet_ct.png': "PubMed Central · PMC11843837 (18F-Choline PET/CT με υπερπλασία και των τεσσάρων παραθυρεοειδών αδένων)",
        'q2863_parathyroid_ct_scintigraphy_laparoscopic_view.png': "PubMed Central · PMC6518768 (CT τραχήλου-θώρακα, σπινθηρογράφημα 99mTc και χειρουργική εικόνα υπερλειτουργούντος παραθυρεοειδούς)",
        'q2863_tumoral_calcinosis_ct_before_after_parathyroidectomy.png': "PubMed Central · PMC10018971 (CT πυέλου με εκτεταμένες αποτιτανώσεις μαλακών μορίων πριν και μετά παραθυρεοειδεκτομή)",
        'q2863_hyperparathyroidism_bone_scan_superscan.png': "PubMed Central · PMC8146279 (Σπινθηρογράφημα οστών 99mTc-διφωσφονικών με διάχυτη αυξημένη πρόσληψη στον σκελετό)",
        'q2864_scrofula_tuberculous_node_us.png': "PubMed Central · PMC13605596 (Υπερηχογράφημα τραχηλικής λεμφαδενίτιδας από φυματίωση (scrofula) με νεκρωτική συλλογή)",
        'q2864_cervical_nodes_fdg_pet_ct.png': "PubMed Central · PMC12699838 (FDG PET/CT με έντονη πρόσληψη σε οπίσθιο φαρυγγικό τοίχωμα και δεξιούς τραχηλικούς λεμφαδένες)",
        'q2864_cervical_lesion_ct_mri_pet.png': "PubMed Central · PMC3465010 (CT, MRI και PET/CT τραχηλικής βλάβης)",
        'q2864_cervical_node_mimic_charcoal_granuloma_us_pet_ct.png': "PubMed Central · PMC4296270 (US, PET/CT, CT και ιστολογία κοκκιώματος από άνθρακα που μιμείται μεταστατικό τραχηλικό λεμφαδένα)",
        'q2865_neck_node_unknown_primary_mri_pet_ct.png': "PubMed Central · PMC10630387 (MRI και PET/CT τραχήλου με μετάσταση σε λεμφαδένα και άγνωστη πρωτοπαθή εστία)",
        'q2865_vagal_paraganglioma_neck_ct.png': "PubMed Central · PMC12650779 (Στεφανιαία, οβελιαία και εγκάρσιες ενισχυμένες CT τραχήλου με παραγαγγλίωμα του πνευμονογαστρικού)",
        'q2865_neck_mass_ct_left_lateral_measured.png': "PubMed Central · PMC5574523 (Ενισχυμένη εγκάρσια CT τραχήλου με μάζα στην αριστερή πλάγια χώρα του τραχήλου)",
        'q2865_neck_dissection_specimen_levels.png': "PubMed Central · PMC9653098 (Παρασκεύασμα τραχηλικού λεμφαδενικού καθαρισμού με σήμανση των επιπέδων και MRI παρασκευάσματος)",
        'q2866_phpt_clavicle_brown_tumor_ct.png': "PubMed Central · PMC5671544 (CT θώρακα/κλείδας με φαιό όγκο δεξιάς κλείδας σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
        'q2866_phpt_nephrolithiasis_nephrocalcinosis_ct.png': "PubMed Central · PMC10035194 (Στεφανιαία CT κοιλίας με νεφρολιθίαση και νεφρασβέστωση σε PHPT)",
        'q2866_phpt_parathyroid_adenoma_4d_ct.png': "PubMed Central · PMC13687754 (Πολυφασική 4D-CT τραχήλου παραθυρεοειδικού αδενώματος κάτωθεν του δεξιού λοβού)",
        'q2866_phpt_multimodal_mri_us_spect_adenoma.png': "PubMed Central · PMC13537962 (Πολυτροπική απεικόνιση (MRI T2/DWI/DCE, US Doppler & SPECT/CT) δεξιού άνω παραθυρεοειδικού αδενώματος)",
        'q2867_thyroid_carcinoma_cold_nodule_scan.png': "PubMed Central · PMC4918487 (Σπινθηρογράφημα θυρεοειδούς με ψυχρό όζο στον δεξιό λοβό (καρκίνωμα θυρεοειδούς))",
        'q2867_tshoma_pituitary_mri_doppler_thyroid_scan.png': "PubMed Central · PMC7424009 (MRI υπόφυσης, Doppler θυρεοειδούς και σπινθηρογράφημα 99mTc σε σπάνιο TSHωμα υπόφυσης)",
        'q2867_struma_ovarii_i123_whole_body_spect_ct.png': "PubMed Central · PMC3948908 (Ολόσωμο σπινθηρογράφημα I-123 και SPECT/CT πυέλου σε έκτοπο θυρεοειδικό ιστό (struma ovarii))",
        'q2867_ectopic_thyroid_mri_ct.png': "PubMed Central · PMC10955116 (Οβελιαία/στεφανιαία MRI και CT έκτοπου θυρεοειδικού ιστού)",
        'q2868_male_choriocarcinoma_hcg_ct.png': "PubMed Central · PMC10989191 (CT θώρακα/κοιλίας ανδρικού χοριοκαρκινώματος με συστηματικές μεταστάσεις (hCG-επαγόμενη θυρεοτοξίκωση))",
        'q2868_hydatidiform_mole_snowstorm_us.png': "PubMed Central · PMC7773465 (Υπερηχογράφημα κοιλίας μύλης κύησης (εικόνα χιονοθύελλας) σε hCG-θυρεοτοξίκωση)",
        'q2868_struma_ovarii_us_cxr_ct_mri.png': "PubMed Central · PMC5796437 (Υπερηχογράφημα, CXR, CT και MRI πυέλου σε τεράτωμα ωοθήκης / struma ovarii)",
        'q2868_thyrotoxicosis_orbital_mri.png': "PubMed Central · PMC5640566 (Αξονική και στεφανιαία MRI οφθαλμικών κόγχων σε θυρεοτοξίκωση)",
        'q2869_subacute_thyroiditis_hypoechoic_doppler_us.png': "PubMed Central · PMC8172948 (Υπερηχογράφημα και Color Doppler υποξείας θυρεοειδίτιδας de Quervain (μειωμένη αγγείωση))",
        'q2869_subacute_thyroiditis_bilateral_hypoechoic_us.png': "PubMed Central · PMC11604395 (Αμφοτερόπλευρες υποηχογενείς περιοχές στο υπερηχογράφημα θυρεοειδούς σε θυρεοειδίτιδα)",
        'q2869_subacute_thyroiditis_elastography_resolution.png': "PubMed Central · PMC13811806 (Διαχρονική ελαστογραφία SWE θυρεοειδούς σε υποξεία θυρεοειδίτιδα υπό θεραπεία)",
        'q2869_subacute_thyroiditis_99mtc_absent_uptake.png': "PubMed Central · PMC3341442 (Σπινθηρογράφημα θυρεοειδούς 99mTc με εξαιρετικά μειωμένη/απούσα πρόσληψη σε θυρεοειδίτιδα)",
        'q2870_solitary_thyroid_nodule_us.png': "PubMed Central · PMC10799641 (Υπερηχογράφημα μονήρους θυρεοειδικού όζου 2,0 cm με κυστική εκφύλιση)",
        'q2870_solitary_nodule_doppler_us.png': "PubMed Central · PMC10212671 (Color Doppler υπερηχογράφημα μονήρους θυρεοειδικού όζου αριστερού λοβού)",
        'q2870_multinodular_goiter_doppler_us.png': "PubMed Central · PMC9508228 (Υπερηχογράφημα και Doppler πολυοζώδους βρογχοκήλης (πολλαπλοί όζοι))",
        'q2870_diffuse_goiter_us.png': "PubMed Central · PMC11025625 (Υπερηχογράφημα διάχυτης βρογχοκήλης χωρίς διακριτό μονήρη όζο)",
        'q2871_radiation_thyroid_carcinoma_us_doppler.png': "PubMed Central · PMC6339388 (Υπερηχογράφημα και Doppler θυρεοειδικού καρκινώματος μετά από ακτινοβόληση τραχήλου)",
        'q2871_pediatric_ptc_cervical_nodes_us.png': "PubMed Central · PMC11854475 (Υπερηχογράφημα παιδιατρικού θηλώδους καρκινώματος θυρεοειδούς και τραχηλικών λεμφαδένων)",
        'q2871_cervical_lymph_node_rads_us_doppler.png': "PubMed Central · PMC12890614 (Ταξινόμηση τραχηλικών λεμφαδένων Node-RADS 1–5 (2D US και Color Doppler))",
        'q2871_fap_cribriform_morular_thyroid_us_ct.png': "PubMed Central · PMC11967218 (Υπερηχογράφημα, ελαστογραφία, Doppler και CT θυρεοειδικού καρκινώματος σε οικογενή πολυποδίαση (FAP))",
        'q2872_follicular_carcinoma_benign_appearing_us_doppler.png': "PubMed Central · PMC6203532 (Υπερηχογράφημα B-mode και Color Doppler θυλακιώδους καρκινώματος με «καλοήθη» μορφολογία)",
        'q2872_follicular_neoplasm_capsule_us_gross_histology.png': "PubMed Central · PMC12395349 (Υπερηχογράφημα, μακροσκοπική εικόνα και ιστολογία (H&E) κάψας θυλακιώδους νεοπλάσματος)",
        'q2872_follicular_carcinoma_ijv_vascular_invasion_us.png': "PubMed Central · PMC9334953 (Υπερηχογράφημα και Color Doppler αγγειακής διήθησης/θρόμβου έσω σφαγίτιδας σε θυλακιώδες καρκίνωμα)",
        'q2872_papillary_carcinoma_fna_cytology_grooves.png': "PubMed Central · PMC10559490 (Κυτταρολογία FNA θηλώδους καρκινώματος με πυρηνικές αύλακες και ενδοπυρηνικά ψευδοεγκλείσματα)",
        'q2873_anaplastic_thyroid_carcinoma_us.png': "PubMed Central · PMC10017899 (Υπερηχογράφημα ταχέως διηθητικού αναπλαστικού καρκινώματος θυρεοειδούς (~5%))",
        'q2873_follicular_thyroid_carcinoma_skull_metastasis_ct.png': "PubMed Central · PMC8403711 (Αξονική τομογραφία κεφαλής με οστεολυτική μετάσταση θυλακιώδους καρκινώματος (~20%))",
        'q2873_medullary_thyroid_carcinoma_us.png': "PubMed Central · PMC8488480 (Υπερηχογράφημα μυελοειδούς καρκινώματος θυρεοειδούς (~5%) στον αριστερό λοβό)",
        'q2873_medullary_thyroid_carcinoma_pet_mri_ct.png': "PubMed Central · PMC6642782 (Πολυτροπική απεικόνιση (MRI-DWI/DCE, FDG PET/MRI, PET/CT) μεταστατικού μυελοειδούς καρκινώματος)",
        'q2874_renal_parenchymal_atrophy_histology.png': "PubMed Central · PMC3306738 (Ιστοπαθολογία βαριάς νεφρικής παρεγχυματικής ατροφίας και σπειραματοσκλήρυνσης)",
        'q2874_polycystic_kidney_paraganglioma_specimen.png': "PubMed Central · PMC12530456 (Πολυκυστική νεφρική παρεγχυματική νόσος και περινεφρικό παραγαγγλίωμα)",
        'q2874_renal_artery_stenosis_angiography_angioplasty.png': "PubMed Central · PMC12187876 (3D αγγειογραφία και αγγειοπλαστική στένωσης νεφρικής αρτηρίας (ιατή υπέρταση))",
        'q2874_aortic_coarctation_cta_3d_reconstruction.png': "PubMed Central · PMC10070858 (Αξονική αγγειογραφία (CTA) και 3D ανασύνθεση στένωσης ισθμού της αορτής (χειρουργική υπέρταση))",
        'q2875_pheochromocytoma_mri_t2_light_bulb.png': "PubMed Central · PMC2878425 (MRI κοιλίας T1/T2 αριστερού φαιοχρωμοκυττώματος με χαρακτηριστικό υψηλό σήμα στην T2 («λαμπτήρας»))",
        'q2875_paraganglioma_t2_haste_mri.png': "PubMed Central · PMC7708655 (Εγκάρσια, οβελιαία και στεφανιαία T2 HASTE MRI εξωεπινεφριδιακού παραγαγγλιώματος)",
        'q2875_zuckerkandl_paraganglioma_coronal_t2_mri.png': "PubMed Central · PMC5417627 (Στεφανιαία T2 HASTE MRI παραγαγγλιώματος οργάνου του Zuckerkandl)",
        'q2875_paraganglioma_68ga_dotanoc_pet_ct.png': "PubMed Central · PMC4228604 (68Ga-DOTANOC PET/CT αορτοκοιλιακού παραγαγγλιώματος (λειτουργικός εντοπισμός))",
        'q2876_tgdc_midline_ultrasound.png': "PubMed Central · PMC10597424 (Υπερηχογράφημα τραχήλου κύστης θυρεογλωσσικού πόρου στη μέση γραμμή)",
        'q2876_tgdc_axial_coronal_t2_mri.png': "PubMed Central · PMC11015499 (Στεφανιαία και εγκάρσια T2 MRI κύστης θυρεογλωσσικού πόρου)",
        'q2876_tgdc_sagittal_axial_ct_mri.png': "PubMed Central · PMC13066707 (Οβελιαία και εγκάρσια CT και T2 MRI κύστης θυρεογλωσσικού πόρου)",
        'q2876_tgdc_sistrunk_preop_mri_ct.png': "PubMed Central · PMC13423986 (Προεγχειρητική MRI και CT κύστης θυρεογλωσσικού πόρου προ επέμβασης Sistrunk)",
        'q2877_cystic_hygroma_neck_ultrasound.png': "PubMed Central · PMC5463163 (Υπερηχογράφημα πλάγιας τραχηλικής χώρας με κυστικό ύγρωμα)",
        'q2877_cystic_hygroma_t2_fat_sat_mri.png': "PubMed Central · PMC3564570 (Εγκάρσια και στεφανιαία T2 MRI κυστικού υγρώματος που περιβάλλει αγγεία και μεσοθωράκιο)",
        'q2877_cystic_hygroma_axial_coronal_mri.png': "PubMed Central · PMC10522499 (Εγκάρσια και στεφανιαία MRI ευμεγέθους δεξιού πλάγιου κυστικού υγρώματος)",
        'q2877_cystic_hygroma_tracheal_deviation_ct.png': "PubMed Central · PMC3071486 (Αξονική τομογραφία τραχήλου αριστερού κυστικού υγρώματος με παρέκκλιση τραχείας)",
        'q2878_cbt_dsa_lyre_sign.png': "PubMed Central · PMC10696408 (Ψηφιακή αφαιρετική αγγειογραφία (DSA) όγκου καρωτιδικού σωματίου («σημείο λύρας»))",
        'q2878_cbt_postcontrast_mri.png': "PubMed Central · PMC3506897 (Ενισχυμένη εγκάρσια και οβελιαία MRI όγκου καρωτιδικού σωματίου στον διχασμό της καρωτίδας)",
        'q2878_cbt_contrast_ct_shamblin.png': "PubMed Central · PMC13572053 (Ενισχυμένη CT τραχήλου προεγχειρητικού σχεδιασμού όγκου καρωτιδικού σωματίου)",
        'q2878_cbt_intraoperative_resection.png': "PubMed Central · PMC5754906 (Διεγχειρητική εικόνα όγκου καρωτιδικού σωματίου και αποκατάσταση διχασμού καρωτίδας)",
        'q2879_graves_goiter_neck_chest_xray.png': "PubMed Central · PMC7353859 (Ακτινογραφία τραχήλου και θώρακα σε ασθενή με νόσο Graves και ακοκκιοκυτταραιμία από θειοναμίδες)",
        'q2879_peritonsillar_abscess_neutropenic_oral.png': "PubMed Central · PMC7310945 (Περιαμυγδαλικό απόστημα / στοματοφαρυγγική λοίμωξη (κλασική εκδήλωση ακοκκιοκυτταραιμίας))",
        'q2879_ptu_hrct_chest_infiltrates.png': "PubMed Central · PMC9251458 (HRCT θώρακος με διάχυτες διηθήσεις εδάφους δίκην θαμβής υάλου σε τοξικότητα προπυλοθειουρακίλης)",
        'q2879_neutropenic_abscesses_ct.png': "PubMed Central · PMC4719202 (Αξονική τομογραφία κοιλίας-πυέλου με βαθιά αποστήματα σε ανοσοκατεσταλμένο/ουδετεροπενικό ασθενή)",
        'q2880_substernal_goiter_tracheal_svc_compression_ct.png': "PubMed Central · PMC12482332 (Αξονική τομογραφία τραχήλου–θώρακος καταδυόμενης βρογχοκήλης με πίεση τραχείας και άνω κοίλης φλέβας)",
        'q2880_retrosternal_toxic_goiter_axial_ct.png': "PubMed Central · PMC9891250 (Εγκάρσιες CT θώρακος οπισθοστερνικής βρογχοκήλης με στένωση και παρέκκλιση τραχείας)",
        'q2880_giant_goiter_sagittal_t2_mri.png': "PubMed Central · PMC8269993 (Οβελιαία T2 MRI τραχήλου–μεσοθωρακίου ευμεγέθους βρογχοκήλης με οπισθοστερνική επέκταση)",
        'q2880_giant_toxic_goiter_preop_airway.png': "PubMed Central · PMC10374955 (Προεγχειρητική και διεγχειρητική εικόνα γιγαντιαίας βρογχοκήλης με εξασφάλιση αεραγωγού)",
        'q2881_toxic_adenoma_us_doppler_99mtc_scan.png': "PubMed Central · PMC9021971 (Υπερηχογράφημα, Color Doppler και σπινθηρογράφημα 99mTc αυτόνομου τοξικού αδενώματος)",
        'q2881_toxic_adenoma_spect_ct_contralateral_suppression.png': "PubMed Central · PMC9939564 (Υπερηχογράφημα, σπινθηρογράφημα 99mTc και SPECT/CT αυτόνομου θυρεοειδικού όζου)",
        'q2881_toxic_adenoma_hypervascular_doppler_us.png': "PubMed Central · PMC3654942 (Color Doppler υπερηχογράφημα υπεραγγειούμενου τοξικού θυρεοειδικού αδενώματος)",
        'q2881_toxic_adenoma_99mtc_hot_nodule_scan.png': "PubMed Central · PMC7911775 (Σπινθηρογράφημα 99mTc-pertechnetate μονήρους θερμού τοξικού αδενώματος θυρεοειδούς)",
        'q2882_nontoxic_mng_cxr_mri_ct_substernal.png': "PubMed Central · PMC4114373 (Ακτινογραφία θώρακος, MRI και CT καταδυόμενης μη τοξικής βρογχοκήλης)",
        'q2882_nontoxic_mng_cxr_tracheal_deviation.png': "PubMed Central · PMC9046876 (Ακτινογραφία θώρακος με διεύρυνση μεσοθωρακίου και παρέκκλιση τραχείας από ευμεγέθη βρογχοκήλη)",
        'q2882_nontoxic_mng_coronal_ct_trachea.png': "PubMed Central · PMC5915827 (Στεφανιαία CT τραχήλου–θώρακος με συμπίεση και παρεκτόπιση τραχείας από πολυοζώδη βρογχοκήλη)",
        'q2882_nontoxic_mng_sternotomy_specimen.png': "PubMed Central · PMC4147647 (Διεγχειρητική εικόνα στερνοτομής και αμφοτερόπλευρο παρασκεύασμα καταδυόμενης βρογχοκήλης)",
        'q2883_adrenal_cortex_21ohd_hyperplasia_ct.png': "PubMed Central · PMC5340771 (CT επινεφριδίων σε ανεπάρκεια 21-υδροξυλάσης (υπερπλασία φλοιού προ/μετά γλυκοκορτικοειδή))",
        'q2883_zona_glomerulosa_68ga_pentixafor_pet_ct.png': "PubMed Central · PMC13087077 (68Ga-Pentixafor PET/CT αδενώματος σπειροειδούς ζώνης (παραγωγή αλδοστερόνης))",
        'q2883_right_adrenal_4d_ct_vascular_anatomy.png': "PubMed Central · PMC12355501 (4D-CT αγγειογραφία δεξιού επινεφριδίου (αρτηριακή/φλεβική ανατομία))",
        'q2883_bilateral_adrenal_masses_retroperitoneal_ct.png': "PubMed Central · PMC11009887 (Εγκάρσια και στεφανιαία CT αμφοτερόπλευρων επινεφριδιακών μαζών (οπισθοπεριτοναϊκές σχέσεις))",
            'q2884_nelson_invasive_pituitary_mri.png': "PubMed Central · PMC3830274 (Στεφανιαία και οβελιαία MRI διηθητικού μακροαδενώματος υπόφυσης σε σύνδρομο Nelson)",
            'q2884_nelson_macroadenoma_chiasm_mri.png': "PubMed Central · PMC10840192 (Οβελιαία και στεφανιαία MRI μακροαδενώματος υπόφυσης με συμπίεση οπτικού χιάσματος (σύνδρομο Nelson))",
            'q2884_nelson_pituitary_bilateral_adrenalectomy_ct.png': "PubMed Central · PMC8053620 (Στεφανιαία MRI υπόφυσης και CT κοιλίας μετά αμφοτερόπλευρη επινεφριδεκτομή για νόσο Cushing)",
            'q2884_nelson_mri_hyperpigmentation.png': "PubMed Central · PMC10784895 (Στεφανιαία MRI υπόφυσης (προ/μετεγχειρητικά) και διάχυτη υπερμελάγχρωση από υπερέκκριση ACTH/MSH)",
            'q2885_multiple_myeloma_punched_out_skull_xray.png': "PubMed Central · PMC5822537 (Ακτινογραφίες κρανίου και πανοραμική με οστεολυτικές αλλοιώσεις τύπου «σταγόνων βροχής» σε πολλαπλό μυέλωμα)",
            'q2885_osteolytic_lesions_fdg_pet_ct.png': "PubMed Central · PMC7393436 (Αξονική τομογραφία και 18F-FDG PET/CT πολλαπλών υπερμεταβολικών οστεολυτικών εστιών)",
            'q2885_sarcoidosis_hilar_lymph_fdg_pet_ct.png': "PubMed Central · PMC3763119 (18F-FDG PET/CT σε σαρκοείδωση με υπερασβεστιαιμία: αμφοτερόπλευρη πυλαία/μεσοθωρακική λεμφαδενοπάθεια)",
            'q2885_vitd_nephrocalcinosis_renal_us.png': "PubMed Central · PMC8349280 (Υπερηχογράφημα νεφρού με υπερηχογενείς μυελικές πυραμίδες (νεφρασβέστωση) σε δηλητηρίαση από βιταμίνη D)",
            'q2886_pleomorphic_adenoma_parotid_us.png': "PubMed Central · PMC6444322 (Υπερηχογράφημα B-mode πολύμορφου αδενώματος παρωτίδας: σαφώς περιγεγραμμένη υποηχογενής μάζα)",
            'q2886_pleomorphic_adenoma_parotid_ct.png': "PubMed Central · PMC5556878 (Στεφανιαία αξονική τομογραφία πολύμορφου αδενώματος δεξιάς παρωτίδας)",
            'q2886_pleomorphic_adenoma_warthin_mri_comparison.png': "PubMed Central · PMC8631014 (Πολυπαραμετρική MRI (T1, T2, SPIR, T1+C) διαφοροδιάγνωσης πολύμορφου αδενώματος, όγκου Warthin και κακοήθειας)",
            'q2886_superficial_parotidectomy_facial_nerve.png': "PubMed Central · PMC6051677 (Διεγχειρητική άποψη επιπολής παρωτιδεκτομής με παρασκευή/διαφύλαξη προσωπικού νεύρου (FN))",
            'q2887_warthin_bilateral_parotid_us.png': "PubMed Central · PMC13386452 (Υπερηχογράφημα αμφοτερόπλευρων όγκων Warthin παρωτίδας (υποηχογενή οζίδια με κυστικά στοιχεία))",
            'q2887_warthin_left_parotid_ct.png': "PubMed Central · PMC4669604 (Εγκάρσια αξονική τομογραφία όγκου Warthin στην ουρά της αριστερής παρωτίδας)",
            'q2887_warthin_multifocal_parotid_ct.png': "PubMed Central · PMC13153998 (Στεφανιαία και εγκάρσια CT πολυεστιακού όγκου Warthin αριστερής παρωτίδας)",
            'q2887_warthin_bilateral_fdg_pet_ct.png': "PubMed Central · PMC13546884 (CT και 18F-FDG PET/CT αμφοτερόπλευρων όγκων Warthin παρωτίδας με έντονη υπερμεταβολική πρόσληψη)",
            'q2888_hypothyroidism_pericardial_effusion_cxr_echo.png': "PubMed Central · PMC7583196 (ΗΚΓ χαμηλού δυναμικού, ακτινογραφία θώρακος (καρδιομεγαλία) και ηχωκαρδιογράφημα σε υποθυρεοειδισμό)",
            'q2888_hypothyroidism_echocardiogram_effusion.png': "PubMed Central · PMC5750994 (Υπερηχοκαρδιογράφημα μεγάλου περικαρδιακού υγρού σε βαρύ υποθυρεοειδισμό)",
            'q2888_milk_alkali_nephrocalcinosis_axr.png': "PubMed Central · PMC8179970 (Απλή ακτινογραφία κοιλίας με αμφοτερόπλευρη μυελική νεφρασβέστωση σε σύνδρομο γάλακτος-αλκάλεως)",
            'q2888_bone_scintigraphy_metastasis_workup.png': "PubMed Central · PMC3680841 (Ολόσωμο σπινθηρογράφημα οστών 99mTc-MDP για έλεγχο οστικών μεταστάσεων)",
            'q2889_men2b_mucosal_neuromas_blubbery_lips.png': "PubMed Central · PMC11068242 (Παθογνωμονικός φαινότυπος MEN 2B: πεπαχυσμένα σαρκώδη χείλη (blubbery lips) και βλεννογονικά νευρινώματα γλώσσας/χειλέων)",
            'q2889_men2b_bilateral_scfe_pelvis_xray.png': "PubMed Central · PMC12088152 (Ακτινογραφίες λεκάνης-ισχίων σε MEN 2B με μαρφανοειδή διάπλαση και αμφοτερόπλευρη επιφυσιολίσθηση μηριαίας κεφαλής (SCFE))",
            'q2889_men2b_hip_scfe_mri.png': "PubMed Central · PMC3513729 (Εγκάρσια T2 MRI ισχίων σε MEN 2B: οπίσθια παρεκτόπιση μηριαίας επίφυσης)",
            'q2889_men2b_pheochromocytoma_adrenal_ct.png': "PubMed Central · PMC3895851 (Αξονική τομογραφία επινεφριδίου (φαιοχρωμοκύττωμα, μαύρο βέλος) σε πλαίσιο συνδρόμου MEN 2)",
            'q2890_renal_artery_stenosis_doppler_tardus.png': "PubMed Central · PMC2718096 (Φασματικό Doppler ενδονεφρικών αρτηριών: φυσιολογική κυματομορφή έναντι tardus-parvus σε στένωση νεφρικής αρτηρίας)",
            'q2890_renal_artery_stenosis_ceus_dsa.png': "PubMed Central · PMC8942781 (Σύγκριση CEUS και ψηφιακής αγγειογραφίας DSA σε αθηροσκληρωτική στένωση, αρτηρίτιδα και ινομυϊκή δυσπλασία)",
            'q2890_renal_artery_stenosis_cta_mra.png': "PubMed Central · PMC4601150 (Τρισδιάστατη ανάλυση αυλού αριστερής νεφρικής αρτηρίας σε CTA (a) και MRA (b) σε νεφραγγειακή υπέρταση)",
            'q2890_renal_artery_stenosis_3d_cta.png': "PubMed Central · PMC13544808 (3D ανασύνθεση CTA νεφρικών αρτηριών με εστιακή στένωση (κόκκινο βέλος) προκαλούσα νεφραγγειακή υπέρταση)",
            'q2891_parathyroid_adenoma_99mtc_mibi_scan.png': "PubMed Central · PMC5985886 (Σπινθηρογράφημα 99mTc-MIBI διπλής φάσης (10 min / 2 h): εστιακή καθήλωση μονήρους αδενώματος παραθυρεοειδούς)",
            'q2891_parathyroid_hyperplasia_us_ct_spect.png': "PubMed Central · PMC10045656 (Υπερηχογράφημα (A–C), CT (D, E) και 99mTc-MIBI SPECT/CT (F) σε υπερπλασία παραθυρεοειδών)",
            'q2891_phpt_hand_subperiosteal_resorption_xray.png': "PubMed Central · PMC11412027 (Ακτινογραφία άκρων χειρών σε υπερπαραθυρεοειδισμό: υποπεριοστική οστική απορρόφηση φαλάγγων και φαιός όγκος)",
            'q2891_phpt_femur_brown_tumor_fracture_xray.png': "PubMed Central · PMC4479919 (Ακτινογραφία ισχίων-μηριαίων με φαιό όγκο (βέλος) και παθολογικό κάταγμα σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
            'q2892_adrenal_cushing_adenoma_coronal_ct.png': "PubMed Central · PMC6088412 (Στεφανιαία αξονική τομογραφία αδενώματος αριστερού επινεφριδίου (βέλος) σε σύνδρομο Cushing)",
            'q2892_adrenal_cushing_right_adenoma_ct.png': "PubMed Central · PMC10366464 (Εγκάρσια αξονική τομογραφία κοιλίας: περιγεγραμμένο αδένωμα δεξιού επινεφριδίου (βέλος))",
            'q2892_adrenal_cushing_large_mass_ct.png': "PubMed Central · PMC9701913 (Αξονική τομογραφία κοιλίας: ευμεγέθης αριστερή επινεφριδιακή μάζα προκαλούσα επινεφριδιακό Cushing)",
            'q2892_adrenal_cushing_right_mass_mri.png': "PubMed Central · PMC13635828 (Εγκάρσια MRI κοιλίας δεξιού επινεφριδιακού όγκου (κόκκινο βέλος) σε υπερκορτιζολαιμία)",
            'q2893_graves_thyroid_inferno_doppler_us.png': "PubMed Central · PMC7449083 (Υπερηχογράφημα θυρεοειδούς και έγχρωμο Power Doppler με διάχυτη υπεραγγείωση «thyroid inferno» σε νόσο Graves)",
            'q2893_graves_ita_spectral_doppler_us.png': "PubMed Central · PMC9470082 (Έγχρωμο και φασματικό Doppler κάτω θυρεοειδικής αρτηρίας (PSV 89,2 cm/s) σε ενεργό νόσο Graves)",
            'q2893_graves_orbitopathy_rectus_mri.png': "PubMed Central · PMC6499925 (Στεφανιαία (A) και εγκάρσια (B) MRI οφθαλμικών κόγχων: αμφοτερόπλευρη πάχυνση κάτω ορθών μυών σε οφθαλμοπάθεια Graves)",
            'q2893_graves_orbitopathy_spect_ct.png': "PubMed Central · PMC6339418 (99mTc-DTPA SPECT/CT οφθαλμικών κόγχων: φλεγμονώδης διήθηση και υπερτροφία εξοφθάλμιων μυών σε νόσο Graves)",
            'q2894_ptc_thyroid_microcalcifications_us.png': "PubMed Central · PMC8844236 (Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς: υποηχογενής όζος με μικροαποτιτανώσεις (a, b))",
            'q2894_ptc_multifocal_central_ln_us.png': "PubMed Central · PMC9423095 (Πολυεστιακό θηλώδες καρκίνωμα θυρεοειδούς και μεταστάσεις κεντρικού διαμερίσματος σε US/Doppler (A–H))",
            'q2894_ptc_cervical_ln_doppler_ceus.png': "PubMed Central · PMC6899314 (Έγχρωμο Doppler (a) και CEUS (b–d) τραχηλικού λεμφαδένα με μετάσταση από θηλώδες καρκίνωμα θυρεοειδούς)",
            'q2894_ptc_radioiodine_wbs_mri_ln.png': "PubMed Central · PMC13337475 (Ολόσωμο σπινθηρογράφημα 131I (A1, A2) και MRI τραχήλου (B1, B2) ιωδιο-προσλαμβάνουσας λεμφαδενικής μετάστασης PTC)",
            'q2895_solitary_thyroid_nodule_us.png': "PubMed Central · PMC6676711 (Υπερηχογράφημα μονήρους υποηχογενούς όζου θυρεοειδούς με μικροαποτιτανώσεις (παρακολουθεί την κατάποση))",
            'q2895_branchial_cleft_cyst_neck_ct.png': "PubMed Central · PMC5380399 (Εγκάρσια, στεφανιαία και οβελιαία CT τραχήλου βραγχιακής κύστης 2ης σχισμής εν τω βάθει του ΣΚΜ (βέλη))",
            'q2895_zenker_diverticulum_barium_swallow.png': "PubMed Central · PMC9522389 (Βαριούχο οισοφαγογράφημα (AP και πλάγια λήψη): ευμέγεθες εκκόλπωμα Zenker οπισθοφαρυγγικά (βέλη))",
            'q2895_cervical_lymph_node_us.png': "PubMed Central · PMC5392555 (Υπερηχογράφημα τραχηλικού λεμφαδένα (εγκάρσια και επιμήκης τομή) παραπλεύρως της σφαγίτιδας/καρωτίδας)",
            'q2896_graves_99mtc_thyroid_uptake_scan.png': "PubMed Central · PMC6994778 (Σπινθηρογράφημα θυρεοειδούς 99mTc-υπερτεχνητικού: έντονη διάχυτη πρόσληψη σε νόσο Graves (a) vs μειωμένη (b))",
            'q2896_hyperthyroidism_diffuse_goiter_doppler_us.png': "PubMed Central · PMC10063727 (Υπερηχογράφημα B-mode (a, c) και Power/Color Doppler (b, d) διάχυτης τοξικής βρογχοκήλης)",
            'q2896_hyperthyroidism_nodular_goiter_us.png': "PubMed Central · PMC11680752 (Υπερηχογράφημα και Doppler αμφοτερόπλευρης οζώδους διόγκωσης θυρεοειδούς (τοξική πολυοζώδης βρογχοκήλη))",
            'q2896_hyperthyroidism_sinus_tachycardia_ecg.png': "PubMed Central · PMC12928174 (Ηλεκτροκαρδιογράφημα φλεβοκομβικής ταχυκαρδίας σε υπεραδρενεργική διέγερση (προκάρδιοι παλμοί))",
            'q2897_toxic_adenoma_hot_nodule_99mtc_scan.png': "PubMed Central · PMC4826690 (Σπινθηρογράφημα 99mTc-υπερτεχνητικού τοξικού αδενώματος (θερμός όζος στον άνω πόλο αριστερού λοβού))",
            'q2897_toxic_mng_substernal_i131_spect_ct.png': "PubMed Central · PMC4815244 (Ολόσωμο σπινθηρογράφημα I-131 και SPECT/CT καταδυόμενης τοξικής πολυοζώδους βρογχοκήλης)",
            'q2897_toxic_mng_us_ct_specimen.png': "PubMed Central · PMC9152857 (Υπερηχογράφημα (a, b), αξονική τομογραφία τραχήλου (c) και χειρουργικό παρασκεύασμα (d) τοξικής βρογχοκήλης)",
            'q2897_toxic_mng_hypervascular_doppler_us.png': "PubMed Central · PMC12596497 (Προεγχειρητικό έγχρωμο Doppler υπερηχογράφημα υπεραγγειωμένων αυτόνομων θυρεοειδικών όζων)",
            'q2898_hashimoto_giraffe_micronodular_us.png': "PubMed Central · PMC10292943 (Υπερηχογράφημα θυρεοειδίτιδας Hashimoto: διάχυτο μικροοζώδες πρότυπο «καμηλοπάρδαλης» και ψευδοόζοι (a–d))",
            'q2898_hashimoto_superior_thyroid_doppler_us.png': "PubMed Central · PMC8203158 (Έγχρωμο και φασματικό Doppler άνω θυρεοειδικής αρτηρίας: φυσιολογικός θυρεοειδής (A) έναντι θυρεοειδίτιδας Hashimoto (B))",
            'q2898_hashimoto_focal_nodule_doppler_us.png': "PubMed Central · PMC10924984 (Υπερηχογράφημα B-mode και Power Doppler εστιακού όζου επί εδάφους χρόνιας αυτοάνοσης θυρεοειδίτιδας Hashimoto)",
            'q2898_hashimoto_compressive_goiter_ct.png': "PubMed Central · PMC8271253 (Αξονική τομογραφία τραχήλου/μεσοθωρακίου: ετερογενής συμπιεστική βρογχοκήλη Hashimoto)",
            'q2899_mtc_solid_ovoid_thyroid_us.png': "PubMed Central · PMC7011316 (Υπερηχογράφημα μυελοειδούς καρκινώματος θυρεοειδούς (MTC από C-κύτταρα): συμπαγής υποηχογενής όζος (βέλη))",
            'q2899_mtc_primary_lymph_node_us.png': "PubMed Central · PMC7517989 (Υπερηχογράφημα πρωτοπαθούς MTC (A, B) και μεταστατικών τραχηλικών λεμφαδένων (C, D))",
            'q2899_mtc_cervical_hepatic_fdg_pet_ct.png': "PubMed Central · PMC12313161 (Αξονική CT (A, C, E) και 18F-FDG PET/CT (B, D) μεταστατικού MTC τραχήλου, ήπατος και πνευμόνων)",
            'q2899_mtc_dotatate_fdopa_pet_ct.png': "PubMed Central · PMC9950688 (68Ga-DOTATATE (A, C, D) και 18F-FDOPA (B, E, F) PET/CT σε μυελοειδές καρκίνωμα θυρεοειδούς (C-κύτταρα))",
            'q2900_sporadic_mtc_right_lobe_us.png': "PubMed Central · PMC13579286 (Υπερηχογράφημα σποραδικού μυελοειδούς καρκινώματος στον άνω πόλο δεξιού λοβού θυρεοειδούς)",
            'q2900_mtc_mediastinal_bone_pet_ct.png': "PubMed Central · PMC11754387 (PET, CT και συντηγμένη PET/CT (18F-SiTATE) μεσοθωρακικών, πνευμονικών και οστικών μεταστάσεων MTC (μπλε βέλη))",
            'q2900_mtc_fdg_octreotide_spect_ct.png': "PubMed Central · PMC7877272 (18F-FDG PET/CT και σπινθηρογράφημα υποδοχέων σωματοστατίνης σε μεταστατικό MTC με αυξημένη καλσιτονίνη)",
            'q2900_mtc_bone_scan_pet_ct_ret.png': "PubMed Central · PMC11036102 (Ολόσωμο σπινθηρογράφημα οστών και 18F-FDG PET/CT (A) σε μεταστατικό σποραδικό MTC με σωματικές μεταλλάξεις)",
            'q2901_ptc_diffuse_sclerosing_snowstorm_us.png': "PubMed Central · PMC10967076 (Υπερηχογράφημα θηλώδους καρκινώματος με διάχυτες μικροαποτιτανώσεις «χιονοθύελλας» (A, B) και σωμάτια ψαμμώματος (C, D))",
            'q2901_ptc_hypoechoic_doppler_us.png': "PubMed Central · PMC12840393 (Υπερηχογράφημα B-mode (a) και έγχρωμο Doppler (b) θηλώδους καρκινώματος θυρεοειδούς)",
            'q2901_ptc_microcalcifications_clnm_us.png': "PubMed Central · PMC11513150 (Υπερηχογραφικές μορφές θηλώδους καρκινώματος θυρεοειδούς με μικροαποτιτανώσεις (βέλη) και τραχηλικές μεταστάσεις)",
            'q2901_ptc_lateral_neck_spect_i131_us.png': "PubMed Central · PMC13381642 (Χαρτογράφηση (A), SPECT/CT (B), 131I WBS (C) και υπερηχογράφημα (D–I) πλαγίων τραχηλικών λεμφαδένων σε PTC)",
            'q2902_ptc_extrathyroidal_extension_us_mri.png': "PubMed Central · PMC8976480 (Υπερηχογράφημα (A, B), MRI τραχήλου (C–E) και ιστολογία (F) θηλώδους καρκινώματος με ελάχιστη εξωθυρεοειδική επέκταση (ETE))",
            'q2902_ftc_pulmonary_metastases_ct_i131.png': "PubMed Central · PMC9797771 (Αξονική θώρακος (A, B) και σπινθηρογράφημα 131I SPECT/CT (C, D) πνευμονικών μεταστάσεων θυλακιώδους καρκινώματος (στάδιο M1))",
            'q2902_ftc_vertebral_bone_metastasis_mri.png': "PubMed Central · PMC5723273 (Οβελιαία MRI θωρακικής μοίρας σπονδυλικής στήλης: σπονδυλική οστική μετάσταση θυλακιώδους καρκινώματος (κόκκινο βέλος))",
            'q2902_dtc_pelvic_bone_metastases_i131_spect_ct.png': "PubMed Central · PMC3987268 (131I σπινθηρογράφημα, CT και συντηγμένη SPECT/CT οστικών μεταστάσεων πυέλου από διαφοροποιημένο καρκίνωμα θυρεοειδούς)",
            'q2903_phpt_parathyroid_adenoma_spect_ct.png': "PubMed Central · PMC13605373 (99mTc-MIBI SPECT και συντηγμένη SPECT/CT μονήρους αδενώματος αριστερού παραθυρεοειδούς (κόκκινο βέλος))",
            'q2903_phpt_parathyroid_lesion_us.png': "PubMed Central · PMC13097266 (Εγκάρσια (A) και επιμήκης (B) υπερηχογραφική τομή παραθυρεοειδικού όγκου οπίσθια του θυρεοειδικού λοβού (αιχμή))",
            'q2903_phpt_multigland_hyperplasia_spect_ct.png': "PubMed Central · PMC6933043 (Επιπεδικό σπινθηρογράφημα (a, d), SPECT (b, c) και PET/SPECT-CT (e, f) πολυαδενικής υπερπλασίας παραθυρεοειδών (βέλη))",
            'q2903_parathyroid_carcinoma_us_doppler_4dct.png': "PubMed Central · PMC10863576 (Υπερηχογράφημα B-mode (a), Color Doppler (b) και πολυφασική 4D-CT (c–e) καρκινώματος δεξιού παραθυρεοειδούς)",
            'q2904_phpt_bilateral_nephrolithiasis_ct.png': "PubMed Central · PMC8893220 (Αξονική τομογραφία κοιλίας χωρίς σκιαγραφικό (A–C): αμφοτερόπλευρη νεφρολιθίαση (κίτρινα βέλη) σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
            'q2904_phpt_distal_radius_dxa_osteopenia.png': "PubMed Central · PMC10945724 (Ακτινογραφία και οστική πυκνομετρία DXA άπω κερκίδας (33% radius): κλασική εντόπιση φλοιώδους οστεοπενίας στον ΠΥΠ)",
            'q2904_phpt_brown_tumors_maxilla_spine_ct.png': "PubMed Central · PMC7656022 (Αξονική τομογραφία άνω γνάθου (a) και θωρακικής σπονδυλικής στήλης (b): φαιοί όγκοι (brown tumors) σε πρωτοπαθή υπερπαραθυρεοειδισμό)",
            'q2904_phpt_inferior_parathyroid_mibi_scan.png': "PubMed Central · PMC12419371 (Σπινθηρογράφημα 99mTc-MIBI (A) και SPECT (B): υπερλειτουργούν αδένωμα κάτω παραθυρεοειδούς προκαλούν ΠΥΠ)",
            'q2905_shpt_ckd_echogenic_kidney_us.png': "PubMed Central · PMC9913982 (Υπερηχογράφημα νεφρών: φυσιολογικός νεφρός (A) έναντι συρρικνωμένου υπερηχογενούς νεφρού χρόνιας νεφρικής νόσου (B–D))",
            'q2905_shpt_rugger_jersey_spine_bone_scan.png': "PubMed Central · PMC12712615 (Ακτινογραφίες κρανίου/δακτύλων/σπονδυλικής στήλης («rugger-jersey spine», A–E) και ολόσωμο σπινθηρογράφημα «superscan» (F) σε ΧΝΝ/ΔΥΠ)",
            'q2905_shpt_ectopic_parathyroid_spect_ct.png': "PubMed Central · PMC5368852 (99mTc-MIBI SPECT/CT καταδυόμενων υπερπλαστικών παραθυρεοειδών σε δευτεροπαθή υπερπαραθυρεοειδισμό (ΧΝΝ))",
            'q2905_shpt_brown_tumors_fdg_pet_ct.png': "PubMed Central · PMC13438483 (18F-FDG PET/CT και CT πολλαπλών φαιών όγκων (πλευρές, μηριαία, λεκάνη) σε δευτεροπαθή υπερπαραθυρεοειδισμό νεφροπάθειας)",
            'q2906_shpt_parathyroid_hyperplasia_swe_us.png': "PubMed Central · PMC9678631 (Υπερηχογράφημα και ελαστογραφία SWE υπερπλαστικών παραθυρεοειδών σε δευτεροπαθή υπερπαραθυρεοειδισμό (ΧΝΝ))",
            'q2906_shpt_calciphylaxis_vascular_calcification_xray.png': "PubMed Central · PMC4654591 (Κλινική εικόνα ασβεστιοφυλαξίας (1A, 1B) και ακτινογραφίες κνημών με εκτεταμένες αγγειακές αποτιτανώσεις (1C, 1D) σε ΔΥΠ)",
            'q2906_shpt_soft_tissue_vascular_calcification_xray.png': "PubMed Central · PMC4897018 (Ακτινογραφία κνήμης-περόνης με υποδόριες και αγγειακές αποτιτανώσεις λόγω αυξημένου γινομένου Ca×PO4 σε ΔΥΠ)",
            'q2906_shpt_calciphylaxis_bone_scan.png': "PubMed Central · PMC4891618 (Ολόσωμο σπινθηρογράφημα οστών 99mTc-MDP: αυξημένη εξωσκελετική πρόσληψη μαλακών μορίων σε ασβεστιοφυλαξία ΔΥΠ)",
            'q2907_thyroid_nodule_us_guided_fnab_needle.png': "PubMed Central · PMC8297479 (Παρακέντηση όζου θυρεοειδούς δια λεπτής βελόνης υπό υπερηχογραφική καθοδήγηση (US-guided FNAB): βελόνη εντός του όζου)",
            'q2907_thyroid_microcarcinoma_fnab_needle_us.png': "PubMed Central · PMC2731860 (US-guided FNAB θηλώδους μικροκαρκινώματος 3,0 mm: όζος (A) και άκρο βελόνης εντός της βλάβης (B))",
            'q2907_thyroid_nodule_bmode_doppler_swe_us.png': "PubMed Central · PMC5847162 (Υπερηχογράφημα B-mode (a), Color Doppler (b) και ελαστογραφία SWE (c) θυρεοειδικού όζου πριν τη FNAB)",
            'q2907_thyroid_mass_eus_fnab_needle.png': "PubMed Central · PMC5672604 (Υπερηχογραφική απεικόνιση (a) και στοχευμένη παρακέντηση δια λεπτής βελόνης FNAB (b) καταδυόμενης θυρεοειδικής μάζας)",
            'q2908_acute_suppurative_thyroiditis_abscess_us.png': "PubMed Central · PMC12370483 (Υπερηχογράφημα οξείας πυογόνου θυρεοειδίτιδας: ετερογενής αποστηματική συλλογή αριστερού λοβού (βέλη))",
            'q2908_acute_thyroiditis_pyriform_sinus_mri.png': "PubMed Central · PMC13621656 (Κλινική εικόνα (a), υπερηχογράφημα (b), ενδοσκόπηση συριγγίου απιοειδούς βόθρου (c) και οβελιαία MRI αποστήματος (d) σε οξεία θυρεοειδίτιδα)",
            'q2908_subacute_thyroiditis_99mtc_absent_uptake.png': "PubMed Central · PMC10965450 (Σπινθηρογράφημα θυρεοειδούς 99mTc σε υποξεία θυρεοειδίτιδα De Quervain: απουσία πρόσληψης (παροδική θυρεοτοξίκωση καταστροφής))",
            'q2908_subacute_thyroiditis_fdg_pet_ct.png': "PubMed Central · PMC9409747 (18F-FDG PET/CT (a, b) σε υποξεία θυρεοειδίτιδα: έντονη διάχυτη φλεγμονώδης μεταβολική δραστηριότητα θυρεοειδούς)",
            'q2909_phpt_parathyroid_adenoma_mibi_spect_ct.png': "PubMed Central · PMC11638531 (Σπινθηρογράφημα 99mTc-MIBI (15 & 240 min, A, B) και SPECT/CT (C–E) παραθυρεοειδικού αδενώματος σε ΠΥΠ)",
            'q2909_phpt_ectopic_sestamibi_spect_ct.png': "PubMed Central · PMC10565088 (Συντηγμένη 99mTc-MIBI SPECT/CT εντοπισμού παραθυρεοειδικού αδενώματος (κίτρινο βέλος) σε ΠΥΠ)",
            'q2909_phpt_nephrocalcinosis_axr_ct.png': "PubMed Central · PMC4217101 (Ακτινογραφία κοιλίας (A) και εγκάρσια/στεφανιαία CT (B, C): αμφοτερόπλευρη νεφρασβέστωση από υπερασβεστιουρία σε ΠΥΠ)",
            'q2909_phpt_lumbar_spine_dxa_bmd.png': "PubMed Central · PMC11732917 (Οστική πυκνομετρία DXA οσφυϊκής μοίρας (L1–L4) για ποσοτική εκτίμηση οστικής πυκνότητας (T-score) σε ΠΥΠ)",
            'q2910_pheochromocytoma_adrenal_ct.png': "PubMed Central · PMC11969262 (Αξονική τομογραφία κοιλίας: ενισχυόμενη μάζα δεξιού επινεφριδίου (φαιοχρωμοκύττωμα, λευκό βέλος))",
            'q2910_pheochromocytoma_mri_mibg_spect.png': "PubMed Central · PMC8127780 (T2 MRI («light-bulb sign», a, b), σπινθηρογράφημα 123I-MIBG (c) και SPECT/CT (d) φαιοχρωμοκυττώματος δεξιού επινεφριδίου)",
            'q2910_pheochromocytoma_123i_mibg_spect_ct.png': "PubMed Central · PMC4396541 (Ολόσωμο σπινθηρογράφημα 123I-MIBG (a, b) και συντηγμένη SPECT/CT (c) επινεφριδιακού φαιοχρωμοκυττώματος)",
            'q2910_pheo_pgl_dotatate_fdg_pet_ct.png': "PubMed Central · PMC11805481 (68Ga-DOTATATE, 123I-MIBG και 18F-FDG PET/CT (A–O) σε χρωμαφινικό όγκο (φαιοχρωμοκύττωμα/παραγαγγλίωμα))",
            'q2911_phpt_parathyroid_adenoma_polar_vessel_us.png': "PubMed Central · PMC10080580 (Υπερηχογράφημα B-mode (A) και έγχρωμο Doppler (B) αδενώματος κάτω αριστερού παραθυρεοειδούς με τροφοφόρο αγγείο (βέλος))",
            'q2911_phpt_parathyroid_adenoma_mibi_spect_ct.png': "PubMed Central · PMC12630085 (Επιπεδικό σπινθηρογράφημα 99mTc-MIBI (A) και SPECT/CT (B, C) μονήρους παραθυρεοειδικού αδενώματος σε ΠΥΠ)",
            'q2911_phpt_cystic_parathyroid_adenoma_us_ct_mibi.png': "PubMed Central · PMC9237924 (Υπερηχογράφημα (a), αξονική τομογραφία (b), σπινθηρογράφημα 99mTc-MIBI (c) και ιστολογία (d) κυστικού αδενώματος παραθυρεοειδούς)",
            'q2911_phpt_brown_tumor_hand_osteopenia_xray.png': "PubMed Central · PMC3665136 (Ακτινογραφία άκρας χειρός (b) σε ΠΥΠ: οστεοπενία, υποπεριοστική απορρόφηση φαλάγγων (αιχμές) και λυτικός φαιός όγκος (βέλος))",
            'q2912_solitary_parathyroid_adenoma_mibi_fch_pet.png': "PubMed Central · PMC6097754 (99mTc-MIBI επιπεδικό (a), SPECT/CT (b) και 18F-Fluorocholine PET/CT (c–e) μονήρους καλοήθους παραθυρεοειδικού αδενώματος)",
            'q2912_solitary_parathyroid_adenoma_us_mibi.png': "PubMed Central · PMC10997805 (Υπερηχογράφημα (A), Doppler (B) και σπινθηρογράφημα 99mTc (C) μονήρους καλοήθους αδενώματος παραθυρεοειδούς)",
            'q2912_solitary_parathyroid_adenoma_doppler_us.png': "PubMed Central · PMC11989316 (Υπερηχογράφημα B-mode (κίτρινα βέλη) και έγχρωμο Doppler μονήρους παραθυρεοειδικού αδενώματος)",
            'q2912_solitary_parathyroid_adenoma_sestamibi_excision.png': "PubMed Central · PMC9097935 (Σπινθηρογράφημα 99mTc-sestamibi (A) και ελάχιστα επεμβατική αφαίρεση μονήρους καλοήθους αδενώματος (B–D))",
            'q2913_hypoparathyroidism_basal_ganglia_ct.png': "PubMed Central · PMC13381713 (CT εγκεφάλου σε υποπαραθυρεοειδισμό (υπασβεστιαιμία / σημείο Trousseau): αμφοτερόπλευρες αποτιτανώσεις βασικών γαγγλίων (βέλη))",
            'q2913_hypoparathyroidism_fahr_brain_ct.png': "PubMed Central · PMC10240851 (CT εγκεφάλου σε χρόνιο υποπαραθυρεοειδισμό (σύνδρομο Fahr): διάχυτες αποτιτανώσεις βασικών γαγγλίων και θαλάμων)",
            'q2913_hypoparathyroidism_pelvis_osteosclerosis_xray.png': "PubMed Central · PMC4755389 (Ακτινογραφία λεκάνης σε ιδιοπαθή υποπαραθυρεοειδισμό: οστεοσκλήρυνση (αντίθετη της οστικής αραίωσης του ΠΥΠ))",
            'q2913_phpt_salt_pepper_skull_xray.png': "PubMed Central · PMC13175074 (Ακτινογραφίες κρανίου («αλατοπίπερο», a), θώρακος (b) και σπονδυλικής στήλης (c): οστική αραίωση σε υπερπαραθυρεοειδισμό)",
            'q2914_thyroidectomy_icg_parathyroid_preservation.png': "PubMed Central · PMC12452125 (Διεγχειρητική αγγειογραφία ICG φθορισμού παραθυρεοειδών αδένων μετά ολική θυρεοειδεκτομή (πρόληψη τετανίας))",
            'q2914_thyroidectomy_icg_parathyroid_angiography.png': "PubMed Central · PMC12109472 (Τεχνική φθορισμού ICG (A–D) για έλεγχο αιμάτωσης κάτω παραθυρεοειδούς αδένα κατά τη θυρεοειδεκτομή)",
            'q2914_thyroidectomy_rln_vocal_fold_palsy_us.png': "PubMed Central · PMC9221659 (Διαδερμικό υπερηχογράφημα λάρυγγα: ασυμμετρία γλωττίδας και πάρεση αριστερής φωνητικής χορδής (*) από κάκωση ΠΛΝ)",
            'q2914_thyroidectomy_tracheal_hemorrhage_bronchoscopy.png': "PubMed Central · PMC10998211 (Ενδοσκοπική άποψη αεραγωγού σε μετεγχειρητική αιμορραγία/τραχηλικό αιμάτωμα μετά από θυρεοειδεκτομή)",
            'q2915_hashimoto_diffuse_goiter_us.png': "PubMed Central · PMC13423775 (Υπερηχογράφημα θυρεοειδίτιδας Hashimoto (A, B): διάχυτη βρογχοκήλη με ελαττωμένη, ετερογενή ηχογένεια)",
            'q2915_hashimoto_nodular_goiter_us_specimen.png': "PubMed Central · PMC8392436 (Υπερηχογράφημα (A) και χειρουργικό παρασκεύασμα (B) οζώδους μορφής θυρεοειδίτιδας Hashimoto)",
            'q2915_hashimoto_nodular_goiter_neck_ct.png': "PubMed Central · PMC3871033 (Εγκάρσια (A) και στεφανιαία (B) CT τραχήλου σε θυρεοειδίτιδα Hashimoto με διόγκωση, οζώδεις αλλοιώσεις και πίεση τραχείας)",
            'q2915_hashimoto_fdg_pet_ct.png': "PubMed Central · PMC12796697 (18F-FDG PET/CT θυρεοειδίτιδας Hashimoto: διάχυτη φλεγμονώδης πρόσληψη FDG σε έδαφος αυτοάνοσης βρογχοκήλης)",
            'q2916_advanced_thyroid_cancer_carotid_cta_dsa.png': "PubMed Central · PMC13747502 (Αξονική τομογραφία/CTA (A) και ψηφιακή αγγειογραφία (B) τοπικά προχωρημένου διηθητικού καρκίνου θυρεοειδούς (σύνδρομο Horner))",
            'q2916_thyroid_cancer_invasion_pet_ct_mri.png': "PubMed Central · PMC10784962 (PET-CT και στεφανιαία MRI τραχήλου διηθητικού καρκινώματος θυρεοειδούς με εξωθυρεοειδική επέκταση)",
            'q2916_thyroid_cancer_liver_metastases_ct.png': "PubMed Central · PMC10704102 (Αξονική τομογραφία κοιλίας πολλαπλών ηπατικών μεταστάσεων από επιθετικό καρκίνο θυρεοειδούς)",
            'q2916_benign_cystic_colloid_nodule_ct_us.png': "PubMed Central · PMC4956631 (CT (a) και υπερηχογράφημα (b) καλοήθους κυστικού/σπογγοειδούς κολλοειδούς όζου θυρεοειδούς (<1% κίνδυνος κακοήθειας))",
            'q2917_phpt_parathyroid_adenoma_doppler_us.png': "PubMed Central · PMC12578562 (Υπερηχογράφημα B-mode (a) και Color Doppler (b) αδενώματος παραθυρεοειδούς προκαλούντος υπερέκκριση PTH)",
            'q2917_phpt_ectopic_mediastinal_mibi_spect_ct.png': "PubMed Central · PMC12753321 (99mTc-MIBI SPECT/CT έκτοπου παραθυρεοειδικού αδενώματος (a) και πτώση Ca²⁺/iPTH μετά εκτομή VATS (b))",
            'q2917_phpt_4dct_hu_washout_parathyroid_adenoma.png': "PubMed Central · PMC12084399 (Πολυφασική 4D-CT αδενώματος παραθυρεοειδούς: 40 HU προ-σκιαγραφικού (A), 266 HU αρτηριακή φάση (B), ταχεία έκπλυση 93 HU (C, D))",
            'q2917_phpt_4dct_axial_sagittal_parathyroid_adenoma.png': "PubMed Central · PMC13310863 (Εγκάρσια και οβελιαία 4D-CT (a, b) εντοπισμού παραθυρεοειδικών αδενωμάτων οπίσθια του θυρεοειδούς)",
            'q2918_mibi_spect_ct_pinhole_parathyroid_adenoma.png': "PubMed Central · PMC5664318 (Συνδυασμένη 99mTc-MIBI SPECT/CT και επίπεδη/pinhole απεικόνιση έκπλυσης παραθυρεοειδικού αδενώματος)",
            'q2918_mibi_dual_phase_and_4dct_parathyroid.png': "PubMed Central · PMC12346896 (Διφασικό σπινθηρογράφημα 99mTc-sestamibi (A, B) και δυναμική 4D-CT (C–E) παραθυρεοειδικού αδενώματος)",
            'q2918_mibi_spect_ct_deep_ectopic_parathyroid.png': "PubMed Central · PMC12752095 (99mTc-MIBI SPECT/CT εντοπισμού εν τω βάθει οπισθοτραχειακού/παραοισοφαγικού παραθυρεοειδικού αδενώματος)",
            'q2918_18f_fluorocholine_pet_ct_mediastinal_parathyroid.png': "PubMed Central · PMC6085954 (18F-Fluorocholine PET/CT (a–c) εντοπισμού έκτοπου μεσοθωρακικού παραθυρεοειδικού αδενώματος σε ασαφές υπερηχογράφημα)",
            'q2919_cold_thyroid_nodule_99mtc_scintigraphy.png': "PubMed Central · PMC9016104 (Σπινθηρογράφημα θυρεοειδούς με 99mTc-υπερτεχνητικό: κλασικός «ψυχρός» υπολειτουργικός όζος αριστερού λοβού)",
            'q2919_hot_toxic_adenoma_99mtc_spect_ct.png': "PubMed Central · PMC8742854 (Θερμός αυτόνομος όζος / τοξικό αδένωμα δεξιού λοβού σε 99mTc σπινθηρογράφημα (A, B), CT (C, D) και SPECT/CT (E, F))",
            'q2919_thyroid_nodule_bmode_color_doppler_us.png': "PubMed Central · PMC5020791 (Υπερηχογράφημα B-mode και έγχρωμο Doppler ευμεγέθους συμπαγούς θυρεοειδικού όζου με περιφερική και ενδοοζιδιακή αγγείωση)",
            'q2919_cold_thyroid_mass_axial_t2_mri.png': "PubMed Central · PMC3806406 (Εγκάρσια T2-προσανατολισμένη MRI τραχήλου ευμεγέθους όζου/μάζας αριστερού λοβού θυρεοειδούς με παρεκτόπιση της τραχείας)",
            'q2920_hashimoto_transverse_us_nodular_lesion.png': "PubMed Central · PMC10376998 (Εγκάρσιο υπερηχογράφημα θυρεοειδούς με μέτρηση όγκου λοβών και εστιακής βλάβης/ψευδοόζου αριστερού λοβού)",
            'q2920_thyroid_carcinoma_spiculated_capsular_breach_us.png': "PubMed Central · PMC4376820 (Επιμήκης υπερηχογραφική λήψη υποηχογενούς καρκινώματος θυρεοειδούς με ακτινωτά όρια και πρόσθια καψική διήθηση)",
            'q2920_thyroid_nodule_color_doppler_carotid_us.png': "PubMed Central · PMC12908762 (Υπερηχογράφημα Color Doppler συμπαγούς υποηχογενούς όζου δεξιού λοβού θυρεοειδούς για διαφορική διάγνωση κακοήθειας)",
            'q2920_taller_than_wide_microcalcifications_ptc_us.png': "PubMed Central · PMC11856384 (Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς (a, b) με χαρακτηριστικό «ψηλότερο παρά πλατύτερο» σχήμα και μικροαποτιτανώσεις)",
            'q2921_benign_spongiform_goiter_nodule_tirads2_us.png': "PubMed Central · PMC8268099 (Υπερηχογράφημα καλοήθους μικτού/σπογγοειδούς όζου βρογχοκήλης 50 mm (TI-RADS 2) κατάλληλου για παρακολούθηση)",
            'q2921_benign_thyroid_nodule_surveillance_us.png': "PubMed Central · PMC12840398 (Εγκάρσια και επιμήκης υπερηχογραφική απεικόνιση (a, b) θυρεοειδικού όζου σε περιοδική παρακολούθηση TI-RADS)",
            'q2921_nodular_goiter_echogenicity_surveillance_us.png': "PubMed Central · PMC13130873 (Υπερηχογραφική σύγκριση ηχογένειας και κυστικών χώρων σε όζους οζώδους βρογχοκήλης)",
            'q2921_benign_vs_suspicious_nodule_radiomics_us.png': "PubMed Central · PMC8229428 (Υπερηχογραφική διαφοροποίηση καλοήθους περιγεγραμμένου όζου (A) από ύποπτο όζο με ασαφή όρια (B))",
            'q2922_hypercalcemia_malignancy_bone_scan_spect_ct.png': "PubMed Central · PMC9031598 (Ολόσωμο σπινθηρογράφημα οστών (A, B), SPECT/CT (C, D) και CT (E, F) σε κακοήθεια με υπερασβεστιαιμία)",
            'q2922_paget_disease_pelvis_xray_mri.png': "PubMed Central · PMC4909725 (Ακτινογραφία πυέλου και MRI στη νόσο Paget των οστών με πάχυνση φλοιού και σκληρυντικές αλλοιώσεις)",
            'q2922_hypervitaminosis_d_medullary_nephrocalcinosis_us.png': "PubMed Central · PMC12469753 (Υπερηχογράφημα δεξιού νεφρού με έντονη μυελική νεφρασβέστωση (κίτρινα βέλη) από υπερβιταμίνωση D)",
            'q2922_hypervitaminosis_d_metaphyseal_bands_xray.png': "PubMed Central · PMC10953066 (Ακτινογραφία μακρών οστών κάτω άκρων (A, B) με πυκνές εγκάρσιες μεταφυσιακές ταινίες σε τοξικότητα βιταμίνης D)",
            'q2923_mtc_calcified_us_doppler_neck_chest_ct.png': "PubMed Central · PMC12227394 (Υπερηχογράφημα B-mode/Doppler (A) και αξονική τομογραφία τραχήλου/θώρακος (B–D) μυελοειδούς καρκινώματος θυρεοειδούς)",
            'q2923_mtc_ret_carrier_multifocal_thyroid_us.png': "PubMed Central · PMC11831074 (Υπερηχογράφημα θυρεοειδούς σε φορέα μετάλλαξης RET (MEN2) με πολλαπλές εστίες μυελοειδούς καρκινώματος)",
            'q2923_mtc_18f_dopa_pet_ct_primary_lymph_nodes.png': "PubMed Central · PMC10563613 (18F-DOPA PET/CT ανάδειξης πρωτοπαθούς MTC δεξιού λοβού (μεγάλο βέλος) και επιχώριων λεμφαδένων (μικρά βέλη))",
            'q2923_mtc_pet_ct_cervical_lymph_node_staging.png': "PubMed Central · PMC10774182 (PET/CT και λεμφαγγειοσπινθηρογράφημα (a, b) χαρτογράφησης πρωτοπαθούς όγκου και τραχηλικών λεμφαδένων επιπέδων II/IV)",
            'q2924_ptc_microcalcifications_us.png': "PubMed Central · PMC11994488 (Υπερηχογράφημα θηλώδους καρκινώματος θυρεοειδούς (A–D) με στικτές μικροαποτιτανώσεις και ασαφή όρια)",
            'q2924_follicular_thyroid_carcinoma_ct_mri.png': "PubMed Central · PMC9445312 (Αξονική (A, B) και μαγνητική (C, D) τομογραφία τραχήλου ευμεγέθους θυλακιώδους καρκινώματος θυρεοειδούς)",
            'q2924_anaplastic_thyroid_carcinoma_tracheal_invasion_ct.png': "PubMed Central · PMC5346947 (Εγκάρσια CT θώρακος/τραχήλου αναπλαστικού καρκινώματος θυρεοειδούς με σοβαρή διήθηση και στένωση τραχείας)",
            'q2924_adenoid_cystic_carcinoma_parotid_us.png': "PubMed Central · PMC9461726 (Υπερηχογράφημα δεξιάς παρωτίδας: αδενοειδές κυστικό καρκίνωμα σιελογόνου αδένα — δεν ανήκει στους όγκους θυρεοειδούς)",
            'q2925_dequervain_subacute_thyroiditis_doppler_us.png': "PubMed Central · PMC9066567 (Υπερηχογράφημα B-mode & Color Doppler σε θυρεοειδίτιδα de Quervain: ασαφής υποηχογενής περιοχή χωρίς αγγείωση)",
            'q2925_dequervain_serial_us_resolution.png': "PubMed Central · PMC8105503 (Σειριακό υπερηχογράφημα θυρεοειδούς σε υποξεία θυρεοειδίτιδα: οξεία φάση (A1–J1) vs αποκατάσταση (A2–J2))",
            'q2925_dequervain_99mtc_absent_uptake_scintigraphy.png': "PubMed Central · PMC9295679 (Σπινθηρογράφημα θυρεοειδούς 99mTc-υπερτεχνητικού σε θυρεοειδίτιδα de Quervain: μηδενική πρόσληψη (0,0%))",
            'q2925_dequervain_99mtc_suppressed_scan.png': "PubMed Central · PMC7414605 (Σπινθηρογράφημα 99mTc σε θυρεοειδίτιδα de Quervain: εκτεταμένη καταστολή πρόσληψης με ελάχιστη υπολειπόμενη εστία)",
            'q2926_hypocalcemia_tetany_trousseau_sign.png': "PubMed Central · PMC5052962 (Θετικό σημείο Trousseau: καρποποδικός σπασμός σε οξεία υπασβεστιαιμική τετανία)",
            'q2926_hypocalcemia_ecg_prolonged_qt_t_inversion.png': "PubMed Central · PMC12577801 (Ηλεκτροκαρδιογράφημα 12 απαγωγών σε σοβαρή υπασβεστιαιμία: παράταση διαστήματος QT και αναστροφή κυμάτων T V3–V5)",
            'q2926_thyroidectomy_icg_fluorescence_parathyroid.png': "PubMed Central · PMC11130042 (Διεγχειρητική αγγειογραφία φθορισμού με ICG για διαφύλαξη των παραθυρεοειδών αδένων κατά τη θυρεοειδεκτομή)",
            'q2926_post_thyroidectomy_hypoparathyroidism_brain_ct.png': "PubMed Central · PMC6601690 (Αξονική τομογραφία εγκεφάλου με εκτεταμένες αποτιτανώσεις βασικών γαγγλίων σε χρόνιο μετεγχειρητικό υποπαραθυρεοειδισμό)",
            'q2927_ftc_osteolytic_vertebral_metastasis_ct_mri_pet.png': "PubMed Central · PMC13095575 (Οστεολυτική σπονδυλική μετάσταση Θ3 θυλακιώδους καρκινώματος θυρεοειδούς: CT (A), MRI (B–D) και 18F-FDG PET/CT (E–G))",
            'q2927_ftc_pulmonary_metastasis_chest_ct.png': "PubMed Central · PMC13279081 (Αξονική τομογραφία θώρακος (A–C) αιματογενούς πνευμονικής μετάστασης από θυλακιώδες καρκίνωμα θυρεοειδούς)",
            'q2927_ftc_lumbar_spine_metastasis_sagittal_t2_mri.png': "PubMed Central · PMC11136645 (Οβελιαία T2 MRI οσφυϊκής μοίρας σπονδυλικής στήλης με αιματογενείς μεταστάσεις Ο1–Ο2 από θυλακιώδες καρκίνωμα)",
            'q2927_ftc_hematogenous_metastases_pet_ct_mri.png': "PubMed Central · PMC9950734 (Ολόσωμη 18F-FDG PET/CT (A) και οβελιαία MRI (B, C) αιματογενών μεταστάσεων θυλακιώδους καρκινώματος θυρεοειδούς)",
            'q2928_parathyroid_adenoma_us_mri_mibi_ct_panel.png': "PubMed Central · PMC10324280 (Πολυτροπικός εντοπισμός παραθυρεοειδικού αδενώματος: US/Doppler (A, F), MRI (B), 99mTc-sestamibi (C, E) και CT (D))",
            'q2928_parathyroid_adenoma_us_shear_wave_elastography.png': "PubMed Central · PMC7103049 (Υπερηχογράφημα B-mode και ελαστογραφία SWE (a–c) εντοπισμού παραθυρεοειδικών αδενωμάτων)",
            'q2928_parathyroid_selective_venous_sampling_angiography_map.png': "PubMed Central · PMC5833180 (Χάρτης εκλεκτικής φλεβικής δειγματοληψίας (SVS) και αγγειογραφικού καθετηριασμού θυρεοειδικών φλεβών)",
            'q2928_parathyroid_adenoma_4d_perfusion_mri.png': "PubMed Central · PMC6937453 (Πολυπαραμετρική 4D MRI (T1+C, STIR και αιμάτωση, A–B) εντοπισμού παραθυρεοειδικού αδενώματος)",
            'q2929_follicular_adenoma_vs_carcinoma_doppler_us.png': "PubMed Central · PMC12596464 (Συγκριτικό US B-mode & Doppler θυλακιώδους αδενώματος (A–D) έναντι θυλακιώδους καρκινώματος (E–H))",
            'q2929_thyroid_nodule_us_guided_fna_needle.png': "PubMed Central · PMC12337238 (Υπερηχογραφικά καθοδηγούμενη βιοψία δια λεπτής βελόνης (FNA) με ανάδειξη της βελόνης εντός του όζου (κόκκινο βέλος))",
            'q2929_follicular_neoplasm_dominant_nodule_us.png': "PubMed Central · PMC7640618 (Υπερηχογράφημα θυλακιώδους νεοπλάσματος 3,3 cm (a) με ανάγκη διαγνωστικής λοβεκτομής για έλεγχο κάψας)",
            'q2929_follicular_carcinoma_vascular_metastasis_mri_ct.png': "PubMed Central · PMC12816310 (MRI (A, B) και CT (C) αγγειοδιηθητικής μετάστασης θυλακιώδους καρκινώματος θυρεοειδούς)",
            'q2930_toxic_adenoma_us_99mtc_hot_nodule.png': "PubMed Central · PMC4821966 (Τοξικό αδένωμα αριστερού λοβού: υπερηχογράφημα (a), σπινθηρογράφημα 99mTc «θερμού» όζου με καταστολή ετερόπλευρα (b) και επανέλεγχος (c))",
            'q2930_toxic_adenoma_99mtc_spect_ct_fusion.png': "PubMed Central · PMC12303201 (99mTc-υπερτεχνητικό σπινθηρογράφημα (a, b) και σύντηξη SPECT/CT (c, d) αυτόνομου υπερλειτουργούντος όζου δεξιού λοβού)",
            'q2930_toxic_adenoma_us_guided_rfa_ablation.png': "PubMed Central · PMC3168793 (Υπερηχογραφικά καθοδηγούμενη διαϊσθμική θερμοκατάλυση (RFA) αυτόνομου θυρεοειδικού αδενώματος)",
            'q2930_autonomous_thyroid_nodule_multiview_us.png': "PubMed Central · PMC10814240 (Εγκάρσια (A), επιμήκης (B) και μετρητική (C) υπερηχογραφική απεικόνιση μονήρους θυρεοειδικού όζου)",
            'q2931_hashimoto_thyroiditis_heterogeneous_us.png': "PubMed Central · PMC9802905 (Υπερηχογράφημα θυρεοειδίτιδας Hashimoto (A, C, E, F) με διάχυτη ετερογένεια, υποηχογένεια και διαφραγμάτια)",
            'q2931_substernal_goiter_tracheal_compression_ct.png': "PubMed Central · PMC6247568 (Αξονική τομογραφία τραχήλου/θώρακος καταδυόμενης βρογχοκήλης με αμφοτερόπλευρη πίεση της τραχείας (μαύρα βέλη))",
            'q2931_substernal_goiter_tracheal_stenosis_fluoroscopy.png': "PubMed Central · PMC3833183 (Ακτινοσκοπική τραχειογραφία σοβαρής στένωσης τραχείας από καταδυόμενη βρογχοκήλη (A) και αποκατάσταση (B))",
            'q2931_thyroidectomy_recurrent_laryngeal_nerve_intraop.png': "PubMed Central · PMC6257905 (Διεγχειρητική αναγνώριση και διαφύλαξη του παλίνδρομου λαρυγγικού νεύρου (A, B) με νευροπαρακολούθηση στη θυρεοειδεκτομή)",
            'q2932_thyroglossal_duct_cyst_us.png': "PubMed Central · PMC10580443 (Υπερηχογράφημα τραχήλου κύστης θυρεογλωσσικού πόρου με σαφή όρια και διαφραγμάτια)",
            'q2932_thyroglossal_cyst_sagittal_axial_ct_hyoid.png': "PubMed Central · PMC5070838 (Οβελιαία και εγκάρσια CT τραχήλου κύστης/μάζας θυρεογλωσσικού πόρου στο επίπεδο του υοειδούς οστού)",
            'q2932_branchial_cleft_cyst_lateral_neck_ct.png': "PubMed Central · PMC8389974 (Αξονική τομογραφία τραχήλου πλάγιας κύστης (διαφοροδιάγνωση από βραγχιακή κύστη vs μέση γραμμή))",
            'q2932_thyroglossal_cyst_hyoid_calcification_us.png': "PubMed Central · PMC2765181 (Υπερηχογράφημα στο επίπεδο του υοειδούς οστού: κύστη θυρεογλωσσικού πόρου με συμπαγές στοιχείο/αποτιτάνωση)",
            'q2933_thyroglossal_cyst_sagittal_axial_t2_mri.png': "PubMed Central · PMC4377442 (Οβελιαία T1 (a), οβελιαία T2 (b) και εγκάρσια T2 (c) MRI κύστης θυρεογλωσσικού πόρου σε επαφή με το υοειδές)",
            'q2933_thyroglossal_tract_embryology_sagittal_ct.png': "PubMed Central · PMC6365310 (Εμβρυολογική πορεία θυρεογλωσσικού πόρου (τυφλό τρήμα -> υοειδές -> θυρεοειδής) και αντίστοιχη οβελιαία CT)",
            'q2933_ectopic_lingual_thyroid_sagittal_mri.png': "PubMed Central · PMC10653147 (Οβελιαία MRI τραχήλου έκτοπου γλωσσικού θυρεοειδούς στη βάση της γλώσσας (μπλε βέλος))",
            'q2933_thyroglossal_cyst_carcinoma_doppler_us.png': "PubMed Central · PMC13153446 (Υπερηχογράφημα Color Doppler κύστης θυρεογλωσσικού πόρου μέσης γραμμής (κόκκινο βέλος) άνωθεν θυρεοειδούς)",
            'q2934_thyroid_arterial_supply_cta.png': "PubMed Central · PMC10324493 (Στεφανιαία αγγειογραφία CTA θυρεοειδούς αδένα, κατώτερης θυρεοειδικής/θυρεοειδούς μέσης αρτηρίας (TIA) και βραχιονοκεφαλικού στελέχους)",
            'q2934_vagus_cn_x_recurrent_laryngeal_nerve_anatomy.png': "PubMed Central · PMC13591412 (Ανατομία πνευμονογαστρικού νεύρου (CN X), άνω λαρυγγικού (SLN) και παλίνδρομων λαρυγγικών νεύρων (δεξιό/αριστερό RLN))",
            'q2934_thyroid_color_doppler_smi_trachea_cca_us.png': "PubMed Central · PMC8812680 (Υπερηχογράφημα B-mode, Color Doppler και SMI θυρεοειδούς (A–D) με ανάδειξη τραχείας (T) και κοινής καρωτίδας (CCA))",
            'q2934_retrosternal_goiter_mediastinal_vessels_ct.png': "PubMed Central · PMC6717091 (Στεφανιαία και οβελιαία CT θώρακος/τραχήλου οπισθοστερνικής βρογχοκήλης με παρεκτόπιση τραχείας και μεγάλων αγγείων)",
            'q2935_hyperparathyroidism_cardiac_valvular_vascular_calcification_ct.png': "PubMed Central · PMC3542513 (Καρδιακή CT (A–D) και περιφερική CT (E, F) στον υπερπαραθυρεοειδισμό: εκτεταμένη αποτιτάνωση μιτροειδούς, μυοκαρδίου και αρτηριών)",
            'q2935_hyperparathyroidism_hand_acroosteolysis_spine_xray.png': "PubMed Central · PMC12176527 (Ακτινογραφία άκρων χειρών (a) με υποπεριοστική οστική απορρόφηση τελικών φαλαγγών και οστεοπενία ΣΣ (b, c))",
            'q2935_hyperparathyroidism_salt_and_pepper_skull_mandible_xray.png': "PubMed Central · PMC5839458 (Πανοραμική γνάθου (A) με φαιό όγκο κάτω γνάθου και πλάγια ακτινογραφία κρανίου (B) δίκην «αλατοπίπερου» (salt-and-pepper))",
            'q2935_parathyroid_adenoma_mibi_spect_ct_triplanar.png': "PubMed Central · PMC13171743 (Τριεπίπεδη CT (A), σύντηξη 99mTc-MIBI SPECT/CT (B) και ενισχυμένη CT (C) παραθυρεοειδικού αδενώματος)",
            'q2936_cernea_classification_ebsln_superior_thyroid_artery.png': "PubMed Central · PMC7751235 (Ταξινόμηση Cernea (Τύποι I, IIa, IIb): ανατομική σχέση έξω κλάδου άνω λαρυγγικού νεύρου και άνω θυρεοειδικής αρτηρίας)",
            'q2936_external_carotid_superior_thyroid_artery_cta.png': "PubMed Central · PMC6701128 (CT αγγειογραφία (CTA) έξω καρωτίδας αρτηρίας και κλάδων άνω θυρεοειδικής αρτηρίας)",
            'q2936_superior_thyroid_artery_color_doppler_us.png': "PubMed Central · PMC5894304 (Επιμήκης υπερηχογραφική λήψη Color Doppler της άνω θυρεοειδικής αρτηρίας (αστερίσκος) κατά την είσοδο στον άνω πόλο)",
            'q2936_superior_pole_mobilization_sta_ligation_ionm.png': "PubMed Central · PMC9833341 (Χειρουργική απολίνωση άνω θυρεοειδικού πόλου και κλάδων άνω θυρεοειδικής αρτηρίας με νευροπαρακολούθηση EBSLN/RLN)",
            'q2937_shpt_hand_subperiosteal_resorption_xray.png': "PubMed Central · PMC8593135 (Ακτινογραφία άκρας χειρός στον δευτεροπαθή υπερπαραθυρεοειδισμό: υποπεριοστική οστική απορρόφηση κερκιδικής πλευράς φαλαγγών)",
            'q2937_shpt_rugger_jersey_spine_lateral_xray.png': "PubMed Central · PMC5521059 (Πλάγια ακτινογραφία ΣΣ δίκην «φανέλας ράγκμπι» (rugger-jersey spine) στη νεφρική οστεοδυστροφία)",
            'q2937_shpt_acroosteolysis_and_spine_sclerosis_xray.png': "PubMed Central · PMC7690095 (Ακρο-οστεόλυση/φλοιώδης διάβρωση φάλαγγας (A) και οστεοσκλήρυνση τελικών πλακών ΣΣ (B) στον δευτεροπαθή υπερπαραθυρεοειδισμό)",
            'q2937_shpt_calciphylaxis_vascular_calcification_ct.png': "PubMed Central · PMC12796859 (Στεφανιαία και εγκάρσια CT κάτω άκρων σε ασβεστιφύλαξη (ESRD/SHPT): δικτυωτή αγγειακή αποτιτάνωση υποδορίου)",
            'q2938_addison_disease_hyperpigmentation_palms_tongue.png': "PubMed Central · PMC13561135 (Πρωτοπαθής επινεφριδική ανεπάρκεια (Addison): διάχυτη υπερμελάγχρωση άκρων χειρών (A), παλαμιαίων πτυχών (B) και γλώσσας (C))",
            'q2938_primary_adrenal_insufficiency_bilateral_masses_ct.png': "PubMed Central · PMC10225879 (Στεφανιαία και εγκάρσια CT κοιλίας με αμφοτερόπλευρη διήθηση/διόγκωση των επινεφριδίων σε επινεφριδική ανεπάρκεια)",
            'q2938_adrenal_insufficiency_bilateral_hemorrhage_ct.png': "PubMed Central · PMC7787958 (Στεφανιαία CT κοιλίας: φυσιολογικά επινεφρίδια (a) έναντι αμφοτερόπλευρης επινεφριδικής αιμορραγίας/καταστροφής (b))",
            'q2938_secondary_adrenal_insufficiency_empty_sella_mri.png': "PubMed Central · PMC8653417 (Οβελιαία T1+C MRI υπόφυσης (A, B): σύνδρομο κενού τουρκικού εφιππίου ως αίτιο δευτεροπαθούς επινεφριδικής ανεπάρκειας)",
            'q2939_multinodular_goiter_neck_ultrasound.png': "PubMed Central · PMC11232122 (Υπερηχογράφημα τραχήλου σε έδαφος πολυοζώδους βρογχοκήλης με ετερογενείς οζώδεις αλλοιώσεις)",
            'q2939_multinodular_goiter_us_99mtc_ct_pet_panel.png': "PubMed Central · PMC5786536 (Πολυτροπική απεικόνιση πολυοζώδους βρογχοκήλης: US (A), σπινθηρογράφημα 99mTc (B), CT (D) και PET/CT (C, E, F))",
            'q2939_substernal_multinodular_goiter_tracheal_stenosis_ct.png': "PubMed Central · PMC5238610 (Εγκάρσια CT θώρακος καταδυόμενης πολυοζώδους βρογχοκήλης με σοβαρή στένωση και παρεκτόπιση τραχείας)",
            'q2939_retrosternal_goiter_tracheal_deviation_cxr.png': "PubMed Central · PMC9352143 (Ακτινογραφία θώρακος (PA): μάζα ανώτερου μεσοθωρακίου (αστερίσκος) με πλάγια παρεκτόπιση της τραχείας (βέλος))",
            'q2940_men2a_mtc_bmode_doppler_us.png': "PubMed Central · PMC8170263 (Υπερηχογράφημα B-mode (A) και Color Doppler (B) μυελοειδούς καρκινώματος θυρεοειδούς στο πλαίσιο MEN 2A)",
            'q2940_men2a_pheochromocytoma_ct_fdg_pet.png': "PubMed Central · PMC7369465 (Αξονική τομογραφία κοιλίας και 18F-FDG PET/CT φαιοχρωμοκυτώματος δεξιού επινεφριδίου (36 × 29 mm))",
            'q2940_men2a_pheochromocytoma_t2_lightbulb_mri.png': "PubMed Central · PMC4010059 (Στεφανιαία T2-προσανατολισμένη MRI κοιλίας φαιοχρωμοκυτώματος δεξιού επινεφριδίου με χαρακτηριστικό υπερέντονο σήμα «λαμπτήρα»)",
            'q2940_men2a_123i_mibg_mtc_bilateral_pheo.png': "PubMed Central · PMC5436327 (Ολόσωμο σπινθηρογράφημα 123I-MIBG (a, b) σε MEN 2A: ταυτόχρονη καθήλωση σε MTC τραχήλου και αμφοτερόπλευρα φαιοχρωμοκυτώματα (PC))",
            'q2941_hypocalcemia_trousseau_carpopedal_spasm.png': "PubMed Central · PMC13130596 (Θετικό σημείο Trousseau με περιχειρίδα πιεσόμετρου: χαρακτηριστικός καρποποδικός σπασμός («χείρα μαιευτήρος») σε υπασβεστιαιμία)",
            'q2941_hypocalcemia_ecg_qtc_normalization.png': "PubMed Central · PMC12350262 (ΗΚΓ 12 απαγωγών σε υπασβεστιαιμία: παράταση QTc 470 ms κατά την εισαγωγή (A) και αποκατάσταση μετά γλυκονικό ασβέστιο (B))",
            'q2941_hypoparathyroidism_fahr_basal_ganglia_ct.png': "PubMed Central · PMC10825553 (Αξονική τομογραφία εγκεφάλου άνευ σκιαγραφικού σε χρόνιο υποπαραθυρεοειδισμό: συμμετρικές αποτιτανώσεις βασικών γαγγλίων (σύνδρομο Fahr))",
            'q2941_pseudohypoparathyroidism_albright_hand_xray.png': "PubMed Central · PMC10583501 (Ακτινογραφία άκρων χειρών (a, b) σε ψευδοϋποπαραθυρεοειδισμό (Albright): βραχυδακτυλία 4ου/5ου μετακαρπίου και υποδόριες αποτιτανώσεις)",
            'q2942_graves_ophthalmopathy_bilateral_proptosis_mri.png': "PubMed Central · PMC3608263 (Εγκάρσια MRI οφθαλμικών κόγχων σε νόσο Graves: αμφοτερόπλευρος εξώφθαλμος (πρόπτωση βολβών))",
            'q2942_graves_thyroid_inferno_color_doppler_patterns.png': "PubMed Central · PMC9081314 (Υπερηχογραφικά πρότυπα Color Doppler θυρεοειδούς: φυσιολογικό (A) έως «thyroid inferno» στη νόσο Graves (D))",
            'q2942_graves_99mtc_diffuse_uptake_spect_ct.png': "PubMed Central · PMC5221685 (99mTc-υπερτεχνητικό σπινθηρογράφημα & SPECT/CT σε νόσο Graves: διάχυτη ομοιογενής διόγκωση και υπερπρόσληψη)",
            'q2942_tsh_secreting_pituitary_macroadenoma_mri.png': "PubMed Central · PMC4477234 (Στεφανιαία T1+C MRI υπόφυσης: TSH-εκκριτικό μακροαδένωμα (A) και συρρίκνωση μετά οκτρεοτίδη (B))",
            'q2943_dtc_131i_whole_body_scan_distant_metastases.png': "PubMed Central · PMC9832656 (Ολόσωμο σπινθηρογράφημα ¹³¹I μετά θυρεοειδεκτομή: καθήλωση σε κρανίο, πνεύμονες και οστικές μεταστάσεις)",
            'q2943_locally_advanced_thyroid_carcinoma_mri_ct.png': "PubMed Central · PMC11790765 (Εγκάρσια MRI (a–c) και CT (d) τοπικά προχωρημένου καρκινώματος θυρεοειδούς με εξωθυρεοειδική επέκταση)",
            'q2943_thyroid_carcinoma_us_neck_ct.png': "PubMed Central · PMC11427697 (Υπερηχογράφημα (a, b) και ενισχυμένη CT τραχήλου (c, d) κακοήθους διόγκωσης θυρεοειδούς)",
            'q2943_substernal_thyroid_mediastinal_mass_ct.png': "PubMed Central · PMC8526269 (Οβελιαία και στεφανιαία CT τραχήλου/θώρακος καταδυόμενης θυρεοειδικής/μεσοθωρακικής μάζας)",
            'q2944_phpt_skull_salt_and_pepper_ct.png': "PubMed Central · PMC12207082 (Αξονική τομογραφία κρανίου (οστικό παράθυρο, 1A–1B) σε PHPT: κλασική εικόνα «αλατοπίπερου» (salt-and-pepper))",
            'q2944_phpt_men1_nephrolithiasis_pancreas_ct.png': "PubMed Central · PMC9994136 (CT κοιλίας σε υπερπαραθυρεοειδισμό/MEN1: παγκρεατική βλάβη (A) και αριστερή νεφρολιθίαση (B, κόκκινο βέλος))",
            'q2944_parathyroid_adenoma_4dct_four_phases.png': "PubMed Central · PMC10655491 (Τετραφασική 4D-CT τραχήλου (A–D) εντοπισμού παραθυρεοειδικού αδενώματος: αρτηριακή ενίσχυση & ταχεία έκπλυση)",
            'q2944_parathyroid_adenoma_4dct_3d_reconstruction.png': "PubMed Central · PMC4824797 (4D-CT σε 3 επίπεδα (A–C) και 3D ανασύνθεση (D, E) προεγχειρητικού εντοπισμού παραθυρεοειδικού αδενώματος)",
            'q2945_multinodular_goiter_compressive_preop_us.png': "PubMed Central · PMC11432308 (Προεγχειρητικό υπερηχογράφημα τραχήλου σε συμπτωματική πολυοζώδη βρογχοκήλη πριν από θυρεοειδεκτομή)",
            'q2945_thyroidectomy_rln_berry_ligament_intraop.png': "PubMed Central · PMC3599170 (Διεγχειρητική εικόνα μετά λοβεκτομή: αναγνώριση παλίνδρομου λαρυγγικού νεύρου, κρικοειδούς χόνδρου και συνδέσμου Berry)",
            'q2945_post_thyroidectomy_cervical_hematoma_wound.png': "PubMed Central · PMC12580173 (Μετεγχειρητική επιπλοκή θυρεοειδεκτομής: οξύ τραχηλικό αιμάτωμα με διόγκωση τραύματος)",
            'q2945_post_thyroidectomy_airway_hematoma_sagittal_ct.png': "PubMed Central · PMC11469930 (Οβελιαία CT τραχήλου/θώρακος εκτεταμένου μετεγχειρητικού αιματώματος (Α3–τρόπιδα) με συμπίεση αεραγωγού)",
            'q2946_thyroid_fna_ultrasound_guided_technique.png': "PubMed Central · PMC9424891 (Τεχνική υπερηχογραφικά καθοδηγούμενης βιοψίας διά λεπτής βελόνης (FNA, A–C): τοποθέτηση ηχοβολέα και βελόνης (βέλος))",
            'q2946_thyroid_nodules_cervical_lymph_nodes_us_cytology.png': "PubMed Central · PMC12851992 (Υπερηχογράφημα όζων θυρεοειδούς (B), τραχηλικών λεμφαδένων (C) και κυτταρολογική FNA (D))",
            'q2946_thyroid_nodule_fna_us_trajectory.png': "PubMed Central · PMC9422654 (Υπερηχογραφικός προσανατολισμός βελόνης FNA σε θυρεοειδικό όζο)",
            'q2946_thyroid_fna_rare_transient_horner_complication.png': "PubMed Central · PMC12007871 (Σπάνια παροδική επιπλοκή FNA τραχήλου (ήπιο σύνδρομο Horner δεξιά) — υπενθύμιση της ασφάλειας της μεθόδου)",
            'q2947_thyroidectomy_inferior_parathyroid_ita_preservation.png': "PubMed Central · PMC12870196 (Διεγχειρητική αναγνώριση κάτω παραθυρεοειδούς αδένα (IPG), κάτω θυρεοειδικής αρτηρίας (ITA) και θυρεοειδούς (TG))",
            'q2947_thyroidectomy_parathyroid_methylene_blue_intraop.png': "PubMed Central · PMC3539958 (Διεγχειρητική χρώση/αναγνώριση παραθυρεοειδών αδένων κατά τη θυρεοειδεκτομή για πρόληψη υπασβεστιαιμίας)",
            'q2947_parathyroid_autotransplantation_tissue_weighing.png': "PubMed Central · PMC13529502 (Παρασκευή και ζύγιση αυτόλογου παραθυρεοειδικού ιστού (0,041 g) για αυτομεταμόσχευση στον στερνοκλειδομαστοειδή μυ)",
            'q2947_hypocalcemia_qt_interval_prolongation_ecg.png': "PubMed Central · PMC9462954 (Σχηματική απεικόνιση διαστήματος QT στο ΗΚΓ — παρατείνεται χαρακτηριστικά στη μετεγχειρητική υπασβεστιαιμία)",
            'q2948_phpt_mibi_dual_phase_parathyroid_adenoma.png': "PubMed Central · PMC4921174 (Διφασικό σπινθηρογράφημα 99mTc-sestamibi (A: πρώιμη, B: όψιμη) παραθυρεοειδικού αδενώματος)",
            'q2948_phpt_men1_bilateral_parathyroid_scan.png': "PubMed Central · PMC2615294 (Σπινθηρογράφημα παραθυρεοειδών με αμφοτερόπλευρη κατακράτηση σε πολυαδενική νόσο (τυπική για MEN 1))",
            'q2948_phpt_ectopic_paraesophageal_parathyroid_ct.png': "PubMed Central · PMC7689332 (Στεφανιαία (A), εγκάρσια (B) και οβελιαία (C) CT έκτοπου παραοισοφαγικού παραθυρεοειδικού αδενώματος)",
            'q2948_men1_pancreatic_net_mri_dotatoc_pet.png': "PubMed Central · PMC11825168 (MRI (A, C) και 68Ga-DOTATOC PET/CT (B, D) παγκρεατικού νευροενδοκρινούς όγκου στο πλαίσιο συνδρόμου MEN 1)",
            'q2949_pheochromocytoma_ct_early_late_and_mri.png': "PubMed Central · PMC9436663 (Δυναμική CT (a–d) και T1/T2 MRI (e, f) φαιοχρωμοκυτώματος δεξιού επινεφριδίου)",
            'q2949_pheochromocytoma_cystic_adrenal_mass_ct.png': "PubMed Central · PMC10359054 (Ενισχυμένη CT κοιλίας ευμεγέθους (10 cm) κυστικού φαιοχρωμοκυτώματος δεξιού επινεφριδίου)",
            'q2949_pheochromocytoma_68ga_dotatate_pet_ct.png': "PubMed Central · PMC13082876 (Στεφανιαία 68Ga-DOTATATE PET/CT (A) και ενισχυμένη CT (B) παραγαγγλιώματος/φαιοχρωμοκυτώματος)",
            'q2949_bilateral_pheochromocytoma_mediastinal_paraganglioma_ct.png': "PubMed Central · PMC8011317 (Ολόσωμη CT με οπίσθιο μεσοθωρακικό παραγαγγλίωμα (A) και αμφοτερόπλευρα επινεφριδικά φαιοχρωμοκυτώματα (B, C))",
            'q2950_phpt_brown_tumor_c2_radiograph.png': "PubMed Central · PMC9705140 (Απλές ακτινογραφίες ΑΜΣΣ με φαιό όγκο Α2 σπονδύλου σε σοβαρό πρωτοπαθή υπερπαραθυρεοειδισμό)",
            'q2950_phpt_intrathyroidal_parathyroid_us.png': "PubMed Central · PMC12120134 (Υπερηχογράφημα τραχήλου ενδοθυρεοειδικού παραθυρεοειδικού αδενώματος)",
            'q2950_phpt_4dct_parathyroid_adenoma.png': "PubMed Central · PMC12004329 (Σύγκριση US και 4D-CT τραχήλου σε παραθυρεοειδικό αδένωμα με αρτηριακή ενίσχυση και έκπλυση)",
            'q2950_phpt_mediastinal_parathyroid_ct_doppler.png': "PubMed Central · PMC12746911 (CT άνω μεσοθωρακίου και έγχρωμο Doppler έκτοπου παραθυρεοειδικού αδενώματος)",
            'q2951_bilateral_vcp_laryngostroboscopy.png': "PubMed Central · PMC12753200 (Λαρυγγοστροβοσκόπηση αμφοτερόπλευρης παράλυσης φωνητικών χορδών με κρίσιμη στένωση γλωττίδας)",
            'q2951_laser_posterior_cordotomy_endoscopic.png': "PubMed Central · PMC4085108 (Ενδοσκοπική οπίσθια χορδοτομή με CO2 laser σε αμφοτερόπλευρη παράλυση RLN)",
            'q2951_rln_paralysis_aortopulmonary_ct_pet.png': "PubMed Central · PMC4647018 (CT θώρακος & PET/CT μάζας αορτοπνευμονικού παραθύρου με παράλυση αριστερού RLN)",
            'q2951_bilateral_vcp_arytenoidectomy_airway.png': "PubMed Central · PMC5086495 (Ενδοσκοπική αρυταινοειδεκτομή και αποκατάσταση αεραγωγού σε αμφοτερόπλευρη παράλυση χορδών)",
            'q2952_insulinoma_pancreatic_tail_ct.png': "PubMed Central · PMC3945261 (Αξονική τομογραφία κοιλίας εστιακού ινσουλινώματος 20 mm στην ουρά του παγκρέατος)",
            'q2952_insulinoma_ct_eus_fna.png': "PubMed Central · PMC13454529 (Αρτηριακή CT, ενδοσκοπικό υπερηχογράφημα EUS και EUS-FNA ινσουλινώματος παγκρέατος)",
            'q2952_insulinoma_dotanoc_pet_ct.png': "PubMed Central · PMC8445128 (68Ga-DOTANOC PET/CT ινσουλινώματος στην αγκιστροειδή απόφυση του παγκρέατος)",
            'q2952_insulinoma_exendin4_pet_ct.png': "PubMed Central · PMC12455282 (68Ga-NODAGA-Exendin-4 PET/CT εξειδικευμένη απεικόνιση υποδοχέων GLP-1R σε ινσουλίνωμα)",
            'q2953_glucagonoma_necrolytic_migratory_erythema.png': "PubMed Central · PMC11693641 (Νεκρολυτικό μεταναστευτικό ερύθημα προσώπου, άκρων και περινέου σε γλουκαγόνωμα)",
            'q2953_glucagonoma_pancreatic_tail_ct_ihc.png': "PubMed Central · PMC7548878 (CT κοιλίας ενισχυόμενου γλουκαγονώματος ουράς παγκρέατος και ανοσοϊστοχημεία γλουκαγόνης)",
            'q2953_glucagonoma_dotanoc_pet_ct.png': "PubMed Central · PMC11412808 (68Ga-DOTA-NOC PET/CT γλουκαγονώματος ουράς παγκρέατος προ και μετά θεραπεία)",
            'q2953_glucagonoma_ct_distal_pancreatectomy.png': "PubMed Central · PMC6756711 (CT, διεγχειρητική εικόνα και παρασκεύασμα άπω παγκρεατεκτομής σε γλουκαγόνωμα)",
            'q2956_hypercalcemia_ecg_short_qt.png': "PubMed Central · PMC12691446 (ΗΚΓ 12 απαγωγών σε σοβαρή υπερασβεστιαιμία με βράχυνση QT και αποκατάσταση)",
            'q2956_phpt_bilateral_nephrocalcinosis_ct.png': "PubMed Central · PMC10749559 (Στεφανιαία CT κοιλίας με αμφοτερόπλευρη μυελική νεφρασβέστωση σε PHPT)",
            'q2956_hypercalcemia_neck_us_doppler.png': "PubMed Central · PMC10500216 (Υπερηχογράφημα B-mode και Power Doppler σε ασθενή με υπερασβεστιαιμία)",
            'q2956_hypercalcemic_crisis_parathyroid_specimen.png': "PubMed Central · PMC11081886 (Εξαιρεθέν ευμεγέθες παραθυρεοειδικό αδένωμα και PTH ανοσοϊστοχημεία σε υπερασβεστιαιμική κρίση)",
            'q2957_phpt_hand_brown_tumors_xray.png': "PubMed Central · PMC6340266 (Κλινική εικόνα και ακτινογραφία άκρας χειρός με φαιούς όγκους σε προχωρημένο PHPT)",
            'q2957_phpt_parathyroid_adenoma_us.png': "PubMed Central · PMC6585239 (Υπερηχογράφημα τραχήλου παραθυρεοειδικού αδενώματος οπίσθια του αριστερού κάτω πόλου)",
            'q2957_parathyroid_orthotopic_ectopic_anatomy.png': "PubMed Central · PMC11009140 (Ανατομική χαρτογράφηση ορθότοπων και έκτοπων παραθυρεοειδών αδένων)",
            'q2957_phpt_sestamibi_10min_4h_washout.png': "PubMed Central · PMC6609280 (Διφασικό σπινθηρογράφημα 99mTc-Sestamibi στα 10 λεπτά και 4 ώρες σε παραθυρεοειδικό αδένωμα)",
            'q2954_somatostatinoma_duodenal_coronal_ct.png': "PubMed Central · PMC7054206 (Στεφανιαία CT κοιλίας δωδεκαδακτυλικού νευροενδοκρινικού όγκου στη D2)",
            'q2954_somatostatinoma_mri_mrcp_biliary.png': "PubMed Central · PMC6532322 (MRI και MRCP περιληκυθικού σωματοστατινώματος με διάταση χοληδόχου και παγκρεατικού πόρου)",
            'q2954_somatostatinoma_ampullary_endoscopy.png': "PubMed Central · PMC4748198 (Ενδοσκοπική εικόνα περιληκυθικού σωματοστατινώματος στη μείζονα θηλή)",
            'q2954_somatostatinoma_octreotide_spect_ct.png': "PubMed Central · PMC7555390 (CT και 99mTc-Octreotide SPECT/CT δωδεκαδακτυλικού όγκου και ηπατικών μεταστάσεων)",
            'q2955_solitary_thyroid_nodule_us_microcalc.png': "PubMed Central · PMC8495727 (Υπερηχογράφημα θυρεοειδούς με μικροαποτιτανώσεις και κυστικό τραχηλικό λεμφαδένα)",
            'q2955_thyroid_scintigraphy_unilateral_hot.png': "PubMed Central · PMC8265685 (Σπινθηρογράφημα θυρεοειδούς ετερόπλευρου θερμού όζου με καταστολή ετερόπλευρου λοβού)",
            'q2955_thyroid_mass_sagittal_ct.png': "PubMed Central · PMC13777281 (Οβελιαία CT τραχήλου ευμεγέθους ετερόπλευρης θυρεοειδικής μάζας)",
            'q2955_thyroid_lobectomy_rln_ionm.png': "PubMed Central · PMC7286183 (Διεγχειρητική αναγνώριση RLN με IONM κατά τη θυρεοειδική λοβεκτομή)",
            'q2958_ectopic_acth_lung_mass_ct.png': "PubMed Central · PMC4052468 (CT θώρακος πνευμονικής μάζας αριστερού κάτω λοβού σε σύνδρομο έκτοπης ACTH)",
            'q2958_ectopic_acth_bilateral_adrenal_hyperplasia_ct.png': "PubMed Central · PMC13050725 (CT κοιλίας αμφοτερόπλευρης επινεφριδιακής υπερπλασίας σε έκτοπη ACTH)",
            'q2958_ectopic_acth_lung_dotatate_pet_ct.png': "PubMed Central · PMC6685091 (68Ga-DOTATATE PET/CT πνευμονικού όγκου και ηπατικών μεταστάσεων)",
            'q2958_bilateral_laparoscopic_adrenalectomy_ports.png': "PubMed Central · PMC3966100 (Θέσεις τροκάρ για αμφοτερόπλευρη λαπαροσκοπική επινεφριδεκτομή σε σύνδρομο Cushing)",
            'q2959_men1_dotatate_pet_ct_net_liver.png': "PubMed Central · PMC13485575 (68Ga-DOTATATE PET/CT, CT και MRI παγκρεατικού NET με ηπατικές μεταστάσεις σε MEN 1)",
            'q2959_men1_dotatoc_pet_ct_duodenal_net.png': "PubMed Central · PMC4828980 (68Ga-DOTATOC PET/CT δωδεκαδακτυλικού/εντερικού νευροενδοκρινικού όγκου σε MEN 1)",
            'q2959_men1_pituitary_macroadenoma_mri.png': "PubMed Central · PMC12956223 (Οβελιαία και στεφανιαία T2 MRI μακροαδενώματος πρόσθιας υπόφυσης σε MEN 1)",
            'q2959_men1_multiglandular_parathyroid_spect_ct.png': "PubMed Central · PMC3543729 (99mTc-Sestamibi SPECT/CT πολυαδενικής παραθυρεοειδικής νόσου σε MEN 1)",
            'q2960_pheochromocytoma_vma_coronal_ct.png': "PubMed Central · PMC12620070 (Στεφανιαία CT κοιλίας ευμεγέθους αριστερού επινεφριδικού φαιοχρωμοκυτώματος)",
            'q2960_pheochromocytoma_t2_mri_lightbulb.png': "PubMed Central · PMC9518729 (T2-σταθμισμένη MRI φαιοχρωμοκυτώματος με σημείο ηλεκτρικού λαμπτήρα)",
            'q2960_pheochromocytoma_123i_mibg_24_48h.png': "PubMed Central · PMC12366873 (Ολόσωμο σπινθηρογράφημα 123I-MIBG στις 24 και 48 ώρες δεξιού φαιοχρωμοκυτώματος)",
            'q2960_pheochromocytoma_resected_specimen.png': "PubMed Central · PMC12206812 (Μακροσκοπικό παρασκεύασμα και ιστολογία εξαιρεθέντος φαιοχρωμοκυτώματος)",
            'q2961_renovascular_htn_cta_3d.png': "PubMed Central · PMC13397962 (CTA κοιλιακής αορτής και 3D ανασύνθεση σε απόφραξη νεφρικής αρτηρίας)",
            'q2961_renal_artery_stenosis_power_doppler.png': "PubMed Central · PMC324567 (Έγχρωμο Power Doppler υπερηχογράφημα στένωσης δεξιάς νεφρικής αρτηρίας)",
            'q2961_renal_artery_dsa_angioplasty.png': "PubMed Central · PMC6676994 (Ψηφιακή αφαιρετική αγγειογραφία DSA και αγγειοπλαστική στένωσης νεφρικής αρτηρίας)",
            'q2961_aortorenal_bypass_graft_intraop.png': "PubMed Central · PMC13008589 (Διεγχειρητική εικόνα αορτονεφρικής παράκαμψης σε νεφραγγειακή υπέρταση)",
            'q2962_aldosteronoma_left_adrenal_ct.png': "PubMed Central · PMC7083418 (CT κοιλίας αριστερού αλδοστερονοπαραγωγού αδενώματος)",
            'q2962_primary_aldosteronism_right_adrenal_ct.png': "PubMed Central · PMC12125526 (CT κοιλίας δεξιού επινεφριδιακού όζου σε πρωτοπαθή υπεραλδοστερονισμό)",
            'q2962_primary_aldosteronism_avs_fluoroscopy.png': "PubMed Central · PMC11009137 (Αμφοτερόπλευρη φλεβική δειγματοληψία επινεφριδίων AVS υπό ακτινοσκόπηση)",
            'q2962_laparoscopic_adrenalectomy_intraop.png': "PubMed Central · PMC3423033 (Διεγχειρητική λαπαροσκοπική επινεφριδεκτομή σε μονόπλευρο αδένωμα)",
            'q2963_hypokalemia_ecg_u_wave_aldosteronism.png': "PubMed Central · PMC12441573 (ΗΚΓ σοβαρής υποκαλιαιμίας με προέχοντα κύματα U σε πρωτοπαθή υπεραλδοστερονισμό)",
            'q2963_conn_adenoma_ct_chemical_shift_mri.png': "PubMed Central · PMC9574275 (CT, MRI χημικής μετατόπισης και παρασκεύασμα αλδοστερονοπαραγωγού αδενώματος)",
            'q2963_primary_aldosteronism_pentixafor_pet_ct.png': "PubMed Central · PMC10899670 (68Ga-Pentixafor CXCR4 PET/CT και CYP11B2 ανοσοϊστοχημεία σε PA)",
            'q2963_conn_adenoma_golden_yellow_specimen.png': "PubMed Central · PMC13180655 (Μακροσκοπικό χρυσοκίτρινο παρασκεύασμα αδενώματος Conn και ιστολογία)",
            'q2964_cushing_moon_face_purple_striae.png': "PubMed Central · PMC8573315 (Κλινική εικόνα πανσεληνοειδούς προσωπείου και ερυθροϊωδών ραβδώσεων σε νόσο Cushing)",
            'q2964_cushing_disease_spine_xray_pituitary_mri.png': "PubMed Central · PMC5642078 (Ακτινογραφία ΣΣ με οστεοπενία και σειριακή MRI μικροαδενώματος υπόφυσης)",
            'q2964_cushing_disease_bipss_sampling_diagram.png': "PubMed Central · PMC12404901 (Σχηματικό διάγραμμα αμφοτερόπλευρης δειγματοληψίας κάτω λιθοειδών κόλπων BIPSS)",
            'q2964_cushing_transsphenoidal_pre_post_mri.png': "PubMed Central · PMC10137193 (Προ- και μετεγχειρητική MRI διασφηνοειδικής εκτομής μικροαδενώματος υπόφυσης)",
            'q2965_pheochromocytoma_left_adrenal_ct.png': "PubMed Central · PMC7533747 (Αξονική τομογραφία κοιλίας αριστερού επινεφριδικού φαιοχρωμοκυτώματος)",
            'q2965_pheochromocytoma_pet_ct_pathology.png': "PubMed Central · PMC7077596 (CT, PET/CT και ιστολογία επινεφριδικού φαιοχρωμοκυτώματος)",
            'q2965_pheochromocytoma_adrenal_vein_laparoscopy.png': "PubMed Central · PMC8083753 (Διεγχειρητική λαπαροσκοπική εικόνα ανατομίας αριστερής επινεφριδιακής φλέβας)",
            'q2965_pheochromocytoma_gross_zellballen.png': "PubMed Central · PMC8140422 (Μακροσκοπικό παρασκεύασμα και ιστολογικό πρότυπο Zellballen φαιοχρωμοκυτώματος)",
            'q2966_thymoma_anterior_mediastinal_ct.png': "PubMed Central · PMC13549168 (CT θώρακος φυσιολογικού θύμου, θυμικής υπερπλασίας και θυμώματος πρόσθιου μεσοθωρακίου)",
            'q2966_thymoma_t2_mri_axial_sagittal.png': "PubMed Central · PMC9608914 (Εγκάρσια και οβελιαία T2 MRI θυμώματος πρόσθιου μεσοθωρακίου)",
            'q2966_robotic_thymectomy_phrenic_nerves.png': "PubMed Central · PMC12415429 (Διεγχειρητική ρομποτική υποξιφοειδική θυμεκτομή με ανάδειξη αμφοτέρων φρενικών νεύρων)",
            'q2966_thymoma_vats_resected_specimen.png': "PubMed Central · PMC9121269 (Χειρουργικό παρασκεύασμα θυμώματος και διεγχειρητική άποψη uniportal VATS)",
            'q2967_aldosteronism_hypokalemia_u_wave_ecg.png': "PubMed Central · PMC11152808 (ΗΚΓ 12 απαγωγών υποκαλιαιμίας με αναστροφή T και προέχοντα κύματα U)",
            'q2967_aldosteronoma_pre_post_ct.png': "PubMed Central · PMC10580483 (Προ- και μετεγχειρητική CT αριστερού αλδοστερονοπαραγωγού αδενώματος)",
            'q2967_conn_adenoma_foamy_clear_cells.png': "PubMed Central · PMC13134915 (Ιστοπαθολογία αδενώματος Conn με διαυγή λιποβριθή κύτταρα)",
            'q2967_laparoscopic_adrenalectomy_trocar_positions.png': "PubMed Central · PMC3557732 (Θέση ασθενούς και τροκάρ σε πλάγια λαπαροσκοπική επινεφριδεκτομή)",
            'q2968_malignant_insulinoma_liver_metastases_ct.png': "PubMed Central · PMC5654079 (CT κοιλίας κακοήθους ινσουλινώματος με πολλαπλές ηπατικές μεταστάσεις)",
            'q2968_insulinoma_pancreas_t2_t1_dwi_mri.png': "PubMed Central · PMC12139674 (MRI παγκρέατος T2, T1 και DWI σε ινσουλίνωμα)",
            'q2968_insulinoma_eus_doppler_tail.png': "PubMed Central · PMC8479877 (Ενδοσκοπικό υπερηχογράφημα EUS και έγχρωμο Doppler ινσουλινώματος ουράς παγκρέατος)",
            'q2968_insulinoma_icg_laparoscopic_enucleation.png': "PubMed Central · PMC10389620 (Λαπαροσκοπική εκπυρήνιση ινσουλινώματος με φθορισμό ICG και διαφύλαξη χοληδόχου πόρου)",
            'q2969_cushing_central_obesity_moon_face_buffalo.png': "PubMed Central · PMC13642672 (Κεντρική κατανομή λίπους, πανσεληνοειδές προσωπείο και ύβος βουβάλου σε σύνδρομο Cushing)",
            'q2969_cushing_right_adrenal_adenoma_ct.png': "PubMed Central · PMC8308852 (CT κοιλίας δεξιού επινεφριδιακού αδενώματος σε ACTH-ανεξάρτητο σύνδρομο Cushing)",
            'q2969_cushing_pituitary_microadenoma_dynamic_mri.png': "PubMed Central · PMC13035451 (Δυναμική T1 MRI υπόφυσης μικροαδενώματος σε νόσο Cushing)",
            'q2969_cushing_pituitary_adenoma_t1_t2_mri.png': "PubMed Central · PMC6257388 (T1+C και T2 MRI υποφυσιακού αδενώματος προ διασφηνοειδικής εκτομής)",
            'q2970_surgical_htn_adrenal_adenoma_ct.png': "PubMed Central · PMC7576653 (Μη σκιαγραφική CT κοιλίας αριστερού επινεφριδιακού αδενώματος)",
            'q2970_surgical_htn_123i_mibg_spect_ct.png': "PubMed Central · PMC5735552 (123I-MIBG SPECT/CT δεξιού φαιοχρωμοκυτώματος προ και μετά θεραπεία)",
            'q2970_renal_artery_stenosis_dsa_angioplasty.png': "PubMed Central · PMC3134179 (Ψηφιακή αφαιρετική αγγειογραφία DSA στένωσης νεφρικής αρτηρίας και αγγειοπλαστική)",
            'q2970_renal_artery_ostial_stenting_dsa.png': "PubMed Central · PMC12825434 (Εκλεκτική αγγειογραφία στομιακής στένωσης δεξιάς νεφρικής αρτηρίας προ και μετά stent)",
            'q2971_men1_dotatate_pet_ct_pancreas_net.png': "PubMed Central · PMC8193151 (68Ga-DOTATATE PET/CT πολλαπλών παγκρεατικών NETs σε σύνδρομο MEN 1)",
            'q2971_men1_pituitary_adenoma_t1_mri.png': "PubMed Central · PMC4091494 (Εγκάρσια και στεφανιαία T1+C MRI αδενώματος υπόφυσης προ και μετά εκτομή σε MEN 1)",
            'q2971_men1_parathyroid_sestamibi_ectopic.png': "PubMed Central · PMC5128379 (Διφασικό σπινθηρογράφημα 99mTc-Sestamibi πολυαδενικής νόσου και έκτοπου θυμικού αδένα σε MEN 1)",
            'q2971_men1_pancreatic_net_eus_rfa.png': "PubMed Central · PMC11406473 (Ενδοσκοπικό υπερηχογράφημα EUS παγκρεατικού νευροενδοκρινικού όγκου σε MEN 1)",
            'q2972_pheochromocytoma_t2_mri_adrenal.png': "PubMed Central · PMC11264621 (T2-σταθμισμένη MRI δεξιού φαιοχρωμοκυτώματος έναντι αριστερού αδενώματος)",
            'q2972_pheochromocytoma_fdg_pet_cect.png': "PubMed Central · PMC8923324 (18F-FDG PET και αρτηριακή CT δεξιού φαιοχρωμοκυτώματος)",
            'q2972_pheochromocytoma_ecg_st_resolution.png': "PubMed Central · PMC7991103 (ΗΚΓ 12 απαγωγών σε φαιοχρωμοκύττωμα με υποχώρηση κατάσπασης ST)",
            'q2972_pheochromocytoma_resected_cut_surface.png': "PubMed Central · PMC13292955 (Μακροσκοπικό παρασκεύασμα και επιφάνεια διατομής εξαιρεθέντος φαιοχρωμοκυτώματος)",
            'q2973_insulinoma_dynamic_4phase_ct.png': "PubMed Central · PMC4710709 (Τετραφασική CT κοιλίας υπεραγγειούμενου ινσουλινώματος)",
            'q2973_insulinoma_eus_hypoechoic_mass.png': "PubMed Central · PMC13281997 (Ενδοσκοπικό υπερηχογράφημα EUS υποηχογενούς παγκρεατικού ινσουλινώματος)",
            'q2973_insulinoma_68ga_exendin4_pet_ct.png': "PubMed Central · PMC8021326 (68Ga-Exendin-4 PET/CT εντοπισμού ινσουλινώματος)",
            'q2973_insulinoma_laparoscopic_resection.png': "PubMed Central · PMC10382722 (Διεγχειρητική λαπαροσκοπική εικόνα εκτομής ινσουλινώματος)",
            'q2974_whipple_triad_insulinoma_ct_mri.png': "PubMed Central · PMC5364194 (CT και MRI παγκρεατικού ινσουλινώματος σε ασθενή με τριάδα Whipple)",
            'q2974_insulinoma_eus_ce_gda.png': "PubMed Central · PMC5700780 (EUS και σκιαγραφικό EUS ινσουλινώματος κεφαλής παγκρέατος)",
            'q2974_insulinoma_sacst_calcium_stimulation.png': "PubMed Central · PMC7644493 (Αποτελέσματα εκλεκτικής αρτηριακής διέγερσης με ασβέστιο SACST σε ινσουλίνωμα)",
            'q2974_insulinoma_head_laparoscopic_enucleation.png': "PubMed Central · PMC9622601 (Διεγχειρητική λαπαροσκοπική εκπυρήνιση ινσουλινώματος κεφαλής παγκρέατος)",
            'q2975_insulinoma_4phase_ct_mri_dwi.png': "PubMed Central · PMC13634945 (Πολυφασική CT και MRI/DWI παγκρεατικού ινσουλινώματος)",
            'q2975_insulinoma_eus_color_doppler.png': "PubMed Central · PMC13058784 (EUS με έγχρωμο Doppler παγκρεατικού ινσουλινώματος)",
            'q2975_insulinoma_fdopa_vs_exendin_pet.png': "PubMed Central · PMC12344026 (18F-DOPA PET/CT και 68Ga-Exendin PET/MRI σε ινσουλίνωμα)",
            'q2975_insulinoma_surgical_specimen_histology.png': "PubMed Central · PMC6352648 (Χειρουργικό παρασκεύασμα και ιστολογία εξαιρεθέντος ινσουλινώματος)",
            'q2978_persistent_phpt_pyriform_ct_spect.png': "PubMed Central · PMC11366630 (CT τραχήλου και 99mTc-MIBI SPECT/CT έκτοπου αδενώματος απιοειδούς βόθρου)",
            'q2978_persistent_phpt_mibi_intraop_ectopic.png': "PubMed Central · PMC3006642 (99mTc-MIBI και διεγχειρητική εξαίρεση έκτοπου παραθυρεοειδικού αδενώματος)",
            'q2978_persistent_phpt_18f_fluorocholine_pet_ct.png': "PubMed Central · PMC10725129 (18F-Fluorocholine PET/CT σε εμμένοντα πρωτοπαθή υπερπαραθυρεοειδισμό)",
            'q2978_persistent_phpt_suprasternal_us.png': "PubMed Central · PMC9363666 (Υπερηχογράφημα παραθυρεοειδικού αδενώματος στον υπερστερνικό βόθρο)",
            'q2979_phpt_salt_and_pepper_skull_xray.png': "PubMed Central · PMC4393636 (Ακτινογραφία κρανίου αλατοπίπερου σε υπερπαραθυρεοειδισμό)",
            'q2979_parathyroid_adenoma_us_polar_vessel.png': "PubMed Central · PMC9350060 (Υπερηχογράφημα B-mode και Power Doppler πολικού αγγείου παραθυρεοειδικού αδενώματος)",
            'q2979_parathyroid_adenoma_us_spect_ct.png': "PubMed Central · PMC11150598 (Υπερηχογράφημα και 99mTc-Sestamibi SPECT/CT παραθυρεοειδικού αδενώματος)",
            'q2979_parathyroid_adenoma_18f_fch_4dct.png': "PubMed Central · PMC5434722 (18F-Fluorocholine PET/CT και 4D-CT παραθυρεοειδικού αδενώματος)",
            'q2976_gastrinoma_pet_duodenal_ulcers_egd.png': "PubMed Central · PMC5191898 (PET ηπατικών μεταστάσεων και ενδοσκόπηση πολλαπλών δωδεκαδακτυλικών ελκών σε ZES)",
            'q2976_gastrinoma_liver_metastases_ct.png': "PubMed Central · PMC5803728 (Εγκάρσια CT κοιλίας ηπατικών μεταστάσεων γαστρινώματος)",
            'q2976_gastrinoma_dotatate_pet_prrt.png': "PubMed Central · PMC8034792 (68Ga-DOTATATE PET/CT και 177Lu-DOTATATE PRRT σε μεταστατικό γαστρίνωμα)",
            'q2976_gastrinoma_subtotal_pancreatectomy_schematic.png': "PubMed Central · PMC12468946 (Χειρουργικό σχήμα υφολικής παγκρεατεκτομής σε pNETs)",
            'q2977_insulinoma_multimodal_mri_eus_ct.png': "PubMed Central · PMC6091168 (Πολυπαραμετρική απεικόνιση MRI, EUS και αρτηριακής CT ινσουλινώματος)",
            'q2977_insulinoma_body_hyperenhancing_ct.png': "PubMed Central · PMC13634191 (CT κοιλίας υπερενισχυόμενου ινσουλινώματος σώματος παγκρέατος)",
            'q2977_insulinoma_eus_guided_rfa.png': "PubMed Central · PMC11711475 (Ενδοσκοπικό υπερηχογράφημα EUS και EUS-RFA σε ινσουλίνωμα)",
            'q2977_insulinoma_distal_pancreatectomy_specimen.png': "PubMed Central · PMC4899312 (Μακροσκοπικό παρασκεύασμα άπω παγκρεατεκτομής σε ινσουλίνωμα)",
            'q1923_meckel_diverticulum_perforation_ct.png': "PubMed Central · PMC3259399 (CT κοιλίας φλεγμονώδους εκκολπώματος Meckel με διάτρηση)",
            'q1923_meckel_99mtc_pertechnetate_scan.png': "PubMed Central · PMC11302773 (Σπινθηρογράφημα Meckel με 99mTc-pertechnetate ανάδειξης έκτοπου γαστρικού βλεννογόνου)",
            'q1923_littre_hernia_laparoscopic_meckel.png': "PubMed Central · PMC12288626 (Λαπαροσκοπική εικόνα περιεσφιγμένης κήλης Littré με εκκόλπωμα Meckel)",
            'q1923_littre_hernia_strangulated_meckel_intraop.png': "PubMed Central · PMC10253297 (Διεγχειρητική εικόνα περιεσφιγμένου εκκολπώματος Meckel σε κήλη Littré)",
            'q1924_gallstone_ileus_air_fluid_levels_xray.png': "PubMed Central · PMC5690756 (Απλή ακτινογραφία κοιλίας με υδραερικά επίπεδα σε ειλεό εκ χολολίθου)",
            'q1924_gallstone_ileus_pneumobilia_fistula_ct.png': "PubMed Central · PMC5690756 (Πολυεπίπεδη CT κοιλίας πνευμοχολίας και χολοκυστοδωδεκαδακτυλικού συριγγίου)",
            'q1924_bouveret_cholecystoduodenal_fistula_ct.png': "PubMed Central · PMC7102472 (CT κοιλίας ευμεγέθους χολολίθου στο δωδεκαδάκτυλο σε σύνδρομο Bouveret)",
            'q1924_gallstone_ileus_extracted_stone.png': "PubMed Central · PMC12301750 (Εξαιρεθείς ευμεγέθης χολόλιθος μετά από εντερολιθοτομή σε ειλεό εκ χολολίθου)",
            'q1925_sbo_stack_of_coins_xray.png': "PubMed Central · PMC13341219 (Απλή ακτινογραφία κοιλίας αποφρακτικού ειλεού λεπτού εντέρου με εικόνα στοίβας νομισμάτων)",
            'q1925_sbo_transition_point_ct.png': "PubMed Central · PMC13125123 (CT κοιλίας σημείου μετάβασης σε μηχανικό αποφρακτικό ειλεό)",
            'q1925_sbo_closed_loop_strangulation_ct.png': "PubMed Central · PMC13620304 (Στεφανιαία και εγκάρσια CT κλειστής έλικας και στραγγαλισμού λεπτού εντέρου)",
            'q1925_sbo_laparoscopic_band_adhesiolysis.png': "PubMed Central · PMC12875735 (Διεγχειρητική λαπαροσκοπική εικόνα συμφυτικής ταινίας και λύσης της απόφραξης)",
            'q1926_sbs_crohn_distal_ileum_ct.png': "PubMed Central · PMC13770953 (Στεφανιαία CT εντερογραφία τελικού ειλεού σε σύνδρομο βραχέος εντέρου)",
            'q1926_sbs_pet_mr_enterography_ileum.png': "PubMed Central · PMC4706951 (18F-FDG PET/MR εντερογραφία νήστιδας και ειλεού)",
            'q1926_sbs_step_enteroplasty_schematic.png': "PubMed Central · PMC8717644 (Χειρουργικό σχήμα επιμήκυνσης λεπτού εντέρου STEP σε σύνδρομο βραχέος εντέρου)",
            'q1926_sbs_massive_resection_intraop.png': "PubMed Central · PMC8283599 (Διεγχειρητική εικόνα εκτεταμένης εντερεκτομής)",
            'q1927_poi_multimodal_ct_mri.png': "PubMed Central · PMC13171590 (Ακτινογραφία, CT και MRI μετεγχειρητικού ειλεού)",
            'q1927_poi_diffuse_ct_xray.png': "PubMed Central · PMC13798589 (Αξονική τομογραφία & ακτινογραφία διάχυτης εντερικής πάρεσης)",
            'q1927_poi_ng_drainage_xray.png': "PubMed Central · PMC12102133 (Ρινογαστρική παροχέτευση & ακτινογραφία μετεγχειρητικού ειλεού)",
            'q1927_poi_supine_gas_xray.png': "PubMed Central · PMC12966941 (Ύπτια ακτινογραφία κοιλίας με διάχυτη αεροπλήθεια)",
            'q1928_para_erect_xray.png': "PubMed Central · PMC12182877 (Όρθια ακτινογραφία κοιλίας παραλυτικού ειλεού)",
            'q1928_para_ng_xray.png': "PubMed Central · PMC13375014 (Ακτινογραφία ελέγχου ρινογαστρικού σωλήνα αποσυμπίεσης)",
            'q1928_para_ct_edema.png': "PubMed Central · PMC13433849 (Αξονική τομογραφία παραλυτικού ειλεού χωρίς ζώνη μετάβασης)",
            'q1928_para_endo_decompression.png': "PubMed Central · PMC3797951 (Ενδοσκοπική αποσυμπίεση λειτουργικής ψευδο-απόφραξης)",
            'q1929_meckel_scint_static.png': "PubMed Central · PMC12321688 (Σπινθηρογράφημα 99mTc-pertechnetate εκκολπώματος Meckel)",
            'q1929_meckel_scint_dynamic.png': "PubMed Central · PMC12020966 (Δυναμικό σπινθηρογράφημα εκκολπώματος Meckel)",
            'q1929_meckel_capsule_endo.png': "PubMed Central · PMC12662468 (Καψουλοενδοσκόπηση εκκολπώματος Meckel & εγκολεασμού)",
            'q1929_meckel_laparoscopic.png': "PubMed Central · PMC13817853 (Λαπαροσκοπική εικόνα εκκολπώματος Meckel στον ειλεό)",
            'q1930_sbs_enteroscopy_ileum.png': "PubMed Central · PMC13798137 (Εντεροσκόπηση ειλεού & βλεννογονική προσαρμογή)",
            'q1930_sbs_step_ct_technique.png': "PubMed Central · PMC13258089 (Τεχνική STEP & στεφανιαία CT σε σύνδρομο βραχέος εντέρου)",
            'q1930_sbs_upper_gi_contrast.png': "PubMed Central · PMC13115681 (Διάβαση ανώτερου πεπτικού με σκιαγραφικό σε διάταση εντέρου)",
            'q1930_sbs_mesenteric_ischemia_ct.png': "PubMed Central · PMC13847281 (CT μεσεντέριας ισχαιμίας ως αίτιο εκτεταμένης εντερεκτομής)",
            'q1931_gallstone_rigler_coronal_ct.png': "PubMed Central · PMC13803287 (Τριάδα Rigler σε στεφανιαία CT — ειλεός εκ χολολίθου)",
            'q1931_gallstone_cholecystoduodenal_ct.png': "PubMed Central · PMC13787228 (CT χολοκυστοδωδεκαδακτυλικού συριγγίου & πνευμοχολίας)",
            'q1931_gallstone_pneumobilia_ct.png': "PubMed Central · PMC13754354 (Εγκάρσια & στεφανιαία CT πνευμοχολίας σε ειλεό εκ χολολίθου)",
            'q1931_gallstone_contrast_holdup_xray.png': "PubMed Central · PMC13747413 (Όρθιες ακτινογραφίες & αναστολή σκιαγραφικού σε ειλεό εκ χολολίθου)",
            'q1932_appendicitis_ct_lap_panel.png': "PubMed Central · PMC13847210 (CT & λαπαροσκοπική εικόνα οξείας σκωληκοειδίτιδας)",
            'q1932_appendicitis_coronal_ct.png': "PubMed Central · PMC13833711 (Στεφανιαία & εγκάρσια CT οξείας σκωληκοειδίτιδας)",
            'q1932_appendicitis_ultrasound.png': "PubMed Central · PMC13730177 (Υπερηχογράφημα δεξιού λαγονίου βόθρου σε οξεία σκωληκοειδίτιδα)",
            'q1932_appendicitis_lap_endoloop.png': "PubMed Central · PMC13496020 (Λαπαροσκοπική σκωληκοειδεκτομή με Endoloop)",
            'q1933_crohn_mre_terminal_ileum.png': "PubMed Central · PMC9254684 (MRE νόσου Crohn τελικού ειλεού)",
            'q1933_crohn_ileocolonoscopy_mre.png': "PubMed Central · PMC8254289 (Ειλεοκολονοσκόπηση, ιστολογία & MRE νόσου Crohn)",
            'q1933_crohn_ceus_cte_ileum.png': "PubMed Central · PMC13794601 (CEUS & CT εντερογραφία τελικού ειλεού στη νόσο Crohn)",
            'q1933_crohn_ius_doppler_ileum.png': "PubMed Central · PMC12457928 (Εντερικό υπερηχογράφημα & Color Doppler ενεργού ειλεΐτιδας Crohn)",
            'q1934_sbs_extensive_resection_intraop.png': "PubMed Central · PMC13544777 (Διεγχειρητική εικόνα εκτεταμένης εντερεκτομής / βραχέος εντέρου)",
            'q1934_sbs_osteomalacia_looser_xray_mri.png': "PubMed Central · PMC7001674 (Ακτινογραφία & MRI ζωνών Looser σε οστεομαλακία από δυσαπορρόφηση)",
            'q1934_sbs_oxalate_nephrocalcinosis_ct.png': "PubMed Central · PMC13811756 (CT νεφρασβεστίωσης & οξαλικής νεφρολιθίασης)",
            'q1934_sbs_cholelithiasis_ct.png': "PubMed Central · PMC13529498 (CT χολολιθίασης μετά από εκτομή ειλεού)",
            'q1935_meckel_ct_enterolith.png': "PubMed Central · PMC13198717 (CT εκκολπώματος Meckel με εντερόλιθο)",
            'q1935_meckel_ct_ileum.png': "PubMed Central · PMC13652444 (Εγκάρσια CT κοιλίας εκκολπώματος Meckel & ειλεού)",
            'q1935_meckel_specimen_grid.png': "PubMed Central · PMC12506557 (Χειρουργικό παρασκεύασμα εκκολπώματος Meckel σε κλίμακα cm)",
            'q1935_meckel_specimen_true_diverticulum.png': "PubMed Central · PMC11392474 (Μακροσκοπική & διατομική εικόνα αληθούς εκκολπώματος Meckel)",
            'q1936_para_xray_ct_resolution.png': "PubMed Central · PMC13585610 (Ακτινογραφία & CT πριν και μετά τη συντηρητική λύση παραλυτικού ειλεού)",
            'q1936_para_ogilvie_ct_no_transition.png': "PubMed Central · PMC13354414 (CT λειτουργικής διάτασης χωρίς σημείο μετάβασης)",
            'q1936_para_sagittal_colonic_ct.png': "PubMed Central · PMC12905729 (Οβελιαία CT λειτουργικής διάτασης κόλου)",
            'q1936_para_sagittal_ileus_ct.png': "PubMed Central · PMC11663046 (Οβελιαία CT αποκλεισμού μηχανικής απόφραξης σε παραλυτικό ειλεό)",
            'q1937_treitz_ct_dj_junction.png': "PubMed Central · PMC12416810 (Εγκάρσια CT δωδεκαδακτυλονηστιδικής καμπής & συνδέσμου Treitz)",
            'q1937_treitz_upper_gi_contrast.png': "PubMed Central · PMC13747464 (Διάβαση ανώτερου πεπτικού για εντοπισμό συνδέσμου Treitz)",
            'q1937_treitz_coronal_ct_duodenum.png': "PubMed Central · PMC13662135 (Στεφανιαία CT 4ης μοίρας δωδεκαδακτύλου εγγύς συνδέσμου Treitz)",
            'q1937_treitz_laparoscopic_anatomy.png': "PubMed Central · PMC13847159 (Λαπαροσκοπική ανατομία περιοχής συνδέσμου Treitz)",
            'q1938_gallstone_icv_ct_stone.png': "PubMed Central · PMC13511604 (CT μετανάστευσης & ενσφήνωσης χολολίθου στον τελικό ειλεό)",
            'q1938_gallstone_icv_fluid_level_ct.png': "PubMed Central · PMC13488128 (Εγκάρσια CT ενδοαυλικού χολολίθου & υδραερικού επιπέδου)",
            'q1938_gallstone_icv_pneumobilia_coronal.png': "PubMed Central · PMC13686445 (Στεφανιαία CT πνευμοχολίας & χολολίθου 37 mm στον ειλεό)",
            'q1938_gallstone_icv_distal_ct.png': "PubMed Central · PMC13647640 (Στεφανιαία CT ενσφήνωσης χολολίθου στην ειλεοτυφλική βαλβίδα)",
            'q1939_crohn_rutgeerts_score_endo.png': "PubMed Central · PMC5691374 (Ενδοσκοπική κλίμακα Rutgeerts υποτροπής Crohn στην αναστόμωση)",
            'q1939_crohn_anastomotic_stricture_endo.png': "PubMed Central · PMC13456752 (Κολονοσκόπηση σοβαρής αναστομωτικής στένωσης Crohn)",
            'q1939_crohn_mre_ulcers_ileum.png': "PubMed Central · PMC11473662 (MRE διατοιχωματικών ελκών νεο-τελικού ειλεού)",
            'q1939_crohn_anastomosis_scheme.png': "PubMed Central · PMC13160970 (Χειρουργική στρατηγική ειλεοκολικής αναστόμωσης Crohn)",
            'q1940_panc_mrcp_duct_dpds.png': "PubMed Central · PMC13845412 (MRCP κύριου παγκρεατικού πόρου & συλλογής παγκρεατικού υγρού)",
            'q1940_panc_lams_ct_endo_fluoro.png': "PubMed Central · PMC13833470 (CT, ενδοσκόπηση & ακτινοσκόπηση παροχέτευσης παγκρεατικού υγρού)",
            'q1940_panc_mrcp_3d_mip.png': "PubMed Central · PMC13284549 (3D MRCP-MIP παγκρεατικού πόρου & χοληφόρου δένδρου)",
            'q1940_panc_biliary_tree_mrcp.png': "PubMed Central · PMC12429362 (MRCP ανατομική χαρτογράφηση παγκρεατοχολικού άξονα)",
            'q1941_meckel_ectopic_gastric_histo.png': "PubMed Central · PMC6501473 (Ιστολογία εκτόπων γαστρικών αδένων σε απόφυση Meckel)",
            'q1941_meckel_99mtc_dynamic_scan.png': "PubMed Central · PMC5072975 (Δυναμικό σπινθηρογράφημα 99mTc-pertechnetate γαστρικής εκτοπίας)",
            'q1941_meckel_diverticulitis_ct.png': "PubMed Central · PMC11728659 (Στεφανιαία & οβελιαία CT φλεγμαίνοντος εκκολπώματος Meckel)",
            'q1941_meckel_perforation_ct.png': "PubMed Central · PMC11544376 (CT διάτρησης εκκολπώματος Meckel με πνευμοπεριτόναιο)",
            'q1942_net_ileocecal_ct.png': "PubMed Central · PMC13846388 (CT νευροενδοκρινούς όγκου ειλεοτυφλικής περιοχής)",
            'q1942_net_dotatate_pet_ct.png': "PubMed Central · PMC13756421 (PET/CT σωματοστατινικών υποδοχέων σε νευροενδοκρινή όγκο)",
            'q1942_net_capsule_endo.png': "PubMed Central · PMC13686739 (Καψουλοενδοσκόπηση αιμορραγούντος καρκινοειδούς όγκου ειλεού)",
            'q1942_net_terminal_ileum_endo.png': "PubMed Central · PMC13111419 (Ενδοσκόπηση τελικού ειλεού με νευροενδοκρινή όγκο)",
            'q1943_aerophagia_gastric_bowel_xray.png': "PubMed Central · PMC11437822 (Ακτινογραφία αεροφαγίας με γαστρική & εντερική διάταση)",
            'q1943_aerophagia_esophageal_air_xray.png': "PubMed Central · PMC6835168 (Ακτινολογικό σημείο οισοφαγικού αέρα EAS σε αεροφαγία)",
            'q1943_aerophagia_progressive_gas_xray.png': "PubMed Central · PMC6647614 (Σειριακές ακτινογραφίες συσσώρευσης εντερικών αερίων)",
            'q1943_aerophagia_orthostatic_xray.png': "PubMed Central · PMC4025155 (Όρθια ακτινογραφία κοιλίας σε αεροφαγία)",
            'q1944_meckel_60cm_ileum_scheme.png': "PubMed Central · PMC13611766 (Ανατομική θέση εκκολπώματος Meckel στον τελικό ειλεό ~60 cm)",
            'q1944_meckel_ct_terminal_ileum.png': "PubMed Central · PMC10667897 (CT εκκολπώματος Meckel εξορμώμενου από τον τελικό ειλεό)",
            'q1944_meckel_pelvis_ileum_ct.png': "PubMed Central · PMC12521437 (CT εντόπισης εκκολπώματος Meckel στον περιφερικό ειλεό)",
            'q1944_meckel_resection_specimen.png': "PubMed Central · PMC7837361 (Χειρουργικό παρασκεύασμα τμηματικής εκτομής ειλεού)",
            'q1945_peyer_histology_follicle.png': "PubMed Central · PMC13763931 (Ιστολογία πλάκας Peyer — λεμφικός όζος με βλαστικό κέντρο)",
            'q1945_peyer_nbi_ileoscopy.png': "PubMed Central · PMC10260370 (Ενδοσκόπηση τελικού ειλεού NBI & λευκό φως — λεμφικοί όζοι)",
            'q1945_peyer_endo_histo_comparison.png': "PubMed Central · PMC8900573 (Σύγκριση φυσιολογικού ειλεού & υπερπλασίας λεμφικών όζων)",
            'q1945_peyer_intussusception_us_intraop.png': "PubMed Central · PMC10903061 (Υπερηχογράφημα & διεγχειρητική όψη εγκολεασμού από πλάκες Peyer)",
            'q1946_viability_icg_fluorescence.png': "PubMed Central · PMC13325306 (Διεγχειρητική φλουοροαγγειογραφία ICG βιωσιμότητας εντέρου)",
            'q1946_viability_ct_hypoperfusion.png': "PubMed Central · PMC13731193 (CT περισφιγμένης έλικας με μειωμένη σκιαγραφική ενίσχυση)",
            'q1946_viability_lap_strangulated_hernia.png': "PubMed Central · PMC13597863 (Λαπαροσκοπική εικόνα περισφιγμένης κήλης λεπτού εντέρου)",
            'q1946_viability_ct_ischemic_fluid.png': "PubMed Central · PMC13835192 (CT εντερικής ισχαιμίας με ελεύθερο ενδοπεριτοναϊκό υγρό)",
            'q1947_pjs_lip_finger_pigmentation.png': "PubMed Central · PMC13013458 (Βλεννογονοδερματική μελάγχρωση χειλέων & δακτύλων σε Peutz-Jeghers)",
            'q1947_pjs_jejunal_polyp_endo.png': "PubMed Central · PMC12921582 (Εντεροσκόπηση έμμισχου πολύποδα νήστιδας σε Peutz-Jeghers)",
            'q1947_pjs_upper_gi_polyps_endo.png': "PubMed Central · PMC13399434 (Γαστροσκόπηση αμαρτωματωδών πολυπόδων σε Peutz-Jeghers)",
            'q1947_pjs_intussusception_ct.png': "PubMed Central · PMC13381032 (CT εγκολεασμού λεπτού εντέρου σε Peutz-Jeghers)",
            'q1948_carcinoid_tricuspid_echo.png': "PubMed Central · PMC13615869 (Υπερηχοκαρδιογράφημα καρκινοειδούς καρδιοπάθειας / τριγλώχινας)",
            'q1948_carcinoid_valve_fibrosis_intraop.png': "PubMed Central · PMC13643561 (Διεγχειρητική εικόνα ινώδους τριγλώχινας & πνευμονικής σε καρκινοειδές)",
            'q1948_carcinoid_tricuspid_pulmonic_surg.png': "PubMed Central · PMC13523409 (Χειρουργική αντικατάσταση τριγλώχινας & πνευμονικής σε καρκινοειδές)",
            'q1948_carcinoid_facial_flushing.png': "PubMed Central · PMC13271185 (Αγγειοκινητική έξαψη προσώπου & τραχήλου σε καρκινοειδές σύνδρομο)",
            'q1949_crohn_creeping_fat_specimen.png': "PubMed Central · PMC12176962 (Μακροσκοπική & ιστολογική σύγκριση έρποντος λίπους σε Crohn)",
            'q1949_crohn_creeping_fat_macro.png': "PubMed Central · PMC12684276 (Χειρουργικό παρασκεύασμα έρποντος λίπους Crohn)",
            'q1949_crohn_creeping_fat_dect.png': "PubMed Central · PMC13324792 (DECT απεικόνιση έρποντος λίπους στη νόσο Crohn)",
            'q1949_crohn_creeping_fat_3d_ct.png': "PubMed Central · PMC13156446 (3D CT ανασύνθεση έρποντος λίπους στη νόσο Crohn)",
            'q1950_extrinsic_retroperitoneal_mass_ct.png': "PubMed Central · PMC13634458 (Στεφανιαία CT οπισθοπεριτοναϊκού όγκου)",
            'q1950_extrinsic_retroperitoneal_duodenum_surg.png': "PubMed Central · PMC12618168 (Διεγχειρητική εικόνα οπισθοπεριτοναϊκής μάζας επί δωδεκαδακτύλου)",
            'q1950_extrinsic_annular_pancreas_duodenum_ct.png': "PubMed Central · PMC12821695 (CT δακτυλιοειδούς παγκρέατος & διάτασης δωδεκαδακτύλου)",
            'q1950_extrinsic_portal_annular_pancreas_ct.png': "PubMed Central · PMC13746364 (CT πυλαίου δακτυλιοειδούς παγκρέατος)",
            'q1951_sbs_anatomical_classification.png': "PubMed Central · PMC13605520 (Ανατομική ταξινόμηση συνδρόμου βραχέος εντέρου Type I-III)",
            'q1951_sbs_smv_thrombosis_ct.png': "PubMed Central · PMC13507632 (CT θρόμβωσης άνω μεσεντερίου φλέβας & εκτεταμένης εντερεκτομής)",
            'q1951_sbs_massive_avulsion_intraop.png': "PubMed Central · PMC13847226 (Διεγχειρητική εικόνα εκτεταμένης απώλειας λεπτού εντέρου)",
            'q1951_sbs_mesenteric_root_ct.png': "PubMed Central · PMC13721017 (CT εγγύς νήστιδος & μεσεντέριας ρίζας μετά εκτομή)",
            'q1952_jejunal_diverticula_ct.png': "PubMed Central · PMC11570896 (CT πολλαπλών εκκολπωμάτων νήστιδας)",
            'q1952_jejunal_diverticula_laparotomy.png': "PubMed Central · PMC10328167 (Διεγχειρητική εικόνα εκκολπωμάτωσης νήστιδας)",
            'q1952_jejunal_diverticula_specimen_overview.png': "PubMed Central · PMC12305284 (Μακροσκοπικό παρασκεύασμα εκκολπωμάτωσης νήστιδας)",
            'q1952_jejunal_diverticulum_intraluminal.png': "PubMed Central · PMC12286920 (Ενδοαυλική όψη στομίου εκκολπώματος νήστιδας)",
            'q1953_pjs_arborizing_polyp_histo.png': "PubMed Central · PMC13308702 (Ιστολογία αμαρτώματος Peutz-Jeghers)",
            'q1953_pjs_malignant_legh_histo.png': "PubMed Central · PMC13692713 (Ιστολογία κακοήθους εξαλλαγής σε Peutz-Jeghers)",
            'q1953_pjs_pet_ct_metastasis.png': "PubMed Central · PMC13259696 (PET/CT σταδιοποίηση κακοήθειας σε Peutz-Jeghers)",
            'q1953_pjs_colonoscopy_polyp.png': "PubMed Central · PMC12723430 (Κολονοσκόπηση πολύποδα Peutz-Jeghers)",
            'q1954_jejunum_cect_pet_endo.png': "PubMed Central · PMC13634659 (CT, PET/CT & ενδοσκόπηση εγγύς νήστιδας)",
            'q1954_jejunum_intraop_enteroscopy.png': "PubMed Central · PMC13833170 (Διεγχειρητική εντεροσκόπηση νήστιδας)",
            'q1954_jejunum_capsule_endo_folds.png': "PubMed Central · PMC13817704 (Καψουλοενδοσκόπηση βλεννογόνου νήστιδας)",
            'q1954_jejunum_pet_ct_anatomy.png': "PubMed Central · PMC13522738 (CT/PET-CT ανατομική εντόπιση ελίκων νήστιδας)",
            'q1955_gas_pneumatosis_xray_ct.png': "PubMed Central · PMC13727374 (Ακτινογραφία & CT πνευμάτωσης εντέρου)",
            'q1955_gas_intramural_retroperitoneal_ct.png': "PubMed Central · PMC13401155 (CT ενδοτοιχωματικού & οπισθοπεριτοναϊκού αέρα)",
            'q1955_gas_pneumatosis_intraop.png': "PubMed Central · PMC12994495 (Διεγχειρητική εικόνα φυσαλίδων αερίου στο λεπτό έντερο)",
            'q1955_gas_extensive_distension_ct.png': "PubMed Central · PMC13514332 (Scout CT εκτεταμένης αερώδους διάτασης εντέρου)",
            'q1956_ascaris_railway_track_xray.png': "PubMed Central · PMC12090358 (Ακτινογραφία Ascaris — σημείο σιδηροδρομικών τροχιών)",
            'q1956_ascaris_intussusception_ct.png': "PubMed Central · PMC13476061 (CT εγκολεασμού από Ascaris lumbricoides)",
            'q1956_ascaris_ileocecal_ct.png': "PubMed Central · PMC13156481 (CT απόφραξης τελικού ειλεού από ασκαρίδες)",
            'q1956_ascaris_worms_extracted_intraop.png': "PubMed Central · PMC13544272 (Διεγχειρητική εξαγωγή Ascaris lumbricoides)",
            'q1957_carcinoid_bronchial_foregut_ct.png': "PubMed Central · PMC12907734 (CT βρογχικού καρκινοειδούς — έξαψη από ισταμίνη)",
            'q1957_carcinoid_midgut_liver_ct.png': "PubMed Central · PMC12828494 (CT μεσεντέριας μάζας & ηπατικών μεταστάσεων καρκινοειδούς)",
            'q1957_carcinoid_lutetium_dotatate_scan.png': "PubMed Central · PMC11876735 (Σπινθηρογράφημα 177Lu-DOTATATE σε μεταστατικό καρκινοειδές)",
            'q1957_carcinoid_gallium_dotatate_pet_ct.png': "PubMed Central · PMC11357829 (68Ga-DOTATATE PET/CT σε καρκινοειδή όγκο)",
            'q1958_ecf_postop_midline_scar.png': "PubMed Central · PMC13479899 (Μετεγχειρητικό εντεροδερματικό συρίγγιο μέσης τομής)",
            'q1958_ecf_coronal_cect_small_bowel.png': "PubMed Central · PMC12852806 (Στεφανιαία CT εντεροδερματικού συριγγίου λεπτού εντέρου)",
            'q1958_ecf_oral_contrast_ct_tract.png': "PubMed Central · PMC12658404 (CT με από του στόματος σκιαγραφικό — χαρτογράφηση συριγγίου)",
            'q1958_ecf_foreign_body_wound.png': "PubMed Central · PMC12848605 (Διάτρηση εντέρου & συρίγγιο κοιλιακού τοιχώματος)",
            'q1959_anastomotic_leak_fluoroscopy.png': "PubMed Central · PMC9619327 (Ακτινοσκοπική διαφυγή αναστόμωσης)",
            'q1959_anastomotic_leak_endoscopy_grid.png': "PubMed Central · PMC13573515 (Ενδοσκοπική εκτίμηση αναστόμωσης)",
            'q1959_anastomotic_dehiscence_abscess.png': "PubMed Central · PMC12988411 (Ενδοσκοπική ρήξη αναστόμωσης & απόστημα)",
            'q1959_anastomotic_leak_intraop_resection.png': "PubMed Central · PMC13120786 (Διεγχειρητική εντερική διαφυγή)",
            'q1960_crohn_ileocecal_mass_ct.png': "PubMed Central · PMC3354430 (CT ειλεοτυφλικής μάζας σε νόσο Crohn)",
            'q1960_crohn_ileocolic_ct_coronal.png': "PubMed Central · PMC13002438 (Εγκάρσια/στεφανιαία CT νόσου Crohn)",
            'q1960_crohn_fistula_ct_endoscopy.png': "PubMed Central · PMC13341096 (Ενδοσκόπηση, γαστρογραφίνη & CT συριγγίου Crohn)",
            'q1960_crohn_colonoscopy_granuloma.png': "PubMed Central · PMC13719202 (Κολονοσκόπηση & κοκκίωμα νόσου Crohn)",
            'q1961_uc_colonoscopy_continuous.png': "PubMed Central · PMC12659222 (Κολονοσκόπηση ελκώδους κολίτιδας)",
            'q1961_uc_toxic_megacolon_xray.png': "PubMed Central · PMC11286374 (Ακτινογραφία τοξικού μεγακόλου σε ΕΚ)",
            'q1961_crohn_ileal_stenosis_ulcer.png': "PubMed Central · PMC10697499 (Στένωση & έλκη τελικού ειλεού Crohn)",
            'q1961_crohn_serpentine_ulcers_skip.png': "PubMed Central · PMC9593511 (Τμηματικές βλάβες & οφιοειδή έλκη Crohn)",
            'q1962_tb_small_bowel_ct.png': "PubMed Central · PMC13589098 (CT εντερικής φυματίωσης)",
            'q1962_tb_cecal_transverse_ulcers.png': "PubMed Central · PMC12310265 (Κολονοσκόπηση εγκάρσιων ελκών φυματίωσης)",
            'q1962_tb_hypertrophic_colonoscopy.png': "PubMed Central · PMC13593144 (Υπερτροφική ειλεοτυφλική φυματίωση)",
            'q1962_tb_small_intestine_gross.png': "PubMed Central · PMC13726356 (Μακροσκοπικό παρασκεύασμα εντερικής φυματίωσης)",
            'q1963_sbs_ischemic_necrotic_bowel.png': "PubMed Central · PMC13644230 (Εκτεταμένη εντερική νέκρωση — αίτιο ΣΒΕ)",
            'q1963_sbs_resection_jejunocolic.png': "PubMed Central · PMC12851186 (Νηστιδοκολική αναστόμωση σε ΣΒΕ)",
            'q1963_sbs_coronal_ct_residual.png': "PubMed Central · PMC12119115 (Στεφανιαία CT υπερ-βραχέος εντέρου)",
            'q1963_sbs_abdominal_xray.png': "PubMed Central · PMC11971864 (Ακτινογραφία κοιλίας σε ΣΒΕ)",
            'q1964_ileus_diffuse_colon_xray.png': "PubMed Central · PMC13673149 (Ακτινογραφία διάχυτης διάτασης παραλυτικού ειλεού)",
            'q1964_ileus_axial_coronal_ct.png': "PubMed Central · PMC12000006 (Εγκάρσια/στεφανιαία CT παραλυτικού ειλεού)",
            'q1964_ileus_serial_distension_xray.png': "PubMed Central · PMC7947274 (Σειριακές ακτινογραφίες διάτασης ειλεού)",
            'q1964_ileus_supine_dilatation_xray.png': "PubMed Central · PMC7700917 (Ύπτια ακτινογραφία διάτασης λεπτού-παχέος εντέρου)",
            'q1965_sbo_erect_air_fluid_xray.png': "PubMed Central · PMC13847260 (Ακτινογραφία υδραερικών επιπέδων ειλεού)",
            'q1965_sbo_fecalization_transition_ct.png': "PubMed Central · PMC13789245 (CECT σημείου μετάπτωσης ειλεού)",
            'q1965_sbo_cect_dilated_loops.png': "PubMed Central · PMC13775512 (CT διάτασης ελίκων λεπτού εντέρου)",
            'q1965_sbo_obturator_hernia_intraop.png': "PubMed Central · PMC13761067 (Διεγχειρητική περιεσφιγμένη θυροειδοκήλη)",
            'q1966_crohn_aphthous_progression.png': "PubMed Central · PMC13694341 (Ενδοσκοπική εξέλιξη από αφθώδη έλκη Crohn)",
            'q1966_crohn_ileal_aphthous_ulcers.png': "PubMed Central · PMC10328157 (Πρώιμα αφθώδη έλκη τελικού ειλεού)",
            'q1966_crohn_capsule_early_ulcers.png': "PubMed Central · PMC9091172 (Ενδοσκόπηση με κάψουλα σε πρώιμο Crohn)",
            'q1966_crohn_dbe_fluoroscopy.png': "PubMed Central · PMC7888071 (Διπλού μπαλονιού εντεροσκόπηση σε Crohn)",
            'q1967_crohn_esophageal_ulcers.png': "PubMed Central · PMC12947984 (Οισοφαγικά έλκη νόσου Crohn)",
            'q1967_crohn_duodenal_cobblestone.png': "PubMed Central · PMC13403042 (Γαστροδωδεκαδακτυλική νόσος Crohn)",
            'q1967_crohn_upper_gi_contrast.png': "PubMed Central · PMC13736347 (Διάβαση ανώτερου πεπτικού σε Crohn)",
            'q1967_crohn_intraop_enteroscopy_ileum.png': "PubMed Central · PMC13218755 (Διεγχειρητική εντεροσκόπηση σε Crohn)",
            'q1968_appendicitis_us_ceus.png': "PubMed Central · PMC13589024 (Υπερηχογράφημα & CEUS σκωληκοειδίτιδας)",
            'q1968_appendicitis_laparoscopic_pus.png': "PubMed Central · PMC13744408 (Λαπαροσκοπική εικόνα οξείας σκωληκοειδίτιδας)",
            'q1968_appendicitis_orifice_specimen.png': "PubMed Central · PMC13847264 (Στόμιο & παρασκεύασμα σκωληκοειδούς)",
            'q1968_appendicitis_gross_necrosis.png': "PubMed Central · PMC13499194 (Μακροσκοπικό παρασκεύασμα σκωληκοειδίτιδας)",
            'q1969_crohn_pneumoperitoneum_ct.png': "PubMed Central · PMC7112721 (CT πνευμοπεριτοναίου σε διάτρηση Crohn)",
            'q1969_crohn_terminal_ileum_ct.png': "PubMed Central · PMC13025547 (CT παχυσμένου τελικού ειλεού σε Crohn)",
            'q1969_crohn_fat_creeping_perforation.png': "PubMed Central · PMC13050045 (Διεγχειρητική διάτρηση Crohn & creeping fat)",
            'q1969_crohn_segmental_resection_perf.png': "PubMed Central · PMC13045982 (Επείγουσα τμηματική εκτομή διάτρησης Crohn)",
            'q1970_lymphoma_jejunal_mass_ct.png': "PubMed Central · PMC13397940 (CT πρωτοπαθούς λεμφώματος νήστιδας)",
            'q1970_lymphoma_ultrasound_specimen.png': "PubMed Central · PMC12531782 (Υπερηχογράφημα & όγκος εντερικού λεμφώματος)",
            'q1970_lymphoma_endoscopic_types.png': "PubMed Central · PMC13054490 (Ενδοσκοπική ταξινόμηση εντερικού λεμφώματος)",
            'q1970_lymphoma_resection_anastomosis.png': "PubMed Central · PMC12289856 (Εκτομή & αναστόμωση εντερικού λεμφώματος)",
            'q1971_appendiceal_net_us_tip.png': "PubMed Central · PMC13736227 (Υπερηχογράφημα καρκινοειδούς σκωληκοειδούς)",
            'q1971_appendiceal_net_coronal_ct.png': "PubMed Central · PMC13243490 (Στεφανιαία CT καρκινοειδούς σκωληκοειδούς)",
            'q1971_appendiceal_net_us_diameter.png': "PubMed Central · PMC13175807 (Υπερηχογραφική μέτρηση ANEN σκωληκοειδούς)",
            'q1971_appendiceal_net_gross_mass.png': "PubMed Central · PMC13371239 (Μακροσκοπικό παρασκεύασμα όγκου σκωληκοειδούς)",
            'q1972_appendicitis_ct_fat_stranding.png': "PubMed Central · PMC13173489 (CT διάτασης & φλεγμονής σκωληκοειδούς)",
            'q1972_appendicitis_ct_appendicolith.png': "PubMed Central · PMC13109209 (CT κοπρολίθου σε οξεία σκωληκοειδίτιδα)",
            'q1972_appendicitis_ct_perforated_fluid.png': "PubMed Central · PMC12817488 (CT διάτρησης σκωληκοειδούς & συλλογής)",
            'q1972_appendicitis_gross_specimen.png': "PubMed Central · PMC12880179 (Μακροσκοπικό παρασκεύασμα πυώδους σκωληκοειδίτιδας)",
            'q1973_crohn_cte_stricture_dilatation.png': "PubMed Central · PMC12488570 (CT εντερογραφία στένωσης Crohn)",
            'q1973_crohn_mre_pet_fibrostenosis.png': "PubMed Central · PMC11801851 (MRE & PET/CT ινώδους στένωσης Crohn)",
            'q1973_crohn_dbe_fibrotic_stricture.png': "PubMed Central · PMC11844151 (Διπλού μπαλονιού εντεροσκόπηση στένωσης Crohn)",
            'q1973_crohn_intraop_prestenotic_dilatation.png': "PubMed Central · PMC11808665 (Διεγχειρητική προστενωτική διάταση Crohn)",
            'q1974_stump_ligation_invagination_diagram.png': "PubMed Central · PMC12142243 (Σχήμα περίδεσης & ενταφιασμού κολοβώματος)",
            'q1974_stump_laparoscopic_purse_string.png': "PubMed Central · PMC6957542 (Λαπαροσκοπικός ενταφιασμός κολοβώματος)",
            'q1974_stump_endoloop_ligation.png': "PubMed Central · PMC6545795 (Απολίνωση κολοβώματος με endoloop)",
            'q1974_stump_hemolok_clips.png': "PubMed Central · PMC13546607 (Σύγκλειση κολοβώματος με clips Hem-o-Lok)",
            'q1975_peritonitis_ileus_ct.png': "PubMed Central · PMC13381027 (CT περιτονίτιδας & παραλυτικού ειλεού)",
            'q1975_peritonitis_intraop_fluid.png': "PubMed Central · PMC12194641 (Διεγχειρητική εικόνα περιτονίτιδας)",
            'q1975_annular_pancreas_mri.png': "PubMed Central · PMC13654961 (MRI δακτυλιοειδούς παγκρέατος)",
            'q1975_phytobezoar_obstruction.png': "PubMed Central · PMC13045998 (Φυτοπίλημα λεπτού εντέρου)",
            'q1976_sbs_barium_34cm.png': "PubMed Central · PMC5437447 (Διάβαση λεπτού εντέρου 34 cm σε ΣΒΕ)",
            'q1976_sbs_tpn_picc_cxr.png': "PubMed Central · PMC9834923 (Ακτινογραφία κεντρικού καθετήρα TPN)",
            'q1976_sbs_tpn_catheter_fluoro.png': "PubMed Central · PMC8549689 (Ακτινοσκόπηση καθετήρα TPN)",
            'q1976_sbs_step_procedure.png': "PubMed Central · PMC3369460 (Επέμβαση επιμήκυνσης εντέρου STEP)",
            'q1977_fb_sbo_axial_ct.png': "PubMed Central · PMC13264238 (CT ξένου σώματος σε ειλεό)",
            'q1977_fb_metallic_nail_ct.png': "PubMed Central · PMC12618032 (CT μεταλλικού ξένου σώματος στο τυφλό)",
            'q1977_fb_jejunum_sagittal_ct.png': "PubMed Central · PMC12411844 (Οβελιαία CT ξένου σώματος νήστιδας)",
            'q1977_fb_terminal_ileum_ct.png': "PubMed Central · PMC8105595 (CT ξένου σώματος τελικού ειλεού)",
            'q1978_volvulus_coffee_bean_ct.png': "PubMed Central · PMC13285850 (Στεφανιαία CT συστροφής — κόκκος καφέ)",
            'q1978_volvulus_whirl_sign_ct.png': "PubMed Central · PMC13189235 (CT σημείου στροβίλου σε συστροφή)",
            'q1978_volvulus_pedicle_torsion_ct.png': "PubMed Central · PMC13382634 (CT περιστροφής αγγειακού μίσχου)",
            'q1978_volvulus_ischemic_specimen.png': "PubMed Central · PMC13477876 (Γαγγραινώδης συστροφή εντέρου)",
            'q1979_crohn_anastomosis_colonoscopy.png': "PubMed Central · PMC10179568 (Κολονοσκόπηση παρακολούθησης σε Crohn)",
            'q1979_crohn_ileocecal_anastomoses_overview.png': "PubMed Central · PMC13572032 (Επισκόπηση ειλεοκολικών αναστομώσεων Crohn)",
            'q1979_crohn_end_to_end_anastomosis.png': "PubMed Central · PMC10895856 (Σχήμα τελικά-τελικής αναστόμωσης)",
            'q1979_crohn_sasaki_w_anastomosis.png': "PubMed Central · PMC10541374 (Αναστόμωση Sasaki-W σε υποτροπή Crohn)",
            'q1980_perianal_crohn_t2_mri.png': "PubMed Central · PMC9509502 (Πυελική T2 MRI περιπρωκτικών συριγγίων Crohn)",
            'q1980_perianal_crohn_stir_mri.png': "PubMed Central · PMC8918267 (STIR MRI περιπρωκτικής νόσου Crohn)",
            'q1980_perianal_parks_classification.png': "PubMed Central · PMC8278611 (Ταξινόμηση Parks περιπρωκτικών συριγγίων)",
            'q1980_perianal_serial_contrast_mri.png': "PubMed Central · PMC5764003 (Σειριακή MRI περιπρωκτικής νόσου Crohn)",
            'q1981_crohn_ileum_aphthous_ulcer.png': "PubMed Central · PMC12044867 (Αφθώδες έλκος τελικού ειλεού Crohn)",
            'q1981_crohn_early_aphthous_biopsy.png': "PubMed Central · PMC3493735 (Πρώιμα αφθώδη έλκη & βιοψία Crohn)",
            'q1981_crohn_ileocolonoscopy_skip.png': "PubMed Central · PMC13314714 (Ειλεοκολονοσκόπηση τμηματικής Crohn)",
            'q1981_crohn_ileum_fluoroscopy.png': "PubMed Central · PMC8298211 (Ακτινοσκόπηση στένωσης τελικού ειλεού)",
            'q1982_sbo_strangulation_ct_signs.png': "PubMed Central · PMC12653211 (CT σημεία στραγγαλιστικού ειλεού SSBO)",
            'q1982_sbo_ischemia_icg_perfusion.png': "PubMed Central · PMC12391510 (CT, στραγγαλισμός & ICG αιμάτωση ειλεού)",
            'q1982_sbo_pelvic_dilatation_ascites_ct.png': "PubMed Central · PMC13654242 (CT διάτασης ειλεού & ασκίτη)",
            'q1982_sbo_adhesive_bands_adhesiolysis.png': "PubMed Central · PMC13727729 (Διεγχειρητική συμφυσιόλυση ειλεού)",
            'q1983_crohn_mucosal_healing_series.png': "PubMed Central · PMC12492710 (Ενδοσκοπική επούλωση βλεννογόνου Crohn)",
            'q1983_crohn_ulcer_scars_remission.png': "PubMed Central · PMC11711032 (Κολονοσκόπηση ύφεσης & ουλών Crohn)",
            'q1983_crohn_cobblestone_active.png': "PubMed Central · PMC4229744 (Επιμήκη έλκη & λιθόστρωτο Crohn)",
            'q1983_crohn_colonic_ulcer_biologic.png': "PubMed Central · PMC11092228 (Βαθύ έλκος κολίτιδας Crohn)",
            'q1984_crohn_ileocolonoscopy_aphthous.png': "PubMed Central · PMC8225501 (Ειλεοκολονοσκόπηση αφθωδών ελκών Crohn)",
            'q1984_crohn_skip_lesions_ct.png': "PubMed Central · PMC11985045 (CT τμηματικών βλαβών Crohn)",
            'q1984_crohn_small_bowel_adenopathy_ct.png': "PubMed Central · PMC4843151 (CT πάχυνσης & λεμφαδενοπάθειας Crohn)",
            'q1984_crohn_upper_gi_endoscopy.png': "PubMed Central · PMC12574531 (Ενδοσκόπηση ανώτερου πεπτικού σε Crohn)",
            'q1985_crohn_incisional_hernia_ct.png': "PubMed Central · PMC10694304 (CT μετεγχειρητικής κήλης)",
            'q1985_crohn_ecf_fistulogram.png': "PubMed Central · PMC5401721 (Συριγγιογραφία εντεροδερματικού συριγγίου)",
            'q1985_crohn_stricturoplasty_endoscopy.png': "PubMed Central · PMC7535672 (Ενδοσκοπική στρικτουροτομή/στρικτουροπλαστική)",
            'q1985_crohn_robotic_strictureplasty.png': "PubMed Central · PMC6130192 (Ρομποτική στρικτουροπλαστική σε Crohn)",
            'q1986_fistula_low_output_closure.png': "PubMed Central · PMC13472663 (Σύγκλειση μακρού χαμηλής παροχής συριγγίου)",
            'q1986_enterovesical_fistula_ct_cysto.png': "PubMed Central · PMC11219233 (CT & κυστεοσκόπηση εντεροκυστικού συριγγίου)",
            'q1986_enterovesical_fistula_surgery.png': "PubMed Central · PMC10177369 (Εκτομή εντεροκυστικού συριγγίου)",
            'q1986_enteroatmospheric_fistula_wound.png': "PubMed Central · PMC9297418 (Εντεροατμοσφαιρικό συρίγγιο ανοικτής κοιλίας)",
            'q1987_appendicitis_abscess_liver_ct.png': "PubMed Central · PMC13132000 (CT αποστήματος, περιτονίτιδας & ηπατικού αποστήματος)",
            'q1987_appendicitis_pylephlebitis_smv_ct.png': "PubMed Central · PMC11391615 (CT πυλαιοφλεβίτιδας SMV/πυλαίας)",
            'q1987_appendicitis_portal_thrombophlebitis.png': "PubMed Central · PMC12381818 (CT ανιούσας σηπτικής θρομβοφλεβίτιδας)",
            'q1987_appendicitis_abscess_erat_drainage.png': "PubMed Central · PMC13098125 (CT & παροχέτευση περιτυφλικού αποστήματος)",
    'snell_fig12_114_thyroglossal_cyst_and_fistula_pathway.png': 'Figure 12.114 · p. 97 · 2019_Snell’s Clinical Anatomy by Regions ( PDFDrive ) - PART 2C of 2.pdf',
    'fischer_fig26_2_thyroglossal_duct_cyst_clinical_photo.png': 'Figure 26.2 · p. 306 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1C of 2.pdf',
    'sabiston_fig37_1_thyroid_embryology_ectopic_masses.png': 'FIG. 37.1 · p. 178 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'fischer_fig26_12_cystic_hygroma_depiction.png': 'Figure 26.12 · p. 322 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1C of 2.pdf',
    'das_fig26_8_cystic_hygroma_translucency_examination.png': 'Fig. 26.8 · p. 45 · 2026_Clinical-Surgery-by-s-Das - PART 2 of 2.pdf',
    'sabiston_fig40_18b_carotid_sheath_paraganglioma_pet_ct.png': 'FIG. 40.18 · p. 143 · 2022_Sabiston_21η - PART 3 of 5.pdf',
    'rapid_review_radiology_case103b_graves_orbit_ct.png': 'Fig. · p. 16 · Rapid Review of Radiology 2nd edition 2026_part12.pdf',
    'davidsons_fig20_11b_retrosternal_goiter_ct_compression.png': 'Fig. 20.11 · p. 77 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'sabiston_fig37_13a_multinodular_goiter_thoracic_inlet_ct.png': 'FIG. 37.13 · p. 194 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'davidsons_fig20_23_left_adrenal_pheochromocytoma_ct.png': 'Fig. 20.23 · p. 106 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'rapid_review_radiology_case75_adrenal_adenoma_chemical_shift_mri.png': 'Case 75 · p. 7 · Rapid Review of Radiology 2nd edition 2026_part08.pdf',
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
    'oxford_handbook_fig13_2_men_syndromes_diagram.png': 'Fig. 13.2 · p. 324 · 2019_Oxford-Handbook-for-Medical-School-1st-Edition - PART 1 of 3.pdf',
    'rapid_review_radiology_case126_spine_mri_neurofibromatosis.png': 'Case 126 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'cameron_fig5_renal_artery_stenting_aortic_ostium.png': 'FIG. 5 · p. 321 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'ultrasound_emergency_fig14_13_renal_doppler_resistive_index.png': 'Εικόνα 14.13 · p. 322 · 2022_Υπερηχογραφία Επείγουσας Ιατρικής και Εντατικής Θεραπείας.pdf',
    'sabiston_fig27_3_renal_artery_angiogram_stenosis.png': 'FIG. 27.3 · p. 304 · 2022_Sabiston_21η - PART 1B of 2.pdf',
    'cameron_fig2_4dct_parathyroid_adenoma_multiplanar.png': 'FIG. 2 · p. 60 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'sabiston_fig40_14_adrenocortical_carcinoma_ct.png': 'FIG. 40.14 · p. 285 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig2_adrenal_adenoma_mri_chemical_shift.png': 'FIG. 2 · p. 3 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'eus_atlas_fig21_9_adrenal_adenoma_cushing_ultrasound.png': 'Fig. 21.9 · p. 139 · 2011_Endoscopic ultrasound_ an introductory manual and atlas ( PDFDrive ) - PART 2 of 2.pdf',
    'rapid_review_radiology_case103_graves_orbitopathy_ct_mri.png': 'Case 103 · Rapid Review of Radiology 2nd edition 2026.pdf',
    'davidsons_fig20_7b_graves_orbit_ct_extraocular_muscles.png': 'Fig. 20.7 · p. 74 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'cameron_fig5_neck_mass_fna_ultrasound.png': 'FIG. 5 · p. 122 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'mindmap_med_students_map5_1_hyperthyroidism_features.png': 'Map 5.1 · p. 93-94 · mind-maps-for-medical-students-2nd-edition.pdf',
    'cameron_fig2_hashimoto_diffuse_goiter_gross.png': 'FIG. 2 · p. 35 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'oxford_guidelines_fig23_1_hypothyroidism_algorithm.png': 'Fig. 23.1 · p. 191 · 2023_Oxford-Clinical-Guidelines-Newly-Qualified-Doctor-Fisher-David-Wittner-Liora-Gill-Deborah-Z-Library - PART 1 of 3.pdf',
    'guyton_fig80_12_calcium_pth_calcitonin_curve.png': 'Figure 80-12 · p. 268 · 2016_Guyton and Hall Textbook of Medical Physiology - PART 3 of 3.pdf',
    'sabiston_fig37_25_mtc_calcitonin_staining.png': 'FIG. 37.25 · p. 209 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_23_thyroid_mass_laryngeal_displacement_ct.png': 'FIG. 37.23 · p. 206 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'sabiston_fig37_18_ptc_histology_tall_cell.png': 'FIG. 37.18 · p. 202 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1_ata_nodule_sonographic_patterns.png': 'FIG. 1 · p. 27 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'fischers_fig39_2_cervical_lymph_node_levels.png': 'Figure 39.2 · p. 320 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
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
    'cameron_fig1_ct_substernal_multinodular_goiter.png': 'FIG. 1 · p. 30 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_4_scintigraphy_thyrotoxicosis_ddx.png': 'Fig. 20.4 · p. 66 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'cameron_fig1_thyrotoxicosis_algorithm_cameron.png': 'FIG. 1 · p. 40 · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'cameron_fig3_ultrasound_thyroiditis_heterogeneity.png': 'FIG. 3 · p. 36 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'davidsons_fig20_16_sestamibi_parathyroid_adenoma.png': 'Fig. 20.16 · p. 94 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2A of 2.pdf',
    'fischers_fig40_4_4dct_parathyroid_adenoma.png': 'Figure 40.4 · p. 367 · 2019_Fischer’s Mastery of Surgery ( PDFDrive ) (1) - PART 1D of 2.pdf',
    'davidsons_fig25_8_dexa_bmd_tscore_hip.png': 'Fig. 25.8 · p. 41 · 2014_Davidsons Principles and Practice of Medicine ( PDFDrive ) - PART 2B of 2.pdf',
    'sabiston_fig40_16_ct_adrenal_pheochromocytoma.png': 'FIG. 40.16 · p. 288 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'cameron_fig1b_mri_pheochromocytoma_t2_hyperintense.png': 'FIG. 1 · p. 19 · 2023_Current Surgical Therapy Cameron 14th Edition - PART 3 of 4.pdf',
    'sabiston_fig40_17_mibg_scan_pheochromocytoma.png': 'FIG. 40.17 · p. 289 · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'davidsons_fig24_31_myeloma_lytic_bone_lesions_skull_xray.png': 'Fig. 24.31 · p. 21 (1046) · 2014_Davidsons Principles - PART 2B of 2.pdf',
    'sabiston_fig41_7_pheochromocytoma_men2_ct.png': 'FIG. 41.7 · p. 313 (1009) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'das_fig26_5_situation_of_neck_swellings_diagram.png': 'Fig. 26.5 · p. 43 (365) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
    'das_fig3_63_cystic_hygroma_development_diagram.png': 'Fig. 3.63 · p. 55 (51) · 2011_Clinical Surgery by s Das - PART 1 of 4.pdf',
    'das_fig3_65_cystic_hygroma_neck_baby_photo.png': 'Fig. 3.65 · p. 57 (53) · 2011_Clinical Surgery by s Das - PART 1 of 4.pdf',
    'ultrasound_thyroid_lobe_and_carotid_cross_section.png': 'Εικ. 13.1 · p. 298 · 2022_Υπερηχογραφία Επείγουσας Ιατρικής.pdf',
    'professional_guide_diseases_pituitary_adenoma_coronal_mri.png': 'MRI of the Pituitary · p. 144 · 2020_Professional-Guide-to-Diseases-11th-Ed - PART 3 of 4.pdf',
    'cameron_fig1c_submandibular_pleomorphic_adenoma_ct.png': 'FIG. 4C · p. 121 (929) · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'das_clinical_surgery_fig27_11_thyroid_nodule_swallowing_sign.png': 'Fig. 27.11 · p. 57 (379) · 2011_Clinical Surgery by s Das - PART 3 of 4.pdf',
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
    'rapid_review_radiology_183e_humerus_brown_tumours.png': 'Case 183e · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'cameron_fig3_ct_mediastinal_parathyroid_adenoma.png': 'FIG. 3 · p. 155 (963) · 2023_Current Surgical Therapy Cameron 14th Ed - PART 3 of 4.pdf',
    'rapid_review_radiology_183h_sestamibi_parathyroid_adenoma.png': 'Case 183h · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'rapid_review_radiology_183g_clavicle_erosion.png': 'Case 183g · p. 321 · Rapid Review of Radiology 2nd edition 2026_part16.pdf',
    'sabiston_fig37_8_us_normal_thyroid.png': 'FIG. 37.8 · p. 185 (882) · 2022_Sabiston_21η - PART 1C of 2.pdf',
    'norhafiza_fig1_6_xray_lateral_neck_thyroid.png': 'Fig. 1.6 · p. 21 (6) · 2022_Norhafiza_Mat_Lazim_Head.pdf',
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

      // 2. Preserve 100% of original text layout, indentations, fonts & margins from surgery_questions.js;
      // only enforce 1.5 line-height on text paragraphs (monospace ASCII diagrams stay at 1.15).
      box.querySelectorAll('p').forEach(p => {
        if (p.style.display === 'none' || p.classList.contains('blank')) return;
        const ff = (p.style.fontFamily || '').toLowerCase();
        if (ff.includes('monospace') || ff.includes('courier') || p.querySelector('pre, code')) {
          p.style.setProperty('line-height', '1.15', 'important');
          return;
        }
        p.style.setProperty('line-height', '1.5', 'important');
      });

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

      // Also handle .expl-card bibliography blocks (e.g. Q2931-Q2979)
      box.querySelectorAll('.expl-card').forEach(card => {
        const headerEl = card.firstElementChild;
        const bodyEl = card.children[1];
        if (!headerEl || !bodyEl) return;
        const hTxt = (headerEl.textContent || '').trim();
        if (hTxt.includes('📚') || /ΤΕΚΜΗΡΙΩΣΗ|ΒΙΒΛΙΟΓΡΑΦΙΑ/i.test(hTxt)) {
          bodyEl.classList.add('surgery-citation-block');
          if (!headerEl.querySelector('.inline-cit-toggle-btn')) {
            headerEl.style.justifyContent = 'space-between';
            headerEl.style.flexWrap = 'wrap';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'inline-cit-toggle-btn';
            btn.style.marginLeft = 'auto';
            btn.innerHTML = '<i class="fa-solid fa-chevron-down"></i> <span>Εμφάνιση Βιβλιογραφίας</span>';
            btn.addEventListener('click', () => {
              const isOpen = btn.classList.toggle('open');
              bodyEl.classList.toggle('open', isOpen);
              btn.innerHTML = isOpen
                ? '<i class="fa-solid fa-chevron-up"></i> <span>Απόκρυψη Βιβλιογραφίας</span>'
                : '<i class="fa-solid fa-chevron-down"></i> <span>Εμφάνιση Βιβλιογραφίας</span>';
            });
            headerEl.appendChild(btn);
          }
        }
      });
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
