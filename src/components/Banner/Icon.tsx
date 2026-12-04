import { Banknote, CircleCheck, Info, ShoppingBag } from 'lucide-react';
import type { BannerIconName, IconProps } from '@/constants/Banner';

const icons: Record<BannerIconName, typeof Info> = {
  donate: Banknote,
  shop: ShoppingBag,
  story: CircleCheck,
  info: Info,
};

export const PromoIcon = ({ name }: IconProps) => {
  const Icon = icons[name];
  return <Icon className="h-5 w-5" aria-hidden="true" />;
};
