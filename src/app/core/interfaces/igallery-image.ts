export interface IGalleryImage {
  id: number;
  imageUrl: string;
  altText: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface IGalleryPage {
  pageIndex: number;
  pageSize: number;
  count: number;
  data: IGalleryImage[];
}
