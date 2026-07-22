import type { Metadata } from 'next';
import FaqClient from '../../components/PageComponents/Faq/FaqClient';

export const metadata: Metadata = {
  title: 'Perguntas Frequentes',
};

export default function FaqPage() {
  return <FaqClient />;
}
