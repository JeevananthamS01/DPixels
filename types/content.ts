export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type VideoAsset = {
  src: string;
  poster: ImageAsset;
  alt: string;
};

export type GallerySpan = "full" | "wide" | "narrow";

export type GalleryItem = ImageAsset & { span: GallerySpan };

export type Comparison = {
  before: ImageAsset;
  after: ImageAsset;
  beforeLabel: string;
  afterLabel: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  summary: string;
  hero: ImageAsset[];
  video?: VideoAsset;
  gallery: GalleryItem[];
  comparison?: Comparison;
};