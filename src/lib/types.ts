export type Variant = {
  label: string;
  price: number;
};

export type MenuItem = {
  name: string;
  price?: number | null;
  desc?: string;
  variants?: Variant[];
  featured?: boolean;
  image?: string;
};

export type Category = {
  id: string;
  name: string;
  emoji: string;
  photo?: string;
  items: MenuItem[];
};

export type Menu = {
  currency: string;
  note?: string;
  categories: Category[];
};

export type Config = {
  name: string;
  tagline: string;
  slogan: string;
  established: number;
  currency: string;
  contacts: {
    phone: string;
    phoneRaw: string;
    whatsapp: string;
    instagram: string;
    instagramUrl: string;
    address: string;
    addressNote?: string;
    mapUrl: string;
    hours: string;
    hoursNote?: string;
  };
};
