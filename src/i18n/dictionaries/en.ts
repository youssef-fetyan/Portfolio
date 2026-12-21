export interface Dictionary {
  readonly skipToContent: string;
  readonly modes: {
    readonly groupLabel: string;
    readonly recruiter: string;
    readonly client: string;
  };
  readonly controls: {
    readonly switchLanguage: string;
    readonly toggleTheme: string;
    readonly openCommand: string;
  };
  readonly command: {
    readonly dialogLabel: string;
    readonly placeholder: string;
    readonly emptyState: string;
    readonly resultsOne: string;
    readonly resultsTwo: string;
    readonly resultsFew: string;
    readonly resultsMany: string;
    readonly groupProjects: string;
    readonly groupActions: string;
    readonly groupLinks: string;
    readonly actionSwitchToClient: string;
    readonly actionSwitchToRecruiter: string;
    readonly actionSwitchLang: string;
    readonly actionSwitchLangSubtitle: string;
    readonly actionSwitchToLight: string;
    readonly actionSwitchToDark: string;
    readonly actionCopyEmail: string;
    readonly hintNavigate: string;
    readonly hintSelect: string;
    readonly hintClose: string;
    readonly closeLabel: string;
  };
  readonly hero: {
    readonly tagline: string;
    readonly clientTagline: string;
    readonly recruiterRole: string;
    readonly recruiterLead: string;
    readonly recruiterAvailability: string;
    readonly clientRole: string;
    readonly clientLead: string;
    readonly scopeLabelRecruiter: string;
    readonly scopeLabelClient: string;
    readonly ledgerAriaRecruiter: string;
    readonly ledgerAriaClient: string;
    readonly ledgerHint: string;
    readonly ledgerHintMobile: string;
    readonly clientToleranceNote: string;
    readonly classOf: string;
    readonly ctaEmail: string;
    readonly ctaWhatsapp: string;
    readonly ctaDownloadCv: string;
    readonly ctaGithub: string;
    readonly ctaLinkedin: string;
    readonly ctaUpwork: string;
    readonly ctaKhamsat: string;
    readonly ctaNafezly: string;
  };
  readonly skills: {
    readonly heading: string;
  };
  readonly home: {
    readonly featuredHeading: string;
    readonly openCaseStudy: string;
    readonly viewRepository: string;
    readonly backToLedger: string;
  };
  readonly chapter: {
    readonly overviewHeading: string;
    readonly keyMetricsHeading: string;
    readonly explorerHeading: string;
    readonly architectureSummaryHeading: string;
    readonly jumpToGallery: string;
    readonly galleryHeading: string;
    readonly galleryCountSuffix: string;
    readonly showMorePlates: string;
    readonly showFewerPlates: string;
    readonly platePrefix: string;
    readonly expandPlate: string;
    readonly closeLightbox: string;
    readonly previousPlate: string;
    readonly nextPlate: string;
    readonly zoomIn: string;
    readonly zoomOut: string;
    readonly sourcePathLabel: string;
    readonly highlightsHeading: string;
    readonly verifySource: string;
    readonly stackHeading: string;
    readonly lifecycleHeading: string;
    readonly previousChapter: string;
    readonly nextChapter: string;
    readonly tocHeading: string;
    readonly flowCanvasView: string;
    readonly flowListView: string;
    readonly flowInspectorHeading: string;
    readonly flowSelectNodeHint: string;
    readonly flowConnectionsHeading: string;
    readonly flowIncoming: string;
    readonly flowOutgoing: string;
    readonly flowEdgeData: string;
    readonly flowEdgeReject: string;
    readonly flowEdgeAlert: string;
    readonly flowEdgeControl: string;
    readonly flowCategories: {
      readonly source: string;
      readonly broker: string;
      readonly processor: string;
      readonly storage: string;
      readonly orchestrator: string;
      readonly serving: string;
      readonly dlq: string;
    };
    readonly copyCode: string;
    readonly copiedCode: string;
    readonly codeLabel: string;
    readonly loadingExplorer: string;
    readonly breadcrumbLabel: string;
    readonly chapterNavLabel: string;
  };
  readonly margin: {
    readonly receiptHeading: string;
    readonly receiptEmpty: string;
    readonly contextHeading: string;
    readonly stackLabel: string;
    readonly sourceLabel: string;
    readonly formulaLabel: string;
    readonly previewHeadingRecruiter: string;
    readonly previewHeadingClient: string;
    readonly sidenoteHeading: string;
    readonly sidenoteRecruiter: string;
    readonly sidenoteClient: string;
    readonly chapterSidenoteFallback: string;
    readonly specimenExpand: string;
    readonly inspectReceipt: string;
    readonly closeReceipt: string;
  };
  readonly evidenceKinds: {
    readonly audit: string;
    readonly resume: string;
    readonly sourceFile: string;
    readonly extracted: string;
    readonly derived: string;
    readonly attested: string;
  };
  readonly services: {
    readonly heading: string;
  };
  readonly spotlight: {
    readonly recruiterLabel: string;
    readonly clientLabel: string;
    readonly expand: string;
    readonly collapse: string;
  };
  readonly credentials: {
    readonly heading: string;
  };
  readonly contact: {
    readonly heading: string;
    readonly recruiterLead: string;
    readonly clientLead: string;
    readonly emailLabel: string;
    readonly phoneLabel: string;
    readonly locationLabel: string;
    readonly copyEmail: string;
    readonly copiedEmail: string;
    readonly mailtoSubjectRecruiter: string;
    readonly mailtoSubjectClient: string;
    readonly toastEmailCopied: string;
    readonly toastCopyFailed: string;
  };
  readonly footer: {
    readonly rights: string;
    readonly github: string;
    readonly linkedin: string;
  };
  readonly notFound: {
    readonly title: string;
    readonly body: string;
    readonly backHome: string;
  };
  readonly bi: {
    readonly resetFilters: string;
    readonly scopeAll: string;
    readonly viewChart: string;
    readonly viewTable: string;
    readonly emptyState: string;
    readonly dagHeading: string;
    readonly qualityGatesHeading: string;
    readonly endpointsHeading: string;
    readonly zeroSilentDrops: string;
    readonly cohortNotObserved: string;
    readonly cohortHint: string;
    readonly cohortLabel: string;
    readonly leftCensoredTitle: string;
    readonly scatterRepeatRate: string;
    readonly scatterCustomers: string;
    readonly validLabel: string;
    readonly rejectedLabel: string;
    readonly shareOfStaged: string;
    readonly shareOfRejects: string;
    readonly tableColumnLabel: string;
    readonly tableColumnValue: string;
  };
  readonly oracle: {
    readonly tabs: {
      readonly deadlock: string;
      readonly simulator: string;
      readonly rbac: string;
    };
    readonly scenarioDeadlock: string;
    readonly scenarioBlocking: string;
    readonly play: string;
    readonly pause: string;
    readonly prevStep: string;
    readonly nextStep: string;
    readonly reset: string;
    readonly stepOf: string;
    readonly lockStates: {
      readonly idle: string;
      readonly holds: string;
      readonly waits: string;
      readonly rolledBack: string;
      readonly committed: string;
      readonly monitoring: string;
    };
    readonly waitForGraphHeading: string;
    readonly rowLocksHeading: string;
    readonly unlockedLabel: string;
    readonly waitEdgesHeading: string;
    readonly noneLabel: string;
    readonly waitsOnLabel: string;
    readonly cycleDetected: string;
    readonly noCycle: string;
    readonly proofCaptureLink: string;
    readonly simProofLink: string;
    readonly rbacProofLink: string;
    readonly simItemLabel: string;
    readonly simSupplierLabel: string;
    readonly simQuantityLabel: string;
    readonly simStockLabel: string;
    readonly simItemFallbackPrefix: string;
    readonly simSupplierFallbackPrefix: string;
    readonly simRunButton: string;
    readonly simGuardFlowHeading: string;
    readonly simSuccessHeading: string;
    readonly simErrorHeading: string;
    readonly simAuditLogHeading: string;
    readonly simStockUpdateLabel: string;
    readonly simViewSql: string;
    readonly simHideSql: string;
    readonly simNonExistentItem: string;
    readonly simNonExistentSupplier: string;
    readonly simDiscontinuedTag: string;
    readonly simPassed: string;
    readonly simFailed: string;
    readonly simSkipped: string;
    readonly rbacHeading: string;
    readonly rbacHighlightChain: string;
    readonly rbacClearHighlight: string;
    readonly rbacAdminVsGrantTitle: string;
    readonly rbacAdminVsGrantBody: string;
    readonly rbacDelegatedLabel: string;
    readonly rbacDirectLabel: string;
    readonly rbacSystemScope: string;
    readonly rbacObjectScope: string;
    readonly rbacPrincipalCol: string;
    readonly rbacPrivilegesCol: string;
    readonly rbacGrantedByLabel: string;
  };
}

