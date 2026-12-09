import React, { useState } from 'react';
import { ChevronDown, Clock, Mail, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react';

export interface ContactLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  mapQuery: string;
  mapUrl?: string;
  hours?: string;
}

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#212529] placeholder:text-[#ADB5BD] focus:outline-none focus:border-[#DA2128] focus:ring-4 focus:ring-[#DA2128]/10 transition';

const telHref = (phone: string) => `tel:${phone.split('/')[0].replace(/[^0-9+]/g, '')}`;

function directionsUrl(loc: ContactLocation): string {
  const url = (loc.mapUrl || '').trim();
  if (/^https?:\/\//i.test(url)) return url;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery || loc.address)}`;
}

export default function ContactSection({
  id = 'iletisim',
  locations,
  whatsappUrl,
}: {
  id?: string;
  locations: ContactLocation[];
  whatsappUrl?: string;
}) {
  const [activeId, setActiveId] = useState(locations[0]?.id);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', consent: false });
  const [sent, setSent] = useState(false);
  const loc = locations.find((l) => l.id === activeId) ?? locations[0];
  if (!loc) return null;

  const set = (k: keyof typeof form, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `Ad Soyad: ${form.name}`,
      `E-posta: ${form.email}`,
      `Telefon: ${form.phone}`,
      `Birim: ${loc.name}`,
      '',
      form.message,
    ].join('\n');
    const subject = form.subject || `Web sitesi iletişim formu - ${loc.name}`;
    window.location.href = `mailto:${loc.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(loc.mapQuery || loc.address)}&z=15&output=embed`;

  const infos = [
    { icon: MapPin, label: 'Adres', value: loc.address, href: directionsUrl(loc), external: true },
    { icon: Phone, label: 'Telefon', value: loc.phone, href: telHref(loc.phone) },
    { icon: Mail, label: 'E-posta', value: loc.email, href: `mailto:${loc.email}` },
    ...(loc.hours ? [{ icon: Clock, label: 'Çalışma saatleri', value: loc.hours, href: '' }] : []),
  ];

  return (
    <section id={id} className="py-16 lg:py-24 bg-[#F8F9FA] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full border border-[#DEE2E6] bg-white text-[10px] font-extrabold uppercase tracking-wider text-[#495057]">
            Bize Ulaşın
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#212529]">İletişim</h2>
          <p className="mt-3 text-[#DA2128] font-semibold">İletişim kanallarımız yoluyla bize ulaşın.</p>
        </div>

        {locations.length > 1 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <label htmlFor={`${id}-konum`} className="text-sm font-bold text-[#212529]">
              Konum seçin:
            </label>
            <div className="relative w-full sm:w-80">
              <select
                id={`${id}-konum`}
                value={loc.id}
                onChange={(e) => {
                  setActiveId(e.target.value);
                  setSent(false);
                }}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-full border border-[#DEE2E6] bg-white text-sm font-bold text-[#212529] focus:outline-none focus:border-[#DA2128] focus:ring-4 focus:ring-[#DA2128]/10 cursor-pointer"
              >
                {locations.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DA2128]" />
            </div>
          </div>
        )}

        <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${infos.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {infos.map(({ icon: Icon, label, value, href, external }) => {
            const inner = (
              <>
                <span className="w-12 h-12 rounded-full bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-[#DA2128]">{label}</span>
                  <span className="block mt-0.5 text-sm text-[#212529] break-words">{value}</span>
                </span>
              </>
            );
            const cls = 'flex items-center gap-4 p-5 rounded-2xl bg-white border border-[#E9ECEF]';
            return href ? (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className={`${cls} hover:border-[#DA2128] transition-colors`}
              >
                {inner}
              </a>
            ) : (
              <div key={label} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid lg:grid-cols-2 rounded-3xl overflow-hidden bg-white border border-[#E9ECEF] shadow-sm">
          <div className="p-6 sm:p-10">
            <span className="inline-block px-3 py-1 rounded-full border border-[#DEE2E6] text-[10px] font-extrabold uppercase tracking-wider text-[#495057]">
              Bize Yazın
            </span>
            <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#212529]">İletişime Geçin</h3>
            <p className="mt-2 text-sm text-[#495057]">
              Bir sorunuz veya öneriniz mi var? Formu doldurarak bize hızlıca ulaşabilirsiniz.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl bg-[#F1F9F4] border border-emerald-200 p-5 text-sm text-emerald-800">
                E-posta uygulamanız mesajınızla birlikte açıldı. Göndermeyi tamamlamak için orada "Gönder"e basın.
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="block mt-3 font-bold underline cursor-pointer"
                >
                  Forma geri dön
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="block text-xs font-bold text-[#212529] mb-1.5">
                    Ad Soyad <span className="text-[#DA2128]">*</span>
                  </span>
                  <input required className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Adınız" />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-[#212529] mb-1.5">
                    E-posta <span className="text-[#DA2128]">*</span>
                  </span>
                  <input required type="email" className={inputCls} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="E-posta adresiniz" />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-[#212529] mb-1.5">
                    Telefon <span className="text-[#DA2128]">*</span>
                  </span>
                  <input required type="tel" className={inputCls} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="Telefon numaranız" />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-[#212529] mb-1.5">Konu</span>
                  <input className={inputCls} value={form.subject} onChange={(e) => set('subject', e.target.value)} placeholder="Mesaj konusu" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-xs font-bold text-[#212529] mb-1.5">
                    Mesajınız <span className="text-[#DA2128]">*</span>
                  </span>
                  <textarea required rows={4} className={inputCls} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Mesajınızı yazın..." />
                </label>
                <label className="sm:col-span-2 flex items-start gap-3 text-xs text-[#495057] cursor-pointer">
                  <input
                    required
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#DA2128] shrink-0"
                  />
                  <span>
                    6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerimin işlenmesini onaylıyorum.{' '}
                    <span className="text-[#DA2128]">*</span>
                  </span>
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Gönder
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="relative min-h-[380px] lg:min-h-full bg-[#E9ECEF]">
            <iframe
              key={loc.id}
              title={`${loc.name} konumu`}
              src={mapSrc}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a
              href={directionsUrl(loc)}
              target="_blank"
              rel="noreferrer"
              className="absolute top-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-lg text-xs font-bold text-[#212529] hover:text-[#DA2128] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Yol tarifi al
            </a>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm flex items-center gap-3 p-4 rounded-2xl bg-white/95 backdrop-blur shadow-lg text-sm text-[#212529] hover:bg-white transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                Bizimle WhatsApp üzerinden iletişime geçebilir, sorularınızı kolayca iletebilirsiniz.
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
