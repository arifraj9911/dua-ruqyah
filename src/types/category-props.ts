export interface Dua {
  id: number;
  title: string;
  arabic: string;
  translation: string;
  reference: string;
}

export interface SubCategory {
  id: number;
  name: string;
  duas: Dua[];
}

export interface DuaCategory {
  id: number;
  title: string;
  image: string;
  subCategories: SubCategory[];
}

export interface SelectedContent {
  category?: DuaCategory;
  subCategory?: SubCategory;
  dua?: Dua;
}
