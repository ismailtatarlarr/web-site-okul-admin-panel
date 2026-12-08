import React from 'react';
import { GraduationCap } from 'lucide-react';
import type { CorporateMember } from '../data/corporateAndEducation';
import { CmsImage } from './CmsMedia';

interface TeacherSliderProps {
  members: CorporateMember[];
  title?: string;
  eyebrow?: string;
}

export const TeacherSlider: React.FC<TeacherSliderProps> = ({
  members,
  title = 'Öğretmenlerimiz',
  eyebrow = 'Eğitim Kadromuz',
}) => {
  if (members.length === 0) return null;

  // Şerit kısa kalmasın diye liste en az 12 kişiye kadar tekrarlanır, sonra iki kopya kayar.
  const repeat = Math.max(1, Math.ceil(12 / members.length));
  const row = Array.from({ length: repeat }, () => members).flat();

  return (
    <div id="ogretmenlerimiz" className="space-y-8 scroll-mt-24">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">{title}</h2>
      </div>

      <div className="overflow-hidden teacher-fade">
        <div className="flex w-max gap-5 animate-okul-teachers">
          {[...row, ...row].map((m, i) => (
            <figure key={`${m.name}-${i}`} className="w-36 sm:w-40 shrink-0 text-center">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#F1F3F5] border border-gray-200 shadow-xs">
                <CmsImage
                  src={m.image || ''}
                  fallbackSrc="/src/assets/images/kisi.svg"
                  alt={m.name}
                  className="w-full h-full object-cover object-top"
                  draggable={false}
                />
              </div>
              <figcaption className="mt-3 space-y-0.5">
                <div className="text-sm font-extrabold text-[#212529] leading-tight">{m.name}</div>
                <div className="text-xs font-semibold text-[#DA2128] leading-tight">{m.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};
