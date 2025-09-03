// FIX: Added Page type export to be used across components.
export type Page = 'dashboard' | 'leads' | 'sources' | 'contacts' | 'activities' | 'campaigns' | 'marketPlanning' | 'reports' | 'admin' | 'marketIntel' | 'territory';

export enum LeadStatus {
  NewReferral = 'New Referral',
  PendingApproval = 'Pending Approval',
  Approved = 'Approved',
  Denied = 'Denied',
  Admitted = 'Admitted',
}

export enum PriorityLevel {
  A = 'A (2-3 weeks)',
  B = 'B (3-6 weeks)',
  C = 'C (6-9 weeks)',
}

export enum Strategy {
  New = 'New',
  Maintain = 'Maintain',
  Grow = 'Grow',
  Reassess = 'Reassess',
}

export enum ActivityType {
    Call = 'Call',
    Email = 'Email',
    Meeting = 'Meeting',
    Event = 'Event',
    FollowUp = 'Follow-up',
    InService = 'In-service',
}

export enum ActivityStatus {
    Pending = 'Pending',
    Completed = 'Completed',
}

export enum ActivityPriority {
    High = 'High',
    Medium = 'Medium',
    Low = 'Low',
}

export enum UserRole {
  Admin = 'Admin',
  Liaison = 'Liaison',
  Intake = 'Intake',
  ViewOnly = 'View Only',
}

export enum NotificationType {
  OverdueTask = 'Overdue Task',
  NewTaskAssigned = 'New Task Assigned',
  NewLeadAssigned = 'New Lead Assigned',
  ReferralAnomaly = 'Referral Anomaly',
  LeadMention = 'Lead Mention',
}

export enum DischargeDestination {
    Home = 'Home',
    HomeHealth = 'Home Health',
    SkilledNursing = 'Skilled Nursing Facility',
    Hospice = 'Hospice',
    Rehab = 'Inpatient Rehab',
    Other = 'Other',
}

export enum RecurrenceFrequency {
    Daily = 'Daily',
    Weekly = 'Weekly',
    Monthly = 'Monthly',
    Quarterly = 'Quarterly',
    Yearly = 'Yearly',
}

export enum CampaignStatus {
    Draft = 'Draft',
    Sent = 'Sent',
}

export enum PlanType {
    Weekly = 'Weekly',
    Monthly = 'Monthly',
    Quarterly = 'Quarterly',
}

export enum PlanStatus {
    Active = 'Active',
    Completed = 'Completed',
    Finalized = 'Finalized', // Report Generated
}

export enum CoachingActivityType {
    Training = 'Training Session',
    RideAlong = 'Ride Along',
    PerformanceReview = 'Performance Review',
    Custom = 'Custom',
}

export enum TerritoryType {
    ZipCode = 'zipCode',
    Account = 'account',
}


export interface NotificationPreferences {
  overdueTask: { inApp: boolean; email: boolean; sms: boolean };
  newTaskAssigned: { inApp: boolean; email: boolean; sms: boolean };
  newLeadAssigned: { inApp: boolean; email: boolean; sms: boolean };
  leadMention: { inApp: boolean; email: boolean; sms: boolean };
}

export interface Facility {
  id: string;
  name: string;
  address: string;
  phone: string;
  liaisonId: string;
}

export interface User {
  id:string;
  name: string;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  notificationPreferences: NotificationPreferences;
  avatarUrl: string;
  status: 'active' | 'inactive';
  accessibleFacilityIds?: string[];
  password?: string;
  forcePasswordChange?: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  timestamp: string;
  relatedItemId?: string;
}

export interface ActionLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  targetType: 'lead' | 'account' | 'contact' | 'activity' | 'user' | 'facility' | 'campaign' | 'contactList' | 'marketPlan' | 'coachingActivity' | 'spendingLimit' | 'payerCategory' | 'payerSource' | 'performanceTargets' | 'territory' | 'intakeAssignmentRule' | 'leadWorkflowItem';
  targetId: string;
  targetName: string;
  details: string;
}

