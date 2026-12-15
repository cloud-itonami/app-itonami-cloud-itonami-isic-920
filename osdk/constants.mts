export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-920-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamblingfacilityadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic920" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gambling Facility Administration & Responsible-Gambling Referral" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for ISIC 920 facility upkeep, supply logistics, shift proposals, and administrative responsible-gambling referral coordination — strictly excluding wagering, payout, AML/KYC, or c" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gambling-facility-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FacilityZone": "entityId",
  "MaintenanceTask": "entityId",
  "SupplyRequest": "entityId",
  "StaffShiftProposal": "entityId",
  "ReferralLogisticsRecord": "entityId",
  "GovernanceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-facility-maintenance": {
    "objectType": "MaintenanceTask",
    "primaryKey": "entityId"
  },
  "coordinate-responsible-gambling-referral": {
    "objectType": "ReferralLogisticsRecord",
    "primaryKey": "entityId"
  },
  "coordinate-supply-request": {
    "objectType": "SupplyRequest",
    "primaryKey": "entityId"
  },
  "schedule-staff-shift-proposal": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  },
  "record-governance-audit": {
    "objectType": "GovernanceAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
