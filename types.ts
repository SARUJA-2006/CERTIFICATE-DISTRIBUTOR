export interface CertificateTheme {
  name: string;
  containerClass: string; // Tailwind classes for the main background/border
  titleClass: string; // Tailwind classes for the main title (e.g., text-blue-900 font-serif)
  recipientClass: string; // Tailwind classes for the recipient name
  textClass: string; // Tailwind classes for body text
  accentColor: string; // Hex code for SVG elements
  borderPattern: 'solid' | 'double' | 'dashed' | 'ornate';
}

export interface CertificateData {
  id: string;
  recipientName: string;
  courseName: string;
  issuerName: string;
  issueDate: string;
  description: string; // Brief description of achievement
  theme: CertificateTheme;
  aiMessage?: string; // Optional AI generated congratulatory note
}

export type ViewState = 'landing' | 'dashboard' | 'view-cert';

export interface RouteParams {
  view: ViewState;
  certId?: string;
}