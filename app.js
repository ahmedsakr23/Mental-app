const worksheetsData = [
  {
    title: 'ورقة تدريب - 1,2,3,4',
    subtitle: 'نسخة ويب لصفحة من ملف الحساب الذهني',
    tables: [
      {
        label: 'المجموعة A - الجدول 1',
        headers: ['A','B','C','D','E','F','G','H','I','J'],
        rows: [
          [1,2,3,4,3,2,1,3,2,4],
          [1,1,1,-2,-1,-1,2,-2,1,-2],
          [1,1,-2,1,-1,-1,1,1,1,-1],
          [1,-2,-1,-1,-1,3,-4,1,-3,3]
        ]
      },
      {
        label: 'المجموعة A - الجدول 2',
        headers: ['A','B','C','D','E','F','G','H','I','J'],
        rows: [
          [3,4,3,4,1,3,4,2,4,1],
          [-1,-4,-3,-1,2,-2,-2,2,-3,2],
          [-1,1,1,-1,-3,2,-2,-3,-1,1],
          [2,-1,2,-1,4,1,1,-1,2,-4]
        ]
      },
      {
        label: 'المجموعة F',
        headers: ['A','B','C','D','E','F','G','H','I','J'],
        rows: [
          [4,2,3,2,2,2,1,3,3,1],
          [-2,2,2,3,1,1,3,2,1,3],
          [-1,-4,-1,-3,1,-3,-3,1,-3,-2],
          [3,3,1,1,-1,4,1,2,1,-2]
        ]
      },
      {
        label: 'المجموعة M',
        headers: ['A','B','C','D','E','F','G','H','I','J'],
        rows: [
          [4,4,2,1,3,3,2,3,1,3],
          [-2,-3,-2,3,-2,-1,1,-2,2,1],
          [-2,-1,3,-2,-1,-1,1,-1,-3,-4],
          [3,1,-3,-2,4,-1,-4,4,4,2]
        ]
      }
    ]
  }
];

const worksheetsEl = document.getElementById('worksheets');
const worksheetTpl = document.getElementById('worksheet-template');
const tableTpl = document.getElementById('table-template');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');

function sumColumn(rows, index) {
  return rows.reduce((acc, row) => acc + row[index], 0);
}

function updateScore() {
  const inputs = [...document.querySelectorAll('.answer-input')];
  const correct = inputs.filter(input => input.dataset.state === 'correct').length;
  scoreEl.textContent = correct;
  totalEl.textContent = inputs.length;
}

function buildApp() {
  worksheetsData.forEach((sheet) => {
    const sheetNode = worksheetTpl.content.cloneNode(true);
    sheetNode.querySelector('.worksheet-title').textContent = sheet.title;
    sheetNode.querySelector('.worksheet-subtitle').textContent = sheet.subtitle;
    const tablesWrap = sheetNode.querySelector('.tables');

    sheet.tables.forEach((table) => {
      const tableNode = tableTpl.content.cloneNode(true);
      tableNode.querySelector('.table-label').textContent = table.label;

      const headersRow = tableNode.querySelector('.headers');
      table.headers.forEach((header) => {
        const th = document.createElement('th');
        th.textContent = header;
        headersRow.appendChild(th);
      });

      const bodyRows = tableNode.querySelector('.body-rows');
      table.rows.forEach((row) => {
        const tr = document.createElement('tr');
        row.forEach((value) => {
          const td = document.createElement('td');
          td.className = 'number-cell';
          td.textContent = value > 0 ? `${value}` : `${value}`;
          tr.appendChild(td);
        });
        bodyRows.appendChild(tr);
      });

      const answerRow = tableNode.querySelector('.answer-row');
      const feedbackRow = tableNode.querySelector('.feedback-row');

      table.headers.forEach((header, index) => {
        const correctAnswer = sumColumn(table.rows, index);

        const answerTd = document.createElement('td');
        const input = document.createElement('input');
        input.type = 'number';
        input.inputMode = 'numeric';
        input.className = 'answer-input';
        input.placeholder = '?';
        input.setAttribute('aria-label', `إجابة العمود ${header}`);
        input.dataset.answer = String(correctAnswer);
        input.dataset.state = 'empty';

        const hint = document.createElement('div');
        hint.className = 'answer-hint';
        hint.textContent = `الإجابة: ${correctAnswer}`;

        input.addEventListener('input', () => {
          const feedback = feedbackRow.children[index].querySelector('.feedback');
          const typed = input.value.trim();
          input.classList.remove('correct', 'wrong');

          if (typed === '') {
            feedback.textContent = '';
            feedback.className = 'feedback';
            input.dataset.state = 'empty';
            updateScore();
            return;
          }

          if (Number(typed) === correctAnswer) {
            input.classList.add('correct');
            feedback.textContent = 'إجابة صحيحة';
            feedback.className = 'feedback ok';
            input.dataset.state = 'correct';
          } else {
            input.classList.add('wrong');
            feedback.textContent = 'إجابة خطأ - حاول مرة أخرى';
            feedback.className = 'feedback bad';
            input.dataset.state = 'wrong';
          }
          updateScore();
        });

        answerTd.appendChild(input);
        answerTd.appendChild(hint);
        answerRow.appendChild(answerTd);

        const feedbackTd = document.createElement('td');
        const feedback = document.createElement('div');
        feedback.className = 'feedback';
        feedbackTd.appendChild(feedback);
        feedbackRow.appendChild(feedbackTd);
      });

      tablesWrap.appendChild(tableNode);
    });

    worksheetsEl.appendChild(sheetNode);
  });

  updateScore();
}

buildApp();

document.getElementById('resetBtn').addEventListener('click', () => {
  document.querySelectorAll('.answer-input').forEach((input) => {
    input.value = '';
    input.dataset.state = 'empty';
    input.classList.remove('correct', 'wrong');
  });
  document.querySelectorAll('.feedback').forEach((fb) => {
    fb.textContent = '';
    fb.className = 'feedback';
  });
  updateScore();
});

document.getElementById('showAnswersBtn').addEventListener('click', () => {
  document.body.classList.toggle('show-answers');
});
