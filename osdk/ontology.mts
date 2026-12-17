import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFacilityZone = defineObject({
  apiName: "FacilityZone",
  displayName: "Facility Zone",
  pluralDisplayName: "Facility Zones",
  description: "A physical area within the gambling facility (e.g., casino floor, back-of-house, F&B section) tracked for maintenance and supply logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    floorLevel: int(),
    isPublicAccess: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceTask = defineObject({
  apiName: "MaintenanceTask",
  displayName: "Maintenance Task",
  pluralDisplayName: "Maintenance Tasks",
  description: "A non-gaming-equipment maintenance or housekeeping task scheduled for a facility zone.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    taskCategory: str(),
    scheduledDate: ts(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyRequest = defineObject({
  apiName: "SupplyRequest",
  displayName: "Supply Request",
  pluralDisplayName: "Supply Requests",
  description: "An administrative request for non-gaming consumables such as food, beverages, or housekeeping supplies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDescription: str(),
    supplyCategory: str(),
    requestedDate: ts(),
    requestedQuantity: int(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "An administrative shift proposal for facility staff — never a gaming-license or table-assignment decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedShiftDate: ts(),
    shiftDurationHours: dbl(),
    staffRole: str(),
    isApproved: bool(),
    proposalNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralLogisticsRecord = defineObject({
  apiName: "ReferralLogisticsRecord",
  displayName: "Referral Logistics Record",
  pluralDisplayName: "Referral Logistics Records",
  description: "Administrative logistics connecting a patron to responsible-gambling support resources — never a clinical determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralTrigger: str(),
    referralDate: ts(),
    supportResourceCode: str(),
    referralStatus: str(),
    followUpScheduled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "An immutable audit ledger entry recording governance actions within the facility administration scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionIdentifier: str(),
    actorRole: str(),
    entryTimestamp: ts(),
    isCompliant: bool(),
    auditNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZoneMaintenanceTasks = defineLink({
  apiName: "zoneMaintenanceTasks",
  one: {
    object: objFacilityZone,
    metadata: {
      apiName: "maintenanceTasks",
      displayName: "maintenanceTasks",
      pluralDisplayName: "maintenanceTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceTask,
    metadata: {
      apiName: "facilityZone",
      displayName: "facilityZone",
      pluralDisplayName: "facilityZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkZoneSupplyRequests = defineLink({
  apiName: "zoneSupplyRequests",
  one: {
    object: objFacilityZone,
    metadata: {
      apiName: "supplyRequests",
      displayName: "supplyRequests",
      pluralDisplayName: "supplyRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyRequest,
    metadata: {
      apiName: "facilityZone",
      displayName: "facilityZone",
      pluralDisplayName: "facilityZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalAuditEntries = defineLink({
  apiName: "shiftProposalAuditEntries",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferralAuditEntries = defineLink({
  apiName: "referralAuditEntries",
  one: {
    object: objReferralLogisticsRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "referralRecord",
      displayName: "referralRecord",
      pluralDisplayName: "referralRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceTaskAuditEntries = defineLink({
  apiName: "maintenanceTaskAuditEntries",
  one: {
    object: objMaintenanceTask,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "maintenanceTask",
      displayName: "maintenanceTask",
      pluralDisplayName: "maintenanceTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleFacilityMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceTask,
  apiName: "schedule-facility-maintenance",
  displayName: "Schedule Facility Maintenance",
  description: "Creates a new non-gaming-equipment maintenance task (housekeeping, HVAC, general upkeep) linked to a facility zone. Excludes gaming-equipment calibration or certification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    taskCategory: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateResponsibleGamblingReferral = defineCreateObjectAction({
  objectType: objReferralLogisticsRecord,
  apiName: "coordinate-responsible-gambling-referral",
  displayName: "Coordinate Responsible-Gambling Referral",
  description: "Initiates administrative logistics connecting a patron to support resources. Triggered by patron request or independent flag. Never determines whether someone has a gambling proble",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralTrigger: reqStr(),
    referralDate: reqTs(),
    supportResourceCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyRequest = defineCreateObjectAction({
  objectType: objSupplyRequest,
  apiName: "coordinate-supply-request",
  displayName: "Coordinate Supply Request",
  description: "Submits an administrative request for non-gaming consumables (F&B, housekeeping). Excludes gaming chips, tokens, or currency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDescription: reqStr(),
    supplyCategory: reqStr(),
    requestedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStaffShiftProposal = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "schedule-staff-shift-proposal",
  displayName: "Schedule Staff Shift Proposal",
  description: "Creates an administrative shift proposal for facility staff. Excludes gaming-license or table-assignment decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedShiftDate: reqTs(),
    shiftDurationHours: reqDbl(),
    staffRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceAudit = defineCreateObjectAction({
  objectType: objGovernanceAuditEntry,
  apiName: "record-governance-audit",
  displayName: "Record Governance Audit",
  description: "Appends an immutable audit ledger entry recording a governance action within the facility administration scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionIdentifier: reqStr(),
    actorRole: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
