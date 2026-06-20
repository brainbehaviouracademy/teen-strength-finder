const SCALE = [
  {v:1, label:"1 = Strongly Disagree"},
  {v:2, label:"2 = Disagree"},
  {v:3, label:"3 = Neutral"},
  {v:4, label:"4 = Agree"},
  {v:5, label:"5 = Strongly Agree"}
];

const SECTIONS = [
  {
    key:"academic",
    title:"Academic Strength",
    color:"#16403d",
    desc:"Your child's study habits, consistency, exam preparation, ability to stay organised, and how they balance academics with other responsibilities.",
    questions:[
      "My teenager completes school assignments and homework on time without constant reminders.",
      "My teenager demonstrates consistent effort in academic tasks, even when the subject is difficult.",
      "My teenager prepares well for tests and exams in advance rather than at the last minute.",
      "My teenager applies classroom learning to real-life situations or discussions.",
      "My teenager seeks clarification from teachers or parents when they do not understand something.",
      "My teenager uses effective study techniques (e.g., note-taking, summarising, reviewing).",
      "My teenager stays organised with school materials, books, and schedules.",
      "My teenager demonstrates persistence when facing academic challenges.",
      "My teenager enjoys at least one subject deeply and pursues it beyond classroom requirements.",
      "My teenager balances academics with other responsibilities without frequent stress or burnout."
    ]
  },
  {
    key:"intellectual",
    title:"Intellectual Strength",
    color:"#1f5b56",
    desc:"Your child's curiosity, creativity, problem-solving ability, and persistence in learning. It reflects how they think, explore ideas, and approach challenges.",
    questions:[
      "My teenager shows curiosity about new ideas and concepts.",
      "My teenager enjoys reading books, articles, or learning resources outside school requirements.",
      "My teenager demonstrates logical reasoning when solving problems.",
      "My teenager is able to connect concepts learned in different subjects.",
      "My teenager sets personal learning goals and works towards them.",
      "My teenager enjoys exploring science, technology, or creative activities.",
      "My teenager asks thoughtful questions to deepen understanding.",
      "My teenager is able to focus and sustain attention on challenging tasks.",
      "My teenager demonstrates creativity in projects, writing, or hobbies.",
      "My teenager shows persistence when faced with intellectually challenging tasks."
    ]
  },
  {
    key:"emotional",
    title:"Emotional Strength",
    color:"#a3242f",
    desc:"Your child's general mood, confidence, and ability to handle stress, setbacks, and emotions in healthy and balanced ways.",
    questions:[
      "My teenager maintains a generally positive mood.",
      "My teenager can recognize and name their emotions.",
      "My teenager bounces back after disappointments or setbacks.",
      "My teenager does not dwell excessively on failures.",
      "My teenager expresses feelings in healthy ways (without aggression or withdrawal).",
      "My teenager is able to calm down after being upset.",
      "My teenager demonstrates self-confidence in everyday tasks.",
      "My teenager practices gratitude and recognizes small positives.",
      "My teenager is able to manage stress during exams or busy periods.",
      "My teenager shows empathy toward others' struggles."
    ]
  },
  {
    key:"social",
    title:"Social Strength",
    color:"#c9a13b",
    desc:"How your child builds and maintains friendships, communicates effectively, shows respect, and participates in groups or leadership roles.",
    questions:[
      "My teenager makes and maintains friendships easily.",
      "My teenager interacts comfortably with peers.",
      "My teenager shows respect towards elders and teachers.",
      "My teenager listens actively when others are speaking.",
      "My teenager can resolve conflicts with friends calmly.",
      "My teenager participates willingly in group discussions or teamwork.",
      "My teenager is comfortable speaking in front of a class or group.",
      "My teenager shows leadership in group projects or activities.",
      "My teenager communicates thoughts clearly and effectively.",
      "My teenager demonstrates confidence in social situations (camera, stage, etc.)."
    ]
  },
  {
    key:"life",
    title:"Life Strength",
    color:"#0d2b28",
    desc:"Your child's practical everyday abilities like time management, hygiene, money management, healthy living, and responsible use of technology.",
    questions:[
      "My teenager manages time effectively.",
      "My teenager follows a daily routine without much prompting.",
      "My teenager takes responsibility for household chores.",
      "My teenager can prepare simple meals independently.",
      "My teenager makes healthy food choices most of the time.",
      "My teenager handles money responsibly (budgeting, saving, spending wisely).",
      "My teenager practices safe and balanced use of internet/technology.",
      "My teenager shows awareness of personal hygiene consistently.",
      "My teenager adapts well to changes in plans or routines.",
      "My teenager can travel independently using public transport safely."
    ]
  },
  {
    key:"future",
    title:"Future Readiness Strength",
    color:"#6b4c1f",
    desc:"Your child's awareness of goals, career readiness, digital literacy, civic sense, and adaptability for the future ahead.",
    questions:[
      "My teenager has clear academic and career aspirations.",
      "My teenager shows awareness of strengths and areas for improvement.",
      "My teenager engages in projects that build career readiness (internships, volunteering).",
      "My teenager demonstrates digital literacy and awareness of new technology trends.",
      "My teenager shows an interest in entrepreneurship, innovation, or problem-solving.",
      "My teenager understands the importance of teamwork in career settings.",
      "My teenager demonstrates basic workplace etiquette (punctuality, respect, responsibility).",
      "My teenager is aware of civic responsibilities and social issues.",
      "My teenager can say 'no' to negative peer influence.",
      "My teenager shows adaptability to new environments (new school, new peers, etc.)."
    ]
  }
];