export const en: Dictionary = {
  skipToContent: 'Skip to main content',
  modes: {
    groupLabel: 'Audience view',
    recruiter: 'For hiring',
    client: 'For clients',
  },
  controls: {
    switchLanguage: 'Switch to Arabic',
    toggleTheme: 'Toggle color theme',
    openCommand: 'Open command palette',
  },
  command: {
    dialogLabel: 'Command palette',
    placeholder: 'Search chapters, stack, metrics, or actions…',
    emptyState: 'No matching chapters or commands.',
    resultsOne: 'matching item',
    resultsTwo: 'matching items',
    resultsFew: 'matching items',
    resultsMany: 'matching items',
    groupProjects: 'Chapters',
    groupActions: 'Quick actions',
    groupLinks: 'Verified links',
    actionSwitchToClient: 'Switch to Client view',
    actionSwitchToRecruiter: 'Switch to Hiring view',
    actionSwitchLang: 'Switch language to Arabic',
    actionSwitchLangSubtitle: 'العربية (RTL)',
    actionSwitchToLight: 'Switch to Warm Paper (Light)',
    actionSwitchToDark: 'Switch to Ink-Lapis (Dark)',
    actionCopyEmail: 'Copy email address',
    hintNavigate: 'Navigate',
    hintSelect: 'Open',
    hintClose: 'Close',
    closeLabel: 'Close command palette',
  },
  hero: {
    tagline: 'Nothing gets dropped silently.',
    clientTagline: 'Clean data warehouses & Power BI dashboards you can trust.',
    recruiterRole: 'Data Engineer covering the complete Data Lifecycle',
    recruiterLead:
      'One engineering habit across every system — from `Kafka` and `Spark` streams and `PostgreSQL` warehouses to `Oracle` concurrency labs and `Power BI`.',
    recruiterAvailability: 'Open to Data Engineering Internships',
    clientRole: 'Power BI & Data Warehouse Specialist',
    clientLead:
      'I turn raw spreadsheets, exports, and databases into automated `SQL` warehouses and executive `Power BI` reports — so every revenue figure reconciles back to your source records.',
    scopeLabelRecruiter: 'Across the systems',
    scopeLabelClient: 'Selected client systems',
    ledgerAriaRecruiter:
      'Row reconciliation ledger: 170,078 staged invoice lines split into 165,479 valid fact rows and 4,599 audited rejects with zero silent drops',
    ledgerAriaClient:
      'Revenue reconciliation ledger: £3,302,897.96 total store sales split into £2,920,360.60 tracked customer sales and £382,537.36 guest checkout sales, verified down to £0.01',
    ledgerHint: 'Hover or tap any branch to inspect its audit rule.',
    ledgerHintMobile: 'Tap any row to inspect its audit rule.',
    clientToleranceNote: 'Reconciled to source staging within `£0.01` across `10` SQL checks.',
    classOf: 'Class of',
    ctaEmail: 'Email me',
    ctaWhatsapp: 'WhatsApp',
    ctaDownloadCv: 'Download CV',
    ctaGithub: 'GitHub',
    ctaLinkedin: 'LinkedIn',
    ctaUpwork: 'Upwork',
    ctaKhamsat: 'Khamsat',
    ctaNafezly: 'Nafezly',
  },
  skills: {
    heading: 'Verified stack by lifecycle stage',
  },
  home: {
    featuredHeading: 'Six hard problems, worked through',
    openCaseStudy: 'Read chapter',
    viewRepository: 'Code',
    backToLedger: 'Back to ledger',
  },
  chapter: {
    overviewHeading: 'Problem & architecture',
    keyMetricsHeading: 'Verified metrics',
    explorerHeading: 'Interactive architecture & verification',
    architectureSummaryHeading: 'System architecture & deliverables',
    jumpToGallery: 'Jump to specimen gallery',
    galleryHeading: 'Archival specimen gallery',
    galleryCountSuffix: 'plates',
    showMorePlates: 'Show more plates',
    showFewerPlates: 'Show fewer plates',
    platePrefix: 'Plate',
    expandPlate: 'Inspect full size',
    closeLightbox: 'Close',
    previousPlate: 'Previous plate',
    nextPlate: 'Next plate',
    zoomIn: 'Zoom 1.5×',
    zoomOut: 'Fit screen',
    sourcePathLabel: 'Source artifact',
    highlightsHeading: 'Engineering depth',
    verifySource: 'Inspect source',
    stackHeading: 'Technology stack',
    lifecycleHeading: 'Data lifecycle coverage',
    previousChapter: 'Previous chapter',
    nextChapter: 'Next chapter',
    tocHeading: 'In this chapter',
    flowCanvasView: 'Topology map',
    flowListView: 'Structured list',
    flowInspectorHeading: 'Node inspector',
    flowSelectNodeHint: 'Select any node to inspect its verified configuration and contracts.',
    flowConnectionsHeading: 'Connections',
    flowIncoming: 'From',
    flowOutgoing: 'To',
    flowEdgeData: 'Data flow',
    flowEdgeReject: 'Reject / DLQ',
    flowEdgeAlert: 'Alert stream',
    flowEdgeControl: 'Orchestration',
    flowCategories: {
      source: 'Source',
      broker: 'Broker',
      processor: 'Processor',
      storage: 'Storage',
      orchestrator: 'Orchestrator',
      serving: 'Serving',
      dlq: 'DLQ / Reject',
    },
    copyCode: 'Copy',
    copiedCode: 'Copied',
    codeLabel: 'Code',
    loadingExplorer: 'Loading interactive explorer…',
    breadcrumbLabel: 'Breadcrumb',
    chapterNavLabel: 'Chapter navigation',
  },
  margin: {
    receiptHeading: 'Audit receipt',
    receiptEmpty: 'Hover or tap any underlined figure to inspect its verified source.',
    contextHeading: 'Active project',
    stackLabel: 'Stack',
    sourceLabel: 'Source',
    formulaLabel: 'Formula',
    previewHeadingRecruiter: 'System topology',
    previewHeadingClient: 'Dashboard plate',
    sidenoteHeading: 'Method note',
    sidenoteRecruiter:
      'The retention classifier scores `58.62%` against a `59.31%` baseline — published honestly to show zero leakage and left-censoring discipline over inflated metrics.',
    sidenoteClient:
      'Every KPI shown on this portfolio reconciles to audited SQL checks or source exports — never rounded estimates or placeholder numbers.',
    chapterSidenoteFallback:
      'Every metric, node, and engineering claim in this chapter links to its verified audit quote or source brief.',
    specimenExpand: 'Open chapter',
    inspectReceipt: 'Inspect receipt',
    closeReceipt: 'Hide receipt',
  },
  evidenceKinds: {
    audit: 'Repo audit',
    resume: 'Owner brief',
    sourceFile: 'Source file',
    extracted: 'Reconciled extract',
    derived: 'Derived check',
    attested: 'Attested',
  },
  services: {
    heading: 'What I deliver',
  },
  spotlight: {
    recruiterLabel: 'Database internals',
    clientLabel: 'Database internals',
    expand: 'Show database lab',
    collapse: 'Hide',
  },
  credentials: {
    heading: 'Education & training',
  },
  contact: {
    heading: 'Contact',
    recruiterLead:
      'Reach out for data engineering roles, architecture walkthroughs, or technical reviews.',
    clientLead:
      'Have a reporting or warehouse project in mind? Share your data sources and goals to get started.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    copyEmail: 'Copy',
    copiedEmail: 'Copied',
    mailtoSubjectRecruiter: 'Data Engineering Internship Inquiry',
    mailtoSubjectClient: 'Power BI & Data Warehouse Project Inquiry',
    toastEmailCopied: 'Email copied',
    toastCopyFailed: 'Could not copy email',
  },
  footer: {
    rights: 'Youssef Fetyan Mohammed',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  notFound: {
    title: 'Page not found',
    body: 'This route does not exist.',
    backHome: 'Back to ledger',
  },
  bi: {
    resetFilters: 'Reset filters',
    scopeAll: 'All',
    viewChart: 'Chart',
    viewTable: 'View as table',
    emptyState: 'No matching rows for the current filter selection.',
    dagHeading: 'Airflow DAG orchestration',
    qualityGatesHeading: 'SQL quality assertions',
    endpointsHeading: 'Verified Flask REST endpoints',
    zeroSilentDrops: 'Zero silent drops verified',
    cohortNotObserved: 'n/a (Dec 2011 ends Dec 9)',
    cohortHint: 'Months beyond Dec 2011 are marked n/a to honor DimDate[IsObserved].',
    cohortLabel: 'Cohort',
    leftCensoredTitle: 'Left-censored Dec 2009 cohort',
    scatterRepeatRate: 'Repeat rate',
    scatterCustomers: 'Customers',
    validLabel: 'valid',
    rejectedLabel: 'rejected',
    shareOfStaged: 'of staged rows',
    shareOfRejects: 'of rejected rows',
    tableColumnLabel: 'Series / Group',
    tableColumnValue: 'Value',
  },
  oracle: {
    tabs: {
      deadlock: 'Deadlock & blocking timeline',
      simulator: 'REGISTER_SHIPMENT simulator',
      rbac: 'RBAC privilege matrix',
    },
    scenarioDeadlock: 'ORA-00060 Deadlock (2 sessions)',
    scenarioBlocking: 'SYS.V_$SESSION Blocking (3 sessions)',
    play: 'Play',
    pause: 'Pause',
    prevStep: 'Previous',
    nextStep: 'Next',
    reset: 'Reset',
    stepOf: 'Step',
    lockStates: {
      idle: 'Idle',
      holds: 'Holds lock',
      waits: 'Waiting on lock',
      rolledBack: 'Rolled back (ORA-00060)',
      committed: 'Committed / Released',
      monitoring: 'Monitoring V$SESSION',
    },
    waitForGraphHeading: 'Lock wait-for graph',
    rowLocksHeading: 'Row locks',
    unlockedLabel: 'unlocked',
    waitEdgesHeading: 'Wait edges',
    noneLabel: 'None',
    waitsOnLabel: 'waits on',
    cycleDetected: 'Cycle detected · Oracle aborts S1 with ORA-00060',
    noCycle: 'No deadlock cycle',
    proofCaptureLink: 'Inspect live SQL*Plus capture in Specimen Gallery',
    simProofLink: 'Inspect REGISTER_SHIPMENT test capture in Specimen Gallery',
    rbacProofLink: 'Inspect USER2 grant capture in Specimen Gallery',
    simItemLabel: 'ItemID',
    simSupplierLabel: 'SupplierID',
    simQuantityLabel: 'Quantity',
    simStockLabel: 'stock',
    simItemFallbackPrefix: 'Item #',
    simSupplierFallbackPrefix: 'Supplier #',
    simRunButton: 'Execute REGISTER_SHIPMENT',
    simGuardFlowHeading: 'PL/SQL validation & lock execution order',
    simSuccessHeading: 'Shipment committed atomically',
    simErrorHeading: 'Transaction aborted by PL/SQL guard',
    simAuditLogHeading: 'TRG_SHIPMENTS_AUDIT log entry',
    simStockUpdateLabel: 'Items.StockQuantity updated',
    simViewSql: 'Inspect verbatim PL/SQL',
    simHideSql: 'Hide PL/SQL',
    simNonExistentItem: '999 — Non-existent item (triggers -20003)',
    simNonExistentSupplier: '999 — Non-existent supplier (triggers -20004)',
    simDiscontinuedTag: 'Discontinued',
    simPassed: 'Passed',
    simFailed: 'Raised',
    simSkipped: 'Not reached',
    rbacHeading: 'Verified Oracle security grants',
    rbacHighlightChain: 'Highlight delegation chain',
    rbacClearHighlight: 'Clear highlight',
    rbacAdminVsGrantTitle: 'WITH ADMIN OPTION vs. WITH GRANT OPTION',
    rbacAdminVsGrantBody:
      'System privileges (`CREATE SESSION` to `USER1`) delegate via `WITH ADMIN OPTION`, where revoking from the granter does not cascade. Object privileges (`SELECT ON Items` to `USER2`) delegate via `WITH GRANT OPTION`, where revoking cascades.',
    rbacDelegatedLabel: 'Delegatable',
    rbacDirectLabel: 'Direct grant',
    rbacSystemScope: 'System / Role',
    rbacObjectScope: 'Object privilege',
    rbacPrincipalCol: 'Principal',
    rbacPrivilegesCol: 'Verified grants',
    rbacGrantedByLabel: 'Granted by',
  },
};
