export interface About {
  id: number
  banner: string | File | null
  document: string | File | null
  title: string
  content: string
  certificate: string
  video: string
  aboutType: string
  time: Date | number
  isChecked?: boolean
  isActive?: boolean
}

export interface ActiveDeposit {
  id: number
  userId: number
  earnings: number
  daysRemaining: number
  symbol: string
  amount: number
  username: string
  planName: string
  walletName: string
  walletId: number
  planDuration: number
  time: Date | null
  dateCreated: Date | null
  picture: string
  referral: string
  percent: number
  fromBalance: boolean
  planCycle: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Affiliate {
  id: number
  picture: File | string | null
  name: string
  description: string
  link: string
  social: string
  reward: number
  min: number
  isChecked?: boolean
  isActive?: boolean
}

export interface Alert {
  title: string
  text: string
  display: boolean
  cancel: () => void
  continue: () => void
}

export interface ApiOneResponse {
  message: string
  data: { id: string | number } & Record<string, unknown>
}

export interface ApiResponse {
  results: unknown[]
  token: string
  message: string
  count: number
  price: number
  data: ResponseData
  user: User
}

export interface Blog {
  id: number
  banner: string | File | null
  banner1: string | File | null
  banner2: string | File | null
  banner3: string | File | null
  category: string
  employment: string
  title: string
  subtitle: string
  content: string
  writer: string
  postType: string
  time: Date | number
  comin: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Company {
  id: number
  companyAddress: string
  companyDomain: string
  companyName: string
  systemEmail: string
  phoneNumber: string
  ai: string
  normal: string
  tradeCommission: number
  activeMembers: number
  totalMembers: number
  onlineMembers: number
  dailyIncrease: number
  purchase: number
  referralPercent: number
}

export interface Email {
  id: number
  picture: string | File | null
  title: string
  name: string
  content: string
  note: string
  greetings: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Earning {
  id: number
  userId: number
  symbol: string
  amount: number
  earning: number
  username: string
  walletName: string
  walletId: number
  time: Date | null
  serverTime: Date | null
  picture: string
  isChecked?: boolean
  isActive?: boolean
}

export interface ErrorResponse {
  data?: {
    message?: string
    errors?: { [key: string]: string }
    [key: string]: unknown
  }
  status?: number
}

export interface Faq {
  id: number
  question: string
  answer: string
  category: string
  isChecked?: boolean
  isActive?: boolean
}

interface FetchApiResponseItem {
  [key: string]: unknown // Replace this with the specific fields of the item if known
}

export interface FetchApiResponse {
  message: string // Replace with the actual type
  count: number
  page_size: number
  results: FetchApiResponseItem[]
}

export interface Input {
  name: string
  value: string | number | null | File | Date | boolean
  rules: ValidationRules
  field: string
}

export interface Loan {
  id: number
  username: string
  userId: string
  isChecked?: boolean
  isActive?: boolean
  email: string
  firstName: string
  phone: string
  middleName: string
  picture: string | File
  lastName: string
  gender: string
  marritalStatus: string
  purpose: string
  amount: number
  address: string
  city: string
  country: string
  countryFlag: string
  nextKin: string
  nextKinPhone: string
  nextKinEmail: string
  IDCard: string | File
  passport: string
  status: string
  time: Date | number
  dob: Date | number
}

export interface Message {
  message: string | null
  isSuccess: boolean | null
  setMessage: (newMessage: string, isSuccess: boolean) => void
  clearMessage: () => void
}

export interface NavStateType {
  pat: string
  vNav: boolean
  fNav: boolean
  asideNav: boolean
  toggleFNav: () => void
  toggleVNav: () => void
  toggleAsideVNav: () => void
  clearFNav: () => void
  clearNav: () => void
  setPat: (text: string) => void
}

export interface News {
  _id: string
  placeId: string
  title: string
  content: string
  author: string
  publishedAt: Date | null | number
  status: string
  state: string
  level: string
  country: string
  interests: number
  comments: number
  saves: number
  likes: number
  tags: string
  continent: string
  picture: string | File | null
  video: string | File | null
  videoUrl: string
  category: string
  subtitle: string
  source: string
  isFeatured: boolean
  seoTitle: string
  seoDescription: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Notification {
  id: number
  title: string
  name: string
  content: string
  greetings: string
  time: Date | null | number
  isChecked?: boolean
  isActive?: boolean
}

export interface Option {
  index: number
  isSelected: boolean
  value: string
}

export interface Place {
  _id: string
  continent: string
  country: string
  countryCode: string
  countryFlag: string | null | File
  state: string
  area: string
  landmark: string
  zipCode: string
  countrySymbol: string
  currency: string
  currencySymbol: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Plan {
  id: number
  planName: string
  planPeriod: string
  planDuration: number
  planPercentage: number
  planMaximum: number
  planMinimum: number
  planBanner: File | string | null
  referralCommission: number
  planCycle: number
  time: number
  volume: number
  planTags: string
  planDescription: string
  isChecked?: boolean
  isActive?: boolean
}

export interface Position {
  _id: string
  level: number
  position: string
  duties: string
  region: string
  salary: number
  role: string
  isChecked?: boolean
  isActive?: boolean
}

interface ResponseData {
  map(arg0: (item: unknown) => unknown): unknown
  count: number
  user: User
  tokens: unknown
  results: unknown[]
}

export interface Review {
  id: number
  picture: File | string | null
  name: string
  username: string
  content: string
  country: string
  flag: string
  rating: number
  time: Date | number
  status: number
  isChecked?: boolean
  isActive?: boolean
}

export interface SearchResponse {
  message: string
  links: string // Replace with the actual type
  count: number
  page_size: number
  results: FetchApiResponseItem[]
}

export interface Staff {
  id: number
  name: string
  email: string
  staffType: string
  position: string
  picture: string | File | null
  quote: string
  isChecked?: boolean
  isActive?: boolean
}

// export interface Suggestion {
//   id: number;
//   tradeViews: TradeView[];
// }

export interface Sales {
  id: number
  tokenPrice: number
  tokenTime: Date | number | string
  totalTokens: number
  purchasedTokens: number
}

export interface Term {
  id: number
  title: string
  content: string
  category: string
  message: string
  isChecked?: boolean
  isActive?: boolean
}

export interface TradeView {
  id: number
  title: string
  content: string
  day: number
  timeFrom: number
  timeTo: number
  percent: number
}

export interface Transaction {
  id: number
  userId: number
  planId: number
  email: string
  symbol: string
  amount: number
  username: string
  transactionType: string
  planName: string
  walletName: string
  walletId: number
  planDuration: number
  time: Date | null
  dateCreated: Date | null
  picture: string
  referral: string
  status: number
  percent: number
  fromBalance: boolean
  planCycle: string
  isChecked?: boolean
  isActive?: boolean
}

export interface User {
  id: number
  username: string
  isChecked?: boolean
  isActive?: boolean
  email: string
  fullName: string
  phone: string
  password: string
  picture: string
  totalBalance: number
  commission: string
  referredBy: string
  address: string
  signupIp: string
  signupCountry: string
  countryFlag: string
  trackPIn: string
  suspended: string
  isFirstTime: boolean
  status: string
  dob: Date | null
  dateCreated: Date | null
}

export interface ValidationRules {
  type?: 'image' | 'audio' | 'video' | 'doc'
  blank?: boolean
  minLength?: number
  maxLength?: number
  maxSize?: number
  maxTime?: number
  zero?: boolean
}

export interface Wallet {
  id: number
  currencyId: number
  balance: number
  username: string
  walletAddress: string
  symbol: string
  walletName: string
  picture: string
  totalDeposit: number
  totalWithdrawal: number
  activeDeposit: number
  pendingWithdrawal: number
  dateCreated: Date | null
  isChecked?: boolean
  isActive?: boolean
}

export interface Currency {
  id: number
  balance: number
  name: string
  address: string
  symbol: string
  picture: File | string
  totalDeposit: number
  totalWithdrawal: number
  activeDeposit: number
  pendingWithdrawal: number
  dateCreated: Date | null
  isChecked?: boolean
  isActive?: boolean
}
