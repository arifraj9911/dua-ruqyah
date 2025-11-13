export type Dua = {
  id: number;
  title: string;
  arabic: string;
  translation: string;
  reference: string;
};

export type SubCategory = {
  id: number;
  name: string;
  duas: Dua[];
};

export type DuaCategory = {
  id: number;
  title: string;
  image: string;
  subCategories: SubCategory[];
};
