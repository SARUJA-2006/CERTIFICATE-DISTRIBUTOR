import { CertificateData } from "../types";

const STORAGE_KEY = "certify_ai_certificates";

export const saveCertificate = (cert: CertificateData): void => {
  const existing = getCertificates();
  const updated = [cert, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getCertificates = (): CertificateData[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getCertificateById = (id: string): CertificateData | undefined => {
  const certs = getCertificates();
  return certs.find((c) => c.id === id);
};

export const deleteCertificate = (id: string): void => {
  const existing = getCertificates();
  const updated = existing.filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};