const ANALYSIS_TEXT = {
  veryStrong: name => `${name} shows a very strong, well-developed strength here. This is an area to celebrate and continue nurturing — consider stretch opportunities (leadership roles, mentoring others, advanced challenges) to keep building on this foundation.`,
  strong: name => `${name} demonstrates a solid, dependable strength in this area. With a little encouragement and consistent opportunities to practice, this can grow into a standout strength.`,
  developing: name => `${name} is at a developing stage here — some good signs are present, but consistency is still building. Targeted coaching, gentle structure, and regular small wins will help strengthen this area over the next few months.`,
  needsSupport: name => `${name} appears to need focused support in this area right now. This is a good opportunity for coaches and parents to work together on small, achievable steps, clear routines, and positive reinforcement to build confidence here.`
};

function band(pct){
  if (pct >= 85) return {tag:"Very Strong", key:"veryStrong", color:"#1f7a4d"};
  if (pct >= 70) return {tag:"Strong", key:"strong", color:"#3a8f3a"};
  if (pct >= 50) return {tag:"Developing", key:"developing", color:"#c9a13b"};
  return {tag:"Needs Support", key:"needsSupport", color:"#a3242f"};
}

const sectionsContainer = document.getElementById('sectionsContainer');
let qCounter = 0;
SECTIONS.forEach(sec => {
  const header = document.createElement('div');
  header.className = 'section-header';
  header.style.background = `linear-gradient(135deg, ${sec.color}, #0d2b28)`;
  header.innerHTML = `<h2>${sec.title}</h2><p>${sec.desc}</p>`;
  sectionsContainer.appendChild(header);

  const body = document.createElement('div');
  body.className = 'section-body';

  sec.questions.forEach((qText, idx) => {
    qCounter++;
    const qDiv = document.createElement('div');
    qDiv.className = 'question-card';
    const qName = `${sec.key}_${idx}`;
    let scaleHtml = '<div class="scale">';
    SCALE.forEach(s => {
      scaleHtml += `<label><input type="radio" name="${qName}" value="${s.v}"><span>${s.label}</span></label>`;
    });
    scaleHtml += '</div>';
    qDiv.innerHTML = `<p class="q-text">${qCounter}. ${qText} <span style="color:#a3242f">*</span></p>${scaleHtml}`;
    body.appendChild(qDiv);
  });

  sectionsContainer.appendChild(body);
});

