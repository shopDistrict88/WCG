import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '../components/Layout'
import LandingPage from '../pages/LandingPage'
import HomePage from '../pages/HomePage'
import CompanyPage from '../pages/CompanyPage'
import VenturesPage from '../pages/VenturesPage'
import VentureDetailPage from '../pages/VentureDetailPage'
import NovaPage from '../pages/ventures/NovaPage'
import DivergentArchivePage from '../pages/ventures/DivergentArchivePage'
import CapabilitiesPage from '../pages/CapabilitiesPage'
import CurrentWorkPage from '../pages/CurrentWorkPage'
import JournalPage, { JournalArticlePage } from '../pages/JournalPage'
import ArchivePage, { ArchiveRecordPage } from '../pages/ArchivePage'
import PartnershipsPage from '../pages/PartnershipsPage'
import DirectoryPage from '../pages/DirectoryPage'
import EditorialPolicyPage from '../pages/EditorialPolicyPage'
import FounderPage from '../pages/FounderPage'
import ApplyPage from '../pages/ApplyPage'
import CareersPage from '../pages/CareersPage'
import ContactPage from '../pages/ContactPage'
import IndustriesPage from '../pages/IndustriesPage'
import LivingPage from '../pages/living/LivingPage'
import LivingStudioPage from '../pages/living/LivingStudioPage'
import LivingWorkPage from '../pages/living/LivingWorkPage'
import LivingVisionPage from '../pages/living/LivingVisionPage'
import LivingContactPage from '../pages/living/LivingContactPage'
import EntertainmentPage from '../pages/entertainment/EntertainmentPage'
import EntertainmentSystemPage from '../pages/entertainment/EntertainmentSystemPage'
import ArtistDevelopmentPage from '../pages/entertainment/ArtistDevelopmentPage'
import EntertainmentWorkPage from '../pages/entertainment/EntertainmentWorkPage'
import EntertainmentApplyPage from '../pages/entertainment/EntertainmentApplyPage'
import SportsPage from '../pages/sports/SportsPage'
import SportsFormatPage from '../pages/sports/SportsFormatPage'
import SportsEventsPage from '../pages/sports/SportsEventsPage'
import SportsAthletesPage from '../pages/sports/SportsAthletesPage'
import SportsMediaPage from '../pages/sports/SportsMediaPage'
import SportsPlatformPage from '../pages/sports/SportsPlatformPage'
import SportsPartnersPage from '../pages/sports/SportsPartnersPage'
import SportsCulturePage from '../pages/sports/SportsCulturePage'
import SportsFuturePage from '../pages/sports/SportsFuturePage'
import BuildingPage from '../pages/BuildingPage'

