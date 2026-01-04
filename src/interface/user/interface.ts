export interface Account {
  _id: string;
  username: string;
  displayName: string;
  description: string;
  media: string;
  picture: string;
  followers: number;
  posts: number;
  following: number;
  verification: number;
  replies: number;
  isVerified: boolean;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface Alert {
  title: string;
  text: string;
  display: boolean;
  cancel: () => void;
  continue: () => void;
}

export interface ApiOneResponse {
  message: string;
  data: { id: string | number } & Record<string, unknown>;
}

export interface ApiResponse {
  results: unknown[];
  token: string;
  message: string;
  count: number;
  data: ResponseData;
  user: User;
}

export interface Bank {
  id: number;
  name: string;
  country: string;
  username: string;
  countryFlag: string;
  continent: string;
  state: string;
  stateId: number;
  ceo: string;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface Company {
  _id: string;
  name: string;
  domain: string;
  email: string;
  phone: string;
  headquaters: string;
}

export interface Email {
  _id: string;
  picture: string | File | null;
  title: string;
  name: string;
  content: string;
  note: string;
  greetings: string;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface ErrorResponse {
  data?: {
    message?: string;
    errors?: { [key: string]: string };
    [key: string]: unknown;
  };
  status?: number;
}

interface FetchApiResponseItem {
  [key: string]: unknown; // Replace this with the specific fields of the item if known
}

export interface FetchApiResponse {
  message: string; // Replace with the actual type
  count: number;
  page_size: number;
  results: FetchApiResponseItem[];
}

export interface Input {
  name: string;
  value: string | number | null | File | Date | boolean;
  rules: ValidationRules;
  field: string;
}

export interface Message {
  message: string | null;
  isSuccess: boolean | null;
  setMessage: (newMessage: string, isSuccess: boolean) => void;
  clearMessage: () => void;
}

export interface NavStateType {
  vNav: boolean;
  asideNav: boolean;
  toggleVNav: () => void;
  toggleAsideVNav: () => void;
  clearNav: () => void;
}

export interface News {
  _id: string;
  placeId: string;
  title: string;
  content: string;
  author: string;
  publishedAt: Date | null | number;
  status: string;
  state: string;
  level: string;
  country: string;
  interests: number;
  comments: number;
  saves: number;
  likes: number;
  tags: string;
  continent: string;
  picture: string | File | null;
  video: string | File | null;
  videoUrl: string;
  category: string;
  subtitle: string;
  source: string;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface Notification {
  _id: string;
  title: string;
  name: string;
  content: string;
  greetings: string;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface Place {
  _id: string;
  continent: string;
  country: string;
  countryCode: string;
  countryFlag: string | null | File;
  state: string;
  area: string;
  landmark: string;
  zipCode: string;
  countrySymbol: string;
  currency: string;
  currencySymbol: string;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface Referral {
  id: number;
  username: string;
  referralUsername: string;
  amount: number;
  commission: number;
  time: Date | number;
  isChecked?: boolean;
  isActive?: boolean;
}

interface ResponseData {
  map(arg0: (item: unknown) => unknown): unknown;
  count: number;
  user: User;
  tokens: unknown;
  results: unknown[];
}

export interface SearchResponse {
  message: string;
  links: string; // Replace with the actual type
  count: number;
  page_size: number;
  results: FetchApiResponseItem[];
}

export interface Trade {
  id: number;
  username: string;
  type: "buy";
  symbol: string;
  wallet: string;
  walletId: number;
  walletSymbol: string;
  amount: number;
  closePrice: number;
  closeTime: number;
  profit: number;
  tp: number;
  sl: number;
  tpAmount: number;
  slAmount: number;
  lotSize: number;
  entry: number;
  time: Date | number;
  isChecked?: boolean;
  isActive?: boolean;
}

export interface User {
  id: number;
  username: string;
  isChecked?: boolean;
  isActive?: boolean;
  email: string;
  fullName: string;
  phone: string;
  password: string;
  picture: string;
  totalBalance: number;
  commission: string;
  referredBy: string;
  address: string;
  signupIp: string;
  signupCountry: string;
  countryFlag: string;
  trackPIn: string;
  suspended: string;
  isFirstTime: boolean;
  status: string;
  dob: Date | null;
  dateCreated: Date | null;
}

export interface ValidationRules {
  type?: "image" | "audio" | "video" | "doc";
  blank?: boolean;
  minLength?: number;
  maxLength?: number;
  maxSize?: number;
  maxTime?: number;
  zero?: boolean;
}
