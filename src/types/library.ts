export type Language = 'bn' | 'en';

export type UserRole = 'reader' | 'admin';

export type FileFormat = 'pdf' | 'epub';

export type LicenseType =
  | 'public_domain'
  | 'author_permission'
  | 'licensed'
  | 'original_submission';

export type ComplaintStatus = 'pending' | 'reviewing' | 'resolved' | 'dismissed';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  descriptionBn: string;
  descriptionEn: string;
  icon: string;
}

export interface Author {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  bioBn: string;
  bioEn: string;
  birthYear: number | null;
  deathYear: number | null;
  periodBn: string;
  periodEn: string;
  regionBn: string;
  regionEn: string;
  photoUrl: string;
  notableWorksBn: string[];
  notableWorksEn: string[];
}

export interface Book {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  authorId: string;
  categoryId: string;
  descriptionBn: string;
  descriptionEn: string;
  publicationInfoBn: string;
  publicationInfoEn: string;
  publishYear: number | null;
  pageCount: number;
  coverUrl: string;
  fileUrl: string;
  fileFormat: FileFormat;
  licenseType: LicenseType;
  copyrightHolder: string;
  copyrightNotes: string;
  canReadOnline: boolean;
  canDownload: boolean;
  isRecommended: boolean;
  isPopular: boolean;
  viewsCount: number;
  createdAt: string;
}

export interface BookWithMeta extends Book {
  author: Author;
  category: Category;
  averageRating: number;
  ratingsCount: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  bookId: string;
  rating: number;
  comment: string;
  isFlagged: boolean;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FavouriteItem {
  id: string;
  userId: string;
  bookId: string;
  createdAt: string;
}

export interface ReadingHistoryItem {
  id: string;
  userId: string;
  bookId: string;
  currentPage: number;
  totalPages: number;
  progressPercent: number;
  epubCfi?: string;
  lastReadAt: string;
}

export interface BookmarkItem {
  id: string;
  userId: string;
  bookId: string;
  pageNumber: number;
  epubCfi?: string;
  note: string;
  createdAt: string;
}

export interface CopyrightComplaint {
  id: string;
  bookId: string | null;
  bookTitle?: string;
  reporterName: string;
  reporterEmail: string;
  reason: string;
  details: string;
  status: ComplaintStatus;
  createdAt: string;
}

export interface LibraryDatabase {
  users: Array<UserProfile & { passwordHash: string }>;
  categories: Category[];
  authors: Author[];
  books: Book[];
  favourites: FavouriteItem[];
  readingHistory: ReadingHistoryItem[];
  bookmarks: BookmarkItem[];
  reviews: Review[];
  copyrightComplaints: CopyrightComplaint[];
}