import AuthProviderLayout from '../os/AuthProviderLayout'
import OSLogin from '../os/OSLogin'
import OSBootstrap from '../os/OSBootstrap'
import OSEntry from '../os/OSEntry'
import Dashboard from '../os/pages/Dashboard'
import BrandDetail from '../os/pages/BrandDetail'
import BrandsHub from '../os/pages/BrandsHub'
import Projects from '../os/pages/Projects'
import Tasks from '../os/pages/Tasks'
import Campaigns from '../os/pages/Campaigns'
import Photoshoots from '../os/pages/Photoshoots'
import CreativeHub from '../os/pages/CreativeHub'
import Team from '../os/pages/Team'
import Moderation from '../os/pages/Moderation'
import IdeasHub from '../os/pages/IdeasHub'
import KnowledgeHub from '../os/pages/KnowledgeHub'
import Messages from '../os/pages/Messages'
import IntelligenceHub from '../os/pages/IntelligenceHub'
import AdminPanel from '../os/pages/AdminPanel'
import WorkspaceList from '../os/workspaces/WorkspaceList'
import WorkspaceDetail from '../os/workspaces/WorkspaceDetail'
import Workflows from '../os/pages/Workflows'
import CampaignWarRoom from '../os/pages/CampaignWarRoom'
import DropCenter from '../os/pages/DropCenter'
import Timeline from '../os/pages/Timeline'
import CreativeBattles from '../os/pages/CreativeBattles'
import MapsHub from '../os/pages/MapsHub'
import EmployeeSkillTree from '../os/pages/EmployeeSkillTree'
import RiskSystem from '../os/pages/systems/RiskSystem'
import ProductIntelligence from '../os/pages/systems/ProductIntelligence'
import QualityEthics from '../os/pages/systems/QualityEthics'
import EducationPlaybooks from '../os/pages/systems/EducationPlaybooks'
import ServicesMarketplace from '../os/pages/systems/ServicesMarketplace'
import Settings from '../os/pages/systems/Settings'
import CommandCenter from '../os/pages/operations/CommandCenter'
import Clients from '../os/pages/operations/Clients'
import Orders from '../os/pages/operations/Orders'
import Invoicing from '../os/pages/operations/Invoicing'
import Fulfillment from '../os/pages/operations/Fulfillment'
import ClientPortal from '../os/pages/portal/ClientPortal'
import FeatureDetailPage from '../os/pages/FeatureDetailPage'
import LivingHub from '../os/pages/LivingHub'
import EntertainmentHub from '../os/pages/EntertainmentHub'
import NotFoundPage from '../pages/NotFoundPage'
import SearchPage from '../pages/SearchPage'
import {
  FaqPage,
  LocationDetailPage,
  PricingPage,
  ServiceDetailPage,
  ServicesIndexPage,
  StartProjectPage,
  WorkIndexPage,
} from '../pages/growth/GrowthPage'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  {
    element: <Layout />,
    children: [
      { path: '/home', element: <HomePage /> },
      { path: '/company', element: <CompanyPage /> },
      { path: '/founder', element: <FounderPage /> },
      { path: '/ventures', element: <VenturesPage /> },
      { path: '/ventures/divergent-studios/exhibitions/nova', element: <NovaPage /> },
      { path: '/ventures/divergent-studios/archive', element: <DivergentArchivePage /> },
      { path: '/ventures/:slug', element: <VentureDetailPage /> },
      { path: '/industries', element: <IndustriesPage /> },
      { path: '/industries/sports', element: <Navigate to="/sports" replace /> },
      { path: '/industries/entertainment', element: <Navigate to="/entertainment" replace /> },
      { path: '/industries/housing', element: <Navigate to="/living" replace /> },
      { path: '/living', element: <LivingPage /> },
      { path: '/living/studio', element: <LivingStudioPage /> },
      { path: '/living/work', element: <LivingWorkPage /> },
      { path: '/living/vision', element: <LivingVisionPage /> },
      { path: '/living/contact', element: <LivingContactPage /> },
      { path: '/living/services', element: <Navigate to="/living/studio" replace /> },
      { path: '/entertainment', element: <EntertainmentPage /> },
      { path: '/entertainment/system', element: <EntertainmentSystemPage /> },
      { path: '/entertainment/artists', element: <ArtistDevelopmentPage /> },
      { path: '/entertainment/work', element: <EntertainmentWorkPage /> },
      { path: '/entertainment/apply', element: <EntertainmentApplyPage /> },
      { path: '/entertainment/verticals', element: <Navigate to="/entertainment/system" replace /> },
      { path: '/sports', element: <SportsPage /> },
      { path: '/sports/events', element: <SportsEventsPage /> },
      { path: '/sports/athletes', element: <SportsAthletesPage /> },
      { path: '/sports/media', element: <SportsMediaPage /> },
      { path: '/sports/platform', element: <SportsPlatformPage /> },
      { path: '/sports/partners', element: <SportsPartnersPage /> },
      { path: '/sports/culture', element: <SportsCulturePage /> },
      { path: '/sports/future', element: <SportsFuturePage /> },
      { path: '/sports/:slug', element: <SportsFormatPage /> },
      { path: '/building', element: <BuildingPage /> },
      { path: '/services', element: <ServicesIndexPage /> },
      { path: '/services/:slug', element: <ServiceDetailPage /> },
      { path: '/locations/:slug', element: <LocationDetailPage /> },
      { path: '/pricing', element: <PricingPage /> },
      { path: '/faq', element: <FaqPage /> },
      { path: '/work', element: <WorkIndexPage /> },
      { path: '/start-a-project', element: <StartProjectPage /> },
      { path: '/capabilities', element: <CapabilitiesPage /> },
      { path: '/current-work', element: <CurrentWorkPage /> },
      { path: '/search', element: <SearchPage /> },
      { path: '/journal', element: <JournalPage /> },
      { path: '/journal/why-wcg-is-building-a-sports-platform', element: <Navigate to="/journal/why-i-keep-coming-back-to-sports" replace /> },
      { path: '/journal/from-event-to-ecosystem', element: <Navigate to="/journal/3v3-5v5-7v7" replace /> },
      { path: '/journal/:slug', element: <JournalArticlePage /> },
      { path: '/archive', element: <ArchivePage /> },
      { path: '/archive/:slug', element: <ArchiveRecordPage /> },
      { path: '/partnerships', element: <PartnershipsPage /> },
      { path: '/directory', element: <DirectoryPage /> },
      { path: '/hq', element: <Navigate to="/home" replace /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/apply', element: <ApplyPage /> },
      { path: '/careers', element: <CareersPage /> },
      { path: '/editorial-policy', element: <EditorialPolicyPage /> },
      /* Legacy redirects */
      { path: '/about', element: <Navigate to="/company" replace /> },
      { path: '/about/founder', element: <Navigate to="/founder" replace /> },
      { path: '/projects', element: <Navigate to="/ventures" replace /> },
      { path: '/insights', element: <Navigate to="/journal" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <AuthProviderLayout />,
    children: [
      {
        path: '/os/login',
        element: <OSLogin />,
      },
      {
        path: '/os/bootstrap',
        element: <OSBootstrap />,
      },
      {
        path: '/portal',
        element: <ClientPortal />,
      },
      {
        path: '/os',
        element: <OSEntry />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'brands', element: <BrandsHub /> },
          { path: 'brands/:brandId', element: <BrandDetail /> },
          { path: 'expansion', element: <Navigate to="/os/brands?tab=expansion" replace /> },
          { path: 'evolution', element: <Navigate to="/os/brands?tab=evolution" replace /> },
          { path: 'projects', element: <Projects /> },
          { path: 'tasks', element: <Tasks /> },
          { path: 'creative', element: <CreativeHub /> },
          { path: 'vault', element: <Navigate to="/os/creative?tab=vault" replace /> },
          { path: 'campaigns', element: <Campaigns /> },
          { path: 'photoshoots', element: <Photoshoots /> },
          { path: 'team', element: <Team /> },
          { path: 'team/:userId', element: <EmployeeSkillTree /> },
          { path: 'moderation', element: <Moderation /> },
          { path: 'messages', element: <Messages /> },
          { path: 'workspaces', element: <WorkspaceList /> },
          { path: 'workspaces/:workspaceId', element: <WorkspaceDetail /> },
          { path: 'workflows', element: <Workflows /> },
          { path: 'map', element: <MapsHub /> },
          { path: 'universe', element: <Navigate to="/os/map?tab=universe" replace /> },
          { path: 'campaigns/:campaignId', element: <CampaignWarRoom /> },
          { path: 'drops', element: <DropCenter /> },
          { path: 'timeline', element: <Timeline /> },
          { path: 'battles', element: <CreativeBattles /> },
          { path: 'ideas', element: <IdeasHub /> },
          { path: 'market', element: <Navigate to="/os/ideas?tab=market" replace /> },
          { path: 'intelligence', element: <IntelligenceHub /> },
          { path: 'analytics', element: <Navigate to="/os/intelligence?tab=analytics" replace /> },
          { path: 'admin', element: <AdminPanel /> },
          { path: 'systems/ideas', element: <Navigate to="/os/ideas?tab=pipeline" replace /> },
          { path: 'systems/creative', element: <Navigate to="/os/creative?tab=decisions" replace /> },
          { path: 'systems/brand-identity', element: <Navigate to="/os/brands?tab=identity" replace /> },
          { path: 'systems/inspiration', element: <Navigate to="/os/creative?tab=inspiration" replace /> },
          { path: 'systems/notes', element: <Navigate to="/os/wiki?tab=notes" replace /> },
          { path: 'systems/vault', element: <Navigate to="/os/creative?tab=media" replace /> },
          { path: 'systems/risk', element: <RiskSystem /> },
          { path: 'systems/products', element: <ProductIntelligence /> },
          { path: 'systems/quality', element: <QualityEthics /> },
          { path: 'systems/academy', element: <EducationPlaybooks /> },
          { path: 'systems/services', element: <ServicesMarketplace /> },
          { path: 'wiki', element: <KnowledgeHub /> },
          { path: 'systems/settings', element: <Settings /> },
          { path: 'feature/:category/:featureId', element: <FeatureDetailPage /> },
          { path: 'operations', element: <CommandCenter /> },
          { path: 'operations/clients', element: <Clients /> },
          { path: 'living', element: <LivingHub /> },
          { path: 'entertainment', element: <EntertainmentHub /> },
          { path: 'operations/orders', element: <Orders /> },
          { path: 'operations/invoicing', element: <Invoicing /> },
          { path: 'operations/fulfillment', element: <Fulfillment /> },
        ],
      },
    ],
  },
])