export interface Activity {
  id: string;
  type: 'Call' | 'Email' | 'Meeting' | 'Event';
  notes: string;
  date: string;
}

export interface RecurrenceRule {
    frequency: RecurrenceFrequency;
    interval: number;
    endDate?: string;
}

export interface SalesActivity {
    id: string;
    contactId?: string;
    accountId?: string;
    activityType: ActivityType;
    dueDate: string;
    dueTime: string;
    priority: ActivityPriority;
    status: ActivityStatus;
    notes: string;
    // FIX: Add createdDate and createdBy to match other data models
    createdDate?: string;
    createdBy?: string;
    lastModifiedDate?: string;
    lastModifiedBy?: string;
    liaisonId?: string;
    isAiGenerated?: boolean;
    recurrence?: RecurrenceRule;
    marketPlanId?: string;
    planActionItemId?: string;
    // New fields for coaching integration
    isCoachingActivity?: boolean;
    coachingActivityId?: string;
    coachingActivityType?: CoachingActivityType;
    managerId?: string;
    // GME Spending
    isGme?: boolean;
    marketingDollarsSpent?: number;
    // New fields for completion and follow-up
    completionNotes?: string;
    originalActivityId?: string;
}

export interface CoachingActivity {
    id: string;
    type: CoachingActivityType;
    liaisonId: string;
    managerId: string;
    dueDate: string;
    status: ActivityStatus;
    plan: string;
    expectedOutcome: string;
    outcomeNotes?: string;
    rating?: number; // 1-5
}

export interface Contact {
  id: string;
  name: string;
  accountId?: string;
  title: string;
  professionalDesignation: string;
  specialty: string;
  npi: string;
  priority: PriorityLevel;
  strategy: Strategy;
  lastContactDate: string;
  email: string;
  phone: string;
  cellPhone?: string;
  activities: Activity[];
  liaison: string;
  status: 'active' | 'inactive';
  createdDate: string;
  lastModifiedDate: string;
  createdBy: string;
  lastModifiedBy: string;
  notes?: string;
  isAiGenerated?: boolean;
}

export interface Account {
  id: string;
  name: string;
  type: 'Hospital' | 'Clinic' | 'Physician Practice' | 'Nursing Home' | 'Assisted Living';
  parentId?: string;
  address: string;
  liaison: string;
  status: 'active' | 'inactive';
  createdDate: string;
  lastModifiedDate: string;
  createdBy: string;
  lastModifiedBy: string;
  priority?: PriorityLevel;
  strategy?: Strategy;
  notes?: string;
  facilityId?: string;
  npi?: string;
  isAiGenerated?: boolean;
  phone?: string;
  cellPhone?: string;
  email?: string;
  location?: { lat: number; lng: number };
}

export interface LeadWorkflowItem {
  id: string;
  name: string;
  order: number;
}

export interface Communication {
  id: string;
  userId: string;
  timestamp: string;
  message: string;
}

export interface Lead {
  id: string;
  leadNumber: string;
  patientName: string;
  patientDob: string;
  referralSourceId: string; // Account ID
  referringContactId: string; // Contact ID
  serviceNeeded: string;
  status: LeadStatus;
  createdDate: string;
  liaison?: string;
  liaisonId?: string;
  assignedFacilityId?: string; // Facility ID
  lastModifiedDate?: string;
  lastModifiedBy?: string;
  isReadmission: boolean;
  payerCategoryId?: string;
  payerSourceId?: string;
  aiScore?: number;
  aiJustification?: string;
  intakeUserId?: string;
  expectedAdmissionDate?: string;
  workflowStatus?: string;
  workflow?: {
    [workflowItemId: string]: {
      timestamp: string;
      userId: string;
    }
  };
  communications?: Communication[];
}

