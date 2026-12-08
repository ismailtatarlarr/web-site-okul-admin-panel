import { CONTACT_EMAIL } from '../data/schoolData';

// Basvuru, sunucu olmadan e-posta uygulamasi uzerinden iletilir.
export const HR_TARGET_EMAIL = CONTACT_EMAIL;

export interface SubmitHrApplicationInput {
  fullName: string;
  birthOrTc: string;
  phone: string;
  email: string;
  position: string;
  branch: string;
  campus: string;
  coverLetter: string;
  cvFile?: File | null;
}

export interface SubmitHrApplicationResult {
  id: string;
  emailed: boolean;
  emailTarget: string;
}

export async function submitHrApplication(
  input: SubmitHrApplicationInput
): Promise<SubmitHrApplicationResult> {
  const fullName = input.fullName.trim().slice(0, 120);
  const phone = input.phone.trim().slice(0, 40);
  const email = input.email.trim().slice(0, 160);
  const position = input.position.trim().slice(0, 120);
  const branch = input.branch.trim().slice(0, 120);
  const campus = input.campus.trim().slice(0, 160);
  const coverLetter = input.coverLetter.trim().slice(0, 3000);

  if (fullName.length < 2) throw new Error('Lütfen adınızı ve soyadınızı giriniz.');
  if (phone.length < 5) throw new Error('Lütfen geçerli bir telefon numarası giriniz.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Lütfen geçerli bir e-posta adresi giriniz.');
  }

  const body = [
    `Ad Soyad: ${fullName}`,
    `Telefon: ${phone}`,
    `E-posta: ${email}`,
    `Pozisyon: ${position}`,
    `Branş: ${branch}`,
    `Kampüs: ${campus}`,
    '',
    coverLetter,
    '',
    input.cvFile ? `(CV dosyasını bu e-postaya ekleyiniz: ${input.cvFile.name})` : '',
  ].join('\n');

  const href = `mailto:${HR_TARGET_EMAIL}?subject=${encodeURIComponent(
    `İş Başvurusu - ${fullName}`
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = href;

  return { id: `ik-${Date.now()}`, emailed: true, emailTarget: HR_TARGET_EMAIL };
}