// Highlight selected option visually
sectionsContainer.addEventListener('click', e => {
  if (e.target.tagName === 'INPUT') {
    const group = document.getElementsByName(e.target.name);
    group.forEach(inp => inp.parentElement.classList.remove('checked'));
    e.target.parentElement.classList.add('checked');
  }
});

document.getElementById('questionnaire').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const errorText = document.getElementById('errorText');

  let allAnswered = true;
  const sectionScores = [];

  SECTIONS.forEach(sec => {
    let total = 0;
    sec.questions.forEach((_, idx) => {
      const qName = `${sec.key}_${idx}`;
      const checked = document.querySelector(`input[name="${qName}"]:checked`);
      if (!checked) { allAnswered = false; }
      else { total += parseInt(checked.value, 10); }
    });
    sectionScores.push({ key: sec.key, title: sec.title, color: sec.color, total });
  });

  if (!name || !allAnswered) {
    errorText.style.display = 'block';
    window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  errorText.style.display = 'none';

  const overallTotal = sectionScores.reduce((a,b) => a + b.total, 0);
  const overallPct = Math.round((overallTotal / 300) * 100);

  document.getElementById('studentBanner').textContent = `Results for: ${name}`;
  document.getElementById('overallPct').textContent = overallPct + '%';

  const barsContainer = document.getElementById('barsContainer');
  const analysisContainer = document.getElementById('analysisContainer');
  barsContainer.innerHTML = '';
  analysisContainer.innerHTML = '';

  let strongest = sectionScores[0], weakest = sectionScores[0];

  sectionScores.forEach(s => {
    const pct = Math.round((s.total / 50) * 100);
    if (pct > Math.round((strongest.total/50)*100)) strongest = s;
    if (pct < Math.round((weakest.total/50)*100)) weakest = s;
    const b = band(pct);

    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <div class="bar-label">
        <span>${s.title} (${s.total}/50)</span>
        <span class="tag" style="background:${b.color}">${b.tag}</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${b.color}"></div></div>
    `;
    barsContainer.appendChild(row);

    const item = document.createElement('div');
    item.className = 'analysis-item';
    item.innerHTML = `<h3>${s.title} — ${pct}% (${b.tag})</h3><p>${ANALYSIS_TEXT[b.key](name)}</p>`;
    analysisContainer.appendChild(item);
  });

  const strongestPct = Math.round((strongest.total/50)*100);
  const weakestPct = Math.round((weakest.total/50)*100);

  document.getElementById('summaryBox').innerHTML = `
    <h3>Coach's Summary</h3>
    <p><strong>${name}'s</strong> standout area is <strong>${strongest.title}</strong> (${strongestPct}%), which can be leveraged as a confidence anchor while building other skills.</p>
    <p>The area most likely to benefit from focused coaching is <strong>${weakest.title}</strong> (${weakestPct}%). Brain Behaviour Academy coaches will use this report to design a personalised growth plan targeting this theme first, while reinforcing existing strengths.</p>
    <p>Overall Strength Score: <strong>${overallPct}%</strong> — this reflects a holistic snapshot across academic, intellectual, emotional, social, life, and future-readiness skills, and is a starting point for growth, not a fixed label.</p>
  `;

  document.getElementById('questionnaire').style.display = 'none';
  document.getElementById('results').style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
});

function resetAssessment(){
  document.getElementById('studentName').value = '';
  document.getElementById('questionnaire').reset();
  document.querySelectorAll('.scale label.checked').forEach(l => l.classList.remove('checked'));
  document.getElementById('errorText').style.display = 'none';
  document.getElementById('results').style.display = 'none';
  document.getElementById('questionnaire').style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
}