export interface DischargeData {
    id: string;
    patientId: string;
    isReadmission: boolean;
    admissionDate: string;
    dischargeDate: string;
    lengthOfStay: number;
    acuteProviderId: string; // Links to Account ID
    acuteProviderName: string;
    attendingPhysicianId: string;
    attendingPhysicianName: string;
    drgCode: string;
    drgDescription: string;
    patientZipCode: string;
    payer: string;
    dischargeDestination: DischargeDestination;
    postAcuteProviderId?: string; // Links to Account ID
    postAcuteProviderName?: string;
}

export interface SavedMarket {
  id: string;
  name: string;
  zipCodes: string[];
}

export interface AiSuggestedAction {
    description: string;
}

export interface AiOpportunity {
    title: string;
    description: string;
    potentialTarget: {
        name: string;
        type: 'Hospital' | 'Physician Practice' | 'Clinic';
        isExisting: boolean;
    };
    suggestedActions: AiSuggestedAction[];
}

export interface ContactList {
    id: string;
    name: string;
    contactIds: string[];
    createdDate: string;
    lastModifiedDate: string;
}

export interface EmailCampaign {
    id: string;
    name: string;
    subject: string;
    body: string;
    status: CampaignStatus;
    targetListIds: string[];
    createdDate: string;
    sentDate?: string;
}

export interface PlanActionItem {
    id: string;
    description: string;
    completed: boolean;
    targetType: 'account' | 'contact' | 'new';
    targetId?: string; 
    targetName: string; 
    newTargetType?: 'Hospital' | 'Clinic' | 'Physician Practice' | 'Nursing Home' | 'Assisted Living' | 'Contact';
    referralGoal?: number;
    admissionGoal?: number;
    actualReferrals?: number;
    actualAdmissions?: number;
}

export interface MarketPlan {
    id: string;
    name: string;
    liaisonId: string;
    planType: PlanType;
    status: PlanStatus;
    startDate: string;
    endDate: string;
    actionItems: PlanActionItem[];
}

export interface PerformanceTargets {
    id: string;
    userId: string;
    periodName: string;
    periodStartDate: string;
    periodEndDate: string;
    referralsTarget: number;
    admissionsTarget: number;
    newOnly: boolean;
    completedActivitiesTarget: number;
    completedPlansTarget: number;
    scheduledInServicesTarget: number;
    completedInServicesTarget: number;
    recurrence?: RecurrenceRule;
}

export interface LiaisonPerformanceMetrics {
  liaisonId: string;
  liaisonName: string;
  totalLeads: number;
  totalAdmissions: number;
  conversionRate: number;
  goalCompletion: {
    referral: { goal: number; actual: number; rate: number };
    admission: { goal: number; actual: number; rate: number };
  };
  activityPerformance: {
    completed: number;
    pending: number;
    completionRate: number;
  };
  aiRating?: number;
  aiJustification?: string;
  referralTargetRate?: number;
  admissionTargetRate?: number;
  activityTargetRate?: number;
  planTargetRate?: number;
  completedInServiceTargetRate?: number;
}

export interface SpendingLimits {
  monthly: number;
  quarterly: number;
  yearly: number;
}

export interface PayerCategory {
  id: string;
  name: string;
}

export interface PayerSource {
  id: string;
  name: string;
  categoryId: string;
}

export interface PreCallPlan {
    contactSummary: string;
    accountSummary: string;
    recentActivitySummary: string[];
    referralHistorySummary: string;
    talkingPoints: string[];
}

export interface Anomaly {
    id: string;
    title: string;
    description: string;
    severity: 'High' | 'Medium' | 'Low';
    relatedEntityType: 'account' | 'contact' | 'drg';
    relatedEntityId: string;
    relatedEntityName: string;
    timestamp: string;
    isAcknowledged: boolean;
}

export interface Territory {
    id: string;
    name: string;
    liaisonId: string;
    type: TerritoryType;
    zipCodes?: string[];
    accountIds?: string[];
    boundaries?: { lat: number; lng: number }[][];
}

export interface IntakeAssignmentRule {
  id: string;
  type: 'liaison' | 'facility';
  targetId: string; // liaisonId or facilityId
  intakeUserId: string;
}