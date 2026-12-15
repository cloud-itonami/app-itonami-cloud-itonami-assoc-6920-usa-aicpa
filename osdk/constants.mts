export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6920-usa-aicpa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-69-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aicpaselfregulatoryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6920UsaAi" as const;
export const ONTOLOGY_DISPLAY_NAME = "AICPA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging, tracking, and governing self-regulatory rules, standards, and compliance obligations issued by the American Institute of Certified Public Accountants (AICPA) under ISIC 6920." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aicpa-self-regulatory-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "ComplianceObligation": "entityId",
  "MemberFirm": "entityId",
  "AuditLedgerEntry": "entityId",
  "StandardSettingBody": "entityId",
  "PeerReviewRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "verify-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "enroll-member-firm": {
    "objectType": "MemberFirm",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "initiate-peer-review": {
    "objectType": "PeerReviewRecord",
    "primaryKey": "entityId"
  },
  "deactivate-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
