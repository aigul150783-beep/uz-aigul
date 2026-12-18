import { useState, useEffect, FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { AUDIENCE_GROUPS } from '../data/courseConcept';

export type EnrollmentFormat = 'online' | 'offline' | 'family';

interface EnrollmentModalProps {
  isOpen: boolean;
  defaultFormat?: EnrollmentFormat;
  onClose: () => void;
}

const FORMAT_LABELS: Record<EnrollmentFormat, string> = {
  online: 'Онлайн формат («Үйдөгү уюттуу өнөркана»)',
  offline: 'Офлайн формат («Жандуу устакана»)',
  family: '«Эне жана кыз» жуптук форматы',
};

export function EnrollmentModal({
  isOpen,
  defaultFormat = 'online',
  onClose,
}: EnrollmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [group, setGroup] = useState(AUDIENCE_GROUPS[0].id);
  const [format, setFormat] = useState<EnrollmentFormat>(defaultFormat);
  const [goal, setGoal] = useState('Өзүм үчүн үйрөнүп, киреше тапкым келет');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormat(defaultFormat);
    }
  }, [isOpen, defaultFormat]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Сураныч, аты-жөнүңүздү толук жазыңыз.');
      return;
    }

    const phoneOrEmailValid =
      /^(\+?\d[\d\s-]{7,15})$/.test(trimmedContact) ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    if (!phoneOrEmailValid) {
      setError('WhatsApp номериңизди (мисалы, +996 700 000 000) же электрондук почтаңызды туура жазыңыз.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-6 md:p-8 shadow-xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Терезени жабуу"
          className="absolute right-4 top-4 rounded-lg p-2 text-[#57534E] transition-colors hover:bg-[#EFEAE0] hover:text-[#1C1917]"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-medium text-[#8C2D2D]">
              «Уз аял» мектеби · Алгачкы кадам
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]"
            >
              Курска алдын ала жазылуу
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Кайсы топто болбоңуз, 13 жаштан баштап бардык айымдарга эшик ачык. Өзүңүзгө ыңгайлуу окуу форматын тандап, окуу графигин алыңыз.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="enroll-format" className="block text-xs font-medium text-[#1C1917]">
                  Окуу форматы
                </label>
                <select
                  id="enroll-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as EnrollmentFormat)}
                  className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
                >
                  <option value="online">{FORMAT_LABELS.online}</option>
                  <option value="offline">{FORMAT_LABELS.offline}</option>
                  <option value="family">{FORMAT_LABELS.family}</option>
                </select>
                {(format === 'offline' || format === 'family') && (
                  <p className="mt-1.5 text-xs text-[#8C2D2D]">
                    Офлайн студиянын дареги: Бишкек ш., мкр. Джал-23, д. 15
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enroll-name" className="block text-xs font-medium text-[#1C1917]">
                  Аты-жөнүңүз
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Мисалы: Айгүл Сатыбалдиева"
                  className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#8C2D2D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enroll-contact" className="block text-xs font-medium text-[#1C1917]">
                  WhatsApp номериңиз же почтаңыз
                </label>
                <input
                  id="enroll-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+996 700 123 456 же email@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#8C2D2D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enroll-group" className="block text-xs font-medium text-[#1C1917]">
                  Сизге жакын багыт
                </label>
                <select
                  id="enroll-group"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
                >
                  {AUDIENCE_GROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="enroll-goal" className="block text-xs font-medium text-[#1C1917]">
                  Максатыңыз
                </label>
                <select
                  id="enroll-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#8C2D2D] focus:outline-none"
                >
                  <option value="Өзүм үчүн үйрөнүп, киреше тапкым келет">
                    Өзүм үчүн үйрөнүп, киреше тапкым келет
                  </option>
                  <option value="Кызым / апам менен бирге катышкым келет">
                    Кызым / апам менен бирге катышкым келет
                  </option>
                  <option value="Жан дүйнө эс алуусу жана чыгармачылык үчүн">
                    Жан дүйнө эс алуусу жана чыгармачылык үчүн
                  </option>
                  <option value="Жеке бренд ачып, буйрутма менен иштегим келет">
                    Жеке бренд ачып, буйрутма менен иштегим келет
                  </option>
                </select>
              </div>

              {error && (
                <p role="alert" className="rounded-lg border border-[#8C2D2D]/30 bg-[#8C2D2D]/5 px-3.5 py-2.5 text-xs text-[#8C2D2D]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#57534E] transition-colors hover:text-[#1C1917]"
                >
                  Артка кайтуу
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#8C2D2D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#732222] whitespace-nowrap shrink-0"
                >
                  Өтүнмөнү жөнөтүү
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#8C2D2D]" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-3xl font-semibold text-[#1C1917]">
              Куш келиңиз, {fullName}!
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
              Өтүнмөңүз кабыл алынды. <span className="font-medium text-[#1C1917]">{FORMAT_LABELS[format]}</span> боюнча графиги жана «{AUDIENCE_GROUPS.find((g) => g.id === group)?.label}» багытындагы киришүү маалыматы <span className="font-medium text-[#1C1917]">{contact}</span> дарегине даярдалды.
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#8C2D2D]">
              «Колуң менен өнөр жаратып, жүрөгүң менен мурас калтыр!»
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-lg bg-[#1C1917] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#292524]"
            >
              Жабуу
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
