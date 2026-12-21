export interface ContactInfo {
  phone: string;
  whatsapp: string;
  telegram: string;
  discord: string;
  email: string;
}

export const CONTACT: ContactInfo = {
  phone: '+44 7731 454811',
  whatsapp: 'https://wa.me/447731454811',
  telegram: 'https://t.me/+447731454811',
  discord: 'https://discord.com/invite/QyNQRYwJj3',
  email: 'cabrongato7@gmail.com'
};

export type ActivePage = 'player' | 'editor' | 'contact';

export interface PanelViewItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  ticks: string[];
}

export interface EditorPaneItem {
  index: number;
  label: string;
  title: string;
  desc: string;
  ticks: string[];
  image: string;
}
