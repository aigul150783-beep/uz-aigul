import {
  COURSE_IDENTITY,
  VALUE_PILLARS,
  AUDIENCE_GROUPS,
  COURSE_MODULES,
  GRADUATING_SKILLS,
  BUSINESS_ROADMAP,
  PROMO_COPIES,
  REELS_SCRIPTS,
  MOTIVATIONAL_MESSAGES,
  LEARNING_FORMATS,
} from '../data/courseConcept';

export function buildConceptDocument(): string {
  const lines: string[] = [];

  lines.push('====================================================================');
  lines.push(COURSE_IDENTITY.fullTitle.toUpperCase());
  lines.push(`Ураан: «${COURSE_IDENTITY.mainSlogan}»`);
  lines.push('====================================================================\n');

  lines.push('1. МИССИЯ ЖАНА ИШЕНИМ ФОРМУЛАСЫ');
  lines.push(COURSE_IDENTITY.mission);
  lines.push(`Негизги ишеним: ${COURSE_IDENTITY.beliefFormula.join(' | ')}\n`);

  lines.push('2. КУРСТУН БААЛУУЛУКТАРЫ');
  VALUE_PILLARS.forEach((v) => {
    lines.push(`${v.number}. ${v.title} — ${v.description}`);
  });
  lines.push('');

  lines.push('3. МАКСАТТУУ АУДИТОРИЯГА ЖЕКЕ КАЙРЫЛУУЛАР');
  AUDIENCE_GROUPS.forEach((g) => {
    lines.push(`\n--- ${g.title} ---`);
    lines.push(g.greeting);
    g.letter.forEach((p) => lines.push(p));
    lines.push('Натыйжада эмне аласыз:');
    g.whatYouGain.forEach((item) => lines.push(`  • ${item}`));
    lines.push(`Ички тирек: «${g.affirmation}»`);
  });
  lines.push('');

  lines.push('4. ОКУУ ПРОГРАММАСЫ ЖАНА ПРАКТИКАЛЫК ЖЫЙЫНТЫКТАР');
  COURSE_MODULES.forEach((m) => {
    lines.push(`\nМодуль ${m.number}: ${m.title} (${m.duration})`);
    lines.push(m.summary);
    lines.push('Негизги сабактар:');
    m.topics.forEach((t) => lines.push(`  - ${t}`));
    lines.push(`ПРАКТИКАЛЫК ЖЫЙЫНТЫК: ${m.practicalOutcome}`);
  });
  lines.push('');

  lines.push('5. КУРС БҮТКӨНДӨГҮ ЖӨНДӨМДӨР');
  GRADUATING_SKILLS.forEach((s) => {
    lines.push(`${s.number}. ${s.title}: ${s.detail}`);
  });
  lines.push('');

  lines.push('5.1. ОНЛАЙН ЖАНА ОФЛАЙН ОКУУ ФОРМАТТАРЫ');
  LEARNING_FORMATS.forEach((fmt) => {
    lines.push(`\n${fmt.number}. ${fmt.title} (${fmt.duration})`);
    lines.push(`График: ${fmt.schedule}`);
    if (fmt.location) {
      lines.push(`Дареги: ${fmt.location.address}`);
    }
    lines.push(`Кимдер үчүн: ${fmt.bestFor}`);
    lines.push('Өзгөчөлүктөрү:');
    fmt.highlights.forEach((h) => lines.push(`  - ${h}`));
    lines.push(`Натыйжа: ${fmt.outcome}`);
  });
  lines.push('');

  lines.push('6. КОЛ ӨНӨРЧҮЛҮКТҮ КИРЕШЕ БУЛАГЫНА АЙЛАНДЫРУУ (БИЗНЕС-БАГЫТ)');
  BUSINESS_ROADMAP.forEach((b) => {
    lines.push(`${b.number}. ${b.title}`);
    lines.push(`   ${b.description}`);
    lines.push(`   Аракет: ${b.actionTip}`);
  });
  lines.push('');

  lines.push('7. ЖАРНАМАЛЫК ТЕКСТТЕР');
  PROMO_COPIES.forEach((p) => {
    lines.push(`\n[${p.channel}] — ${p.title}`);
    lines.push(p.body);
  });
  lines.push('');

  lines.push('8. INSTAGRAM ЖАНА TIKTOK ҮЧҮН 10 REELS СЦЕНАРИЙИ');
  REELS_SCRIPTS.forEach((r) => {
    lines.push(`\n#${r.id}. ${r.title} (${r.categoryLabel}, ${r.duration})`);
    lines.push(`Хук (0–3 сек): ${r.hook}`);
    lines.push(`Визуал: ${r.visual}`);
    lines.push(`Үн / Текст: ${r.voiceover}`);
    lines.push(`Чакырык (CTA): ${r.cta}`);
  });
  lines.push('');

  lines.push('9. МОТИВАЦИЯЛЫК БИЛДИРҮҮЛӨР');
  MOTIVATIONAL_MESSAGES.forEach((m, idx) => {
    lines.push(`${idx + 1}. [${m.theme}] «${m.quote}» (${m.note})`);
  });

  return lines.join('\n');
}

export function downloadConceptFile() {
  const content = buildConceptDocument();
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'uz-ayal-koncepsiya.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
