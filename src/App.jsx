import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import AppLayout from './layout/AppLayout'

import SplashScreen from './screens/auth/SplashScreen'
import IntroScreen from './screens/auth/IntroScreen'
import LoginScreen from './screens/auth/LoginScreen'
import RegisterScreen from './screens/auth/RegisterScreen'
import ForgotPasswordScreen from './screens/auth/ForgotPasswordScreen'

import HomeScreen from './screens/home/HomeScreen'
import TemplatesScreen from './screens/templates/TemplatesScreen'
import FestivalScreen from './screens/festival/FestivalScreen'
import CategoriesScreen from './screens/category/CategoriesScreen'
import CategoryScreen from './screens/category/CategoryScreen'
import CustomCategoryScreen from './screens/custom/CustomCategoryScreen'
import CustomPostsScreen from './screens/custom/CustomPostsScreen'
import PosterDetailScreen from './screens/poster/PosterDetailScreen'
import EditorScreen from './screens/editor/EditorScreen'

import BusinessListScreen from './screens/business/BusinessListScreen'
import AddBusinessScreen from './screens/business/AddBusinessScreen'
import BusinessCategoryScreen from './screens/business/BusinessCategoryScreen'
import BusinessPostsScreen from './screens/business/BusinessPostsScreen'

import VCardListScreen from './screens/vcard/VCardListScreen'
import CreateVCardScreen from './screens/vcard/CreateVCardScreen'

import ProductListScreen from './screens/product/ProductListScreen'
import ProductDetailScreen from './screens/product/ProductDetailScreen'

import SubscriptionScreen from './screens/subscription/SubscriptionScreen'
import ReferralScreen from './screens/referral/ReferralScreen'

import ProfileScreen from './screens/profile/ProfileScreen'
import ProfileEditScreen from './screens/profile/ProfileEditScreen'
import ChangePasswordScreen from './screens/profile/ChangePasswordScreen'
import DeleteAccountScreen from './screens/profile/DeleteAccountScreen'

import SettingsScreen from './screens/settings/SettingsScreen'
import AboutScreen from './screens/settings/AboutScreen'
import ContactScreen from './screens/settings/ContactScreen'
import PrivacyScreen from './screens/settings/PrivacyScreen'

import ProjectsScreen from './screens/projects/ProjectsScreen'
import SearchScreen from './screens/search/SearchScreen'
import NotificationsScreen from './screens/notifications/NotificationsScreen'
import BrandKitScreen from './screens/brand-kit/BrandKitScreen'
import HelpCenterScreen from './screens/help/HelpCenterScreen'
import NewsListScreen from './screens/news/NewsListScreen'
import NewsDetailScreen from './screens/news/NewsDetailScreen'
import StoriesScreen from './screens/stories/StoriesScreen'
import VideosScreen from './screens/videos/VideosScreen'
import LanguageScreen from './screens/language/LanguageScreen'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/intro" element={<IntroScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/forgot-password" element={<ForgotPasswordScreen />} />

          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/templates" element={<TemplatesScreen />} />
            <Route path="/festivals" element={<FestivalScreen />} />
            <Route path="/festival/:id" element={<CategoryScreen />} />
            <Route path="/categories" element={<CategoriesScreen />} />
            <Route path="/category/:id" element={<CategoryScreen />} />
            <Route path="/custom" element={<CustomCategoryScreen />} />
            <Route path="/custom/:id" element={<CustomPostsScreen />} />

            <Route path="/poster/:id" element={<PosterDetailScreen />} />
            <Route path="/editor/:id" element={<EditorScreen />} />

            <Route path="/business" element={<BusinessListScreen />} />
            <Route path="/business/add" element={<AddBusinessScreen />} />
            <Route path="/business/edit/:id" element={<AddBusinessScreen />} />
            <Route path="/business-categories" element={<BusinessCategoryScreen />} />
            <Route path="/business-category/:id" element={<BusinessPostsScreen />} />

            <Route path="/vcard" element={<VCardListScreen />} />
            <Route path="/vcard/create" element={<CreateVCardScreen />} />

            <Route path="/products" element={<ProductListScreen />} />
            <Route path="/products/:id" element={<ProductDetailScreen />} />
            <Route path="/marketplace" element={<ProductListScreen />} />

            <Route path="/subscription" element={<SubscriptionScreen />} />
            <Route path="/referral" element={<ReferralScreen />} />

            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/profile/edit" element={<ProfileEditScreen />} />
            <Route path="/profile/change-password" element={<ChangePasswordScreen />} />
            <Route path="/profile/delete" element={<DeleteAccountScreen />} />

            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/about" element={<AboutScreen />} />
            <Route path="/contact" element={<ContactScreen />} />
            <Route path="/privacy" element={<PrivacyScreen />} />
            <Route path="/help" element={<HelpCenterScreen />} />

            <Route path="/projects" element={<ProjectsScreen />} />
            <Route path="/downloads" element={<Navigate to="/projects" replace />} />
            <Route path="/notifications" element={<NotificationsScreen />} />
            <Route path="/brand-kit" element={<BrandKitScreen />} />

            <Route path="/search" element={<SearchScreen />} />
            <Route path="/news" element={<NewsListScreen />} />
            <Route path="/news/:id" element={<NewsDetailScreen />} />
            <Route path="/stories" element={<StoriesScreen />} />
            <Route path="/videos" element={<VideosScreen />} />
            <Route path="/language" element={<LanguageScreen />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
