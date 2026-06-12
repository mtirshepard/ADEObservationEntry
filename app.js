(function () {
  const STORAGE_KEY = "adeTeachstoneFacilityPoc:v3";
  const app = document.getElementById("app");

  const mainNav = [
    { id: "entry", label: "Observation Entry", icon: "clipboard-pen-line" },
    { id: "approval", label: "Approval Queue", icon: "list-checks" },
    { id: "facility", label: "Facility Management", icon: "building-2" },
    { id: "admin", label: "Admin", icon: "settings" }
  ];

  const adminTabs = [
    { id: "planning", label: "Planning", icon: "calendar-days" },
    { id: "users", label: "Users", icon: "users" },
    { id: "roles", label: "Roles", icon: "shield-check" }
  ];

  const futureTabs = {
    entry: ["Observation Setup", "Cycle Entry", "Attachments", "Submission"],
    approval: ["Review Queue", "Returned Items", "Approved"]
  };

  const observationTemplates = [
    {
      id: "infant-toddler",
      label: "Infant-Toddler Template",
      href: "file:///C:/Users/rshepard/Downloads/Infant-Toddler.pdf"
    },
    {
      id: "pre-k-3rd",
      label: "Pre-K-3rd Template",
      href: "file:///C:/Users/rshepard/Downloads/PreK-3RD.pdf"
    }
  ];

  const seedFacilities = [
    {
      id: "fac-10017",
      elsFacilityId: "ELS-FAC-10017",
      licenseNumber: "AR-CC-10017",
      name: "Little Rock Early Learning Center",
      provider: "Little Rock Childcare Services",
      site: "Downtown Campus",
      localLead: "City of Little Rock",
      county: "Pulaski",
      status: "Active",
      acceptsVouchers: true,
      capacity: 128,
      address: "1200 Center Street, Little Rock, AR",
      lastObservation: "2026-04-22",
      lastSyncedAt: "2026-06-03T14:10:00",
      localStatus: "Verified",
      stewardNote: "Facility hierarchy matches latest ELS extract.",
      crosswalkId: "ADE-OEC-10017",
      classrooms: [
        { id: "cls-10017-01", elsClassroomId: "ELS-CLS-88001", name: "Infant A", ageGroup: "Infant", capacity: 12, educatorCount: 3, active: true, lastObservation: "2026-03-12" },
        { id: "cls-10017-02", elsClassroomId: "ELS-CLS-88002", name: "Toddler B", ageGroup: "Toddler", capacity: 16, educatorCount: 3, active: true, lastObservation: "2026-04-22" },
        { id: "cls-10017-03", elsClassroomId: "ELS-CLS-88003", name: "Pre-K Blue", ageGroup: "Pre-K", capacity: 20, educatorCount: 2, active: true, lastObservation: "2026-01-18" },
        { id: "cls-10017-04", elsClassroomId: "ELS-CLS-88004", name: "Pre-K Gold", ageGroup: "Pre-K", capacity: 20, educatorCount: 2, active: true, lastObservation: "" },
        { id: "cls-10017-05", elsClassroomId: "ELS-CLS-88005", name: "K-2 Bridge", ageGroup: "K-2", capacity: 24, educatorCount: 2, active: true, lastObservation: "2025-11-07" }
      ]
    },
    {
      id: "fac-10280",
      elsFacilityId: "ELS-FAC-10280",
      licenseNumber: "AR-CC-10280",
      name: "Hot Springs Child Care Center",
      provider: "First Steps Learning Group",
      site: "Hawthorne Springs Site",
      localLead: "National Park",
      county: "Garland",
      status: "Active",
      acceptsVouchers: true,
      capacity: 86,
      address: "44 Lakeside Drive, Hot Springs, AR",
      lastObservation: "2026-02-28",
      lastSyncedAt: "2026-06-03T14:10:00",
      localStatus: "Needs Review",
      stewardNote: "One classroom came through without an age group.",
      crosswalkId: "",
      classrooms: [
        { id: "cls-10280-01", elsClassroomId: "ELS-CLS-88120", name: "Toddler 1", ageGroup: "Toddler", capacity: 14, educatorCount: 2, active: true, lastObservation: "2026-02-28" },
        { id: "cls-10280-02", elsClassroomId: "ELS-CLS-88121", name: "Toddler 2", ageGroup: "", capacity: 14, educatorCount: 2, active: true, lastObservation: "" },
        { id: "cls-10280-03", elsClassroomId: "ELS-CLS-88122", name: "Pre-K Pines", ageGroup: "Pre-K", capacity: 18, educatorCount: 2, active: true, lastObservation: "2025-10-14" }
      ]
    },
    {
      id: "fac-10745",
      elsFacilityId: "ELS-FAC-10745",
      licenseNumber: "AR-CC-10745",
      name: "Northwest Early Childhood Academy",
      provider: "Ozark Child Development Network",
      site: "Fayetteville Main",
      localLead: "Northwest Arkansas",
      county: "Washington",
      status: "Active",
      acceptsVouchers: false,
      capacity: 104,
      address: "845 Meadow Lane, Fayetteville, AR",
      lastObservation: "2025-12-03",
      lastSyncedAt: "2026-06-03T14:10:00",
      localStatus: "Verified",
      stewardNote: "",
      crosswalkId: "ADE-OEC-10745",
      classrooms: [
        { id: "cls-10745-01", elsClassroomId: "ELS-CLS-88211", name: "Infant Nest", ageGroup: "Infant", capacity: 10, educatorCount: 3, active: true, lastObservation: "" },
        { id: "cls-10745-02", elsClassroomId: "ELS-CLS-88212", name: "Early Preschool", ageGroup: "Toddler", capacity: 16, educatorCount: 2, active: true, lastObservation: "2025-12-03" },
        { id: "cls-10745-03", elsClassroomId: "ELS-CLS-88213", name: "Pre-K Studio", ageGroup: "Pre-K", capacity: 20, educatorCount: 2, active: true, lastObservation: "" }
      ]
    },
    {
      id: "fac-11005",
      elsFacilityId: "ELS-FAC-11005",
      licenseNumber: "",
      name: "River Valley Kids Center",
      provider: "River Valley Community Care",
      site: "Fort Smith Site",
      localLead: "River Valley",
      county: "Sebastian",
      status: "Active",
      acceptsVouchers: true,
      capacity: 64,
      address: "2305 North B Street, Fort Smith, AR",
      lastObservation: "",
      lastSyncedAt: "2026-06-03T14:10:00",
      localStatus: "Needs Review",
      stewardNote: "License number missing from incoming ELS payload.",
      crosswalkId: "",
      classrooms: [
        { id: "cls-11005-01", elsClassroomId: "ELS-CLS-88344", name: "Toddler Room", ageGroup: "Toddler", capacity: 14, educatorCount: 2, active: true, lastObservation: "" },
        { id: "cls-11005-02", elsClassroomId: "ELS-CLS-88345", name: "Pre-K Room", ageGroup: "Pre-K", capacity: 18, educatorCount: 2, active: true, lastObservation: "" }
      ]
    },
    {
      id: "fac-11892",
      elsFacilityId: "ELS-FAC-11892",
      licenseNumber: "AR-CC-11892",
      name: "Delta Kids Learning Academy",
      provider: "Delta Families Partnership",
      site: "Jonesboro South",
      localLead: "Delta",
      county: "Craighead",
      status: "Inactive",
      acceptsVouchers: true,
      capacity: 72,
      address: "910 Oak Avenue, Jonesboro, AR",
      lastObservation: "2025-09-09",
      lastSyncedAt: "2026-06-03T14:10:00",
      localStatus: "Needs Review",
      stewardNote: "ELS marks the license inactive. Keep historical observation links intact.",
      crosswalkId: "ADE-OEC-11892",
      classrooms: [
        { id: "cls-11892-01", elsClassroomId: "ELS-CLS-88491", name: "Former Pre-K", ageGroup: "Pre-K", capacity: 18, educatorCount: 0, active: false, lastObservation: "2025-09-09" }
      ]
    }
  ];

  const seedEmployees = [
    {
      id: "emp-10017-01",
      elsEmployeeId: "ELS-EMP-45001",
      facilityId: "fac-10017",
      classroomId: "cls-10017-01",
      name: "Alicia Monroe",
      role: "Lead Teacher",
      tenureStart: "2022-08-15",
      email: "alicia.monroe@example.org",
      phone: "(501) 555-0211",
      assignmentHistory: [
        { facilityId: "fac-10017", classroomId: "cls-10017-01", role: "Lead Teacher", startDate: "2026-01-06", endDate: "", current: true },
        { facilityId: "fac-11892", classroomId: "cls-11892-01", role: "Lead Teacher", startDate: "2024-08-12", endDate: "2025-12-19", current: false }
      ]
    },
    {
      id: "emp-10017-02",
      elsEmployeeId: "ELS-EMP-45002",
      facilityId: "fac-10017",
      classroomId: "cls-10017-02",
      name: "Janelle Carter",
      role: "Assistant Teacher",
      tenureStart: "2023-01-09",
      email: "janelle.carter@example.org",
      phone: "(501) 555-0212"
    },
    {
      id: "emp-10017-03",
      elsEmployeeId: "ELS-EMP-45003",
      facilityId: "fac-10017",
      classroomId: "cls-10017-03",
      name: "Morgan Ellis",
      role: "Lead Teacher",
      tenureStart: "2021-06-01",
      email: "morgan.ellis@example.org",
      phone: "(501) 555-0213"
    },
    {
      id: "emp-10280-01",
      elsEmployeeId: "ELS-EMP-45120",
      facilityId: "fac-10280",
      classroomId: "cls-10280-01",
      name: "Tara Nguyen",
      role: "Lead Teacher",
      tenureStart: "2020-09-21",
      email: "tara.nguyen@example.org",
      phone: "(501) 555-0220"
    },
    {
      id: "emp-10280-02",
      elsEmployeeId: "ELS-EMP-45121",
      facilityId: "fac-10280",
      classroomId: "cls-10280-03",
      name: "Evan Brooks",
      role: "Teacher",
      tenureStart: "2024-02-12",
      email: "evan.brooks@example.org",
      phone: "(501) 555-0221"
    },
    {
      id: "emp-10745-01",
      elsEmployeeId: "ELS-EMP-45211",
      facilityId: "fac-10745",
      classroomId: "cls-10745-02",
      name: "Leah Simmons",
      role: "Lead Teacher",
      tenureStart: "2022-03-14",
      email: "leah.simmons@example.org",
      phone: "(479) 555-0230",
      assignmentHistory: [
        { facilityId: "fac-10745", classroomId: "cls-10745-02", role: "Lead Teacher", startDate: "2025-11-03", endDate: "", current: true },
        { facilityId: "fac-10280", classroomId: "cls-10280-01", role: "Lead Teacher", startDate: "2022-03-14", endDate: "2025-10-24", current: false }
      ]
    },
    {
      id: "emp-10745-02",
      elsEmployeeId: "ELS-EMP-45212",
      facilityId: "fac-10745",
      classroomId: "cls-10745-03",
      name: "Oscar Patel",
      role: "Assistant Teacher",
      tenureStart: "2025-01-06",
      email: "oscar.patel@example.org",
      phone: "(479) 555-0231"
    },
    {
      id: "emp-11005-01",
      elsEmployeeId: "ELS-EMP-45344",
      facilityId: "fac-11005",
      classroomId: "cls-11005-01",
      name: "Nora Campbell",
      role: "Teacher",
      tenureStart: "2023-10-02",
      email: "nora.campbell@example.org",
      phone: "(479) 555-0240",
      assignmentHistory: [
        { facilityId: "fac-11005", classroomId: "cls-11005-01", role: "Teacher", startDate: "2026-02-03", endDate: "", current: true },
        { facilityId: "fac-10017", classroomId: "cls-10017-02", role: "Assistant Teacher", startDate: "2023-10-02", endDate: "2026-01-23", current: false }
      ]
    },
    {
      id: "emp-11892-01",
      elsEmployeeId: "ELS-EMP-45491",
      facilityId: "fac-11892",
      classroomId: "cls-11892-01",
      name: "Darius Reed",
      role: "Former Lead Teacher",
      tenureStart: "2019-07-08",
      email: "darius.reed@example.org",
      phone: "(870) 555-0250"
    },
    {
      id: "emp-12155-01",
      elsEmployeeId: "ELS-EMP-45610",
      facilityId: "fac-12155",
      classroomId: "cls-12155-01",
      name: "Sofia Ramirez",
      role: "Lead Teacher",
      tenureStart: "2026-01-12",
      email: "sofia.ramirez@example.org",
      phone: "(479) 555-0260"
    }
  ];

  const seedEmployeeObservations = [
    { id: "obs-emp-10017-01-a", employeeId: "emp-10017-01", facilityId: "fac-10017", classroomId: "cls-10017-01", date: "2026-03-12", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Responsive care noted across cycles", status: "Approved" },
    { id: "obs-emp-10017-01-b", employeeId: "emp-10017-01", facilityId: "fac-10017", classroomId: "cls-10017-01", date: "2025-11-18", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Follow-up coaching recommended", status: "Approved" },
    { id: "obs-emp-10017-01-c", employeeId: "emp-10017-01", facilityId: "fac-11892", classroomId: "cls-11892-01", date: "2025-08-27", observationType: "Pre-K-3rd", cycles: 4, scoreSummary: "Prior facility record retained after educator transfer", status: "Historical" },
    { id: "obs-emp-10017-01-d", employeeId: "emp-10017-01", facilityId: "fac-10017", classroomId: "cls-10017-01", date: "2026-05-28", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Pending review after spring visit", status: "In Review" },
    { id: "obs-emp-10017-02-a", employeeId: "emp-10017-02", facilityId: "fac-10017", classroomId: "cls-10017-02", date: "2026-04-22", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Submitted for review", status: "In Review" },
    { id: "obs-emp-10017-02-b", employeeId: "emp-10017-02", facilityId: "fac-10017", classroomId: "cls-10017-02", date: "2026-01-30", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Approved after coaching follow-up", status: "Approved" },
    { id: "obs-emp-10017-03-a", employeeId: "emp-10017-03", facilityId: "fac-10017", classroomId: "cls-10017-03", date: "2026-01-18", observationType: "Pre-K", cycles: 4, scoreSummary: "Approved summary shared", status: "Approved" },
    { id: "obs-emp-10017-03-b", employeeId: "emp-10017-03", facilityId: "fac-10017", classroomId: "cls-10017-03", date: "2026-06-05", observationType: "Pre-K-3rd", cycles: 4, scoreSummary: "Ready for reviewer decision", status: "In Review" },
    { id: "obs-emp-10280-01-a", employeeId: "emp-10280-01", facilityId: "fac-10280", classroomId: "cls-10280-01", date: "2026-02-28", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Evidence note returned for clarification", status: "Returned" },
    { id: "obs-emp-10280-01-b", employeeId: "emp-10280-01", facilityId: "fac-10280", classroomId: "cls-10280-01", date: "2026-05-09", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Follow-up resubmitted and awaiting review", status: "In Review" },
    { id: "obs-emp-10280-02-a", employeeId: "emp-10280-02", facilityId: "fac-10280", classroomId: "cls-10280-03", date: "2026-03-19", observationType: "Pre-K-3rd", cycles: 4, scoreSummary: "Observation completed for new classroom assignment", status: "Approved" },
    { id: "obs-emp-10280-02-b", employeeId: "emp-10280-02", facilityId: "fac-10280", classroomId: "cls-10280-03", date: "2026-06-02", observationType: "Pre-K-3rd", cycles: 4, scoreSummary: "Entered and waiting for approval", status: "In Review" },
    { id: "obs-emp-10745-01-pretransfer", employeeId: "emp-10745-01", facilityId: "fac-10280", classroomId: "cls-10280-01", date: "2025-08-15", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Observation history followed educator from previous facility", status: "Approved" },
    { id: "obs-emp-10745-01-a", employeeId: "emp-10745-01", facilityId: "fac-10745", classroomId: "cls-10745-02", date: "2025-12-03", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Approved summary available", status: "Approved" },
    { id: "obs-emp-10745-01-b", employeeId: "emp-10745-01", facilityId: "fac-10745", classroomId: "cls-10745-02", date: "2026-05-14", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Recent submission queued for approval", status: "In Review" },
    { id: "obs-emp-10745-02-a", employeeId: "emp-10745-02", facilityId: "fac-10745", classroomId: "cls-10745-03", date: "2026-04-08", observationType: "Pre-K-3rd", cycles: 4, scoreSummary: "Returned for additional evidence detail", status: "Returned" },
    { id: "obs-emp-11005-01-pretransfer", employeeId: "emp-11005-01", facilityId: "fac-10017", classroomId: "cls-10017-02", date: "2025-10-10", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Historical record remains on educator after reassignment", status: "Approved" },
    { id: "obs-emp-11005-01-a", employeeId: "emp-11005-01", facilityId: "fac-11005", classroomId: "cls-11005-01", date: "2026-05-22", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Initial visit entered for new facility assignment", status: "In Review" },
    { id: "obs-emp-11892-01-a", employeeId: "emp-11892-01", facilityId: "fac-11892", classroomId: "cls-11892-01", date: "2025-09-09", observationType: "Pre-K", cycles: 4, scoreSummary: "Historical observation retained", status: "Historical" },
    { id: "obs-emp-12155-01-a", employeeId: "emp-12155-01", facilityId: "fac-12155", classroomId: "cls-12155-01", date: "2026-06-07", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "New evaluator assignment submitted for review", status: "In Review" },
    { id: "obs-emp-12155-01-b", employeeId: "emp-12155-01", facilityId: "fac-12155", classroomId: "cls-12155-01", date: "2026-04-11", observationType: "Infant-Toddler", cycles: 4, scoreSummary: "Pilot observation approved for onboarding", status: "Approved" }
  ];

  const seedAdminRoles = [
    {
      id: "role-system-admin",
      name: "System Administrator",
      description: "Full administrative access to user administration, planning, facilities, observation entry, and approval workflows.",
      permissions: { observationEntry: true, approvalQueue: true, planning: true, facilityManagement: true, administration: true }
    },
    {
      id: "role-program-admin",
      name: "Program Administrator",
      description: "Oversees statewide and regional planning, coverage monitoring, and operational follow-up.",
      permissions: { observationEntry: false, approvalQueue: true, planning: true, facilityManagement: true, administration: false }
    },
    {
      id: "role-reviewer",
      name: "Reviewer",
      description: "Reviews submitted observations, provides feedback, and approves or returns entries.",
      permissions: { observationEntry: false, approvalQueue: true, planning: true, facilityManagement: true, administration: false }
    },
    {
      id: "role-evaluator",
      name: "Evaluator",
      description: "Creates observation entries, reviews facility rosters, and works assigned coverage areas.",
      permissions: { observationEntry: true, approvalQueue: false, planning: true, facilityManagement: true, administration: false }
    },
    {
      id: "role-local-coordinator",
      name: "Local Coordinator",
      description: "Monitors local coverage, scheduling, and facility readiness for assigned local lead areas.",
      permissions: { observationEntry: false, approvalQueue: false, planning: true, facilityManagement: true, administration: false }
    }
  ];

  const seedAdminUsers = [
    { id: "usr-001", name: "Monica Reeves", email: "monica.reeves@ade.example.org", phone: "(501) 555-0401", status: "Active", roles: ["role-system-admin"], region: "Statewide", county: "Statewide", localLead: "State Office", assignments: ["Statewide administration", "User security oversight"], facilityIds: ["fac-10017", "fac-10280", "fac-10745", "fac-11005", "fac-12155"], lastActive: "2026-06-12T08:40:00", createdAt: "2025-08-01T09:00:00" },
    { id: "usr-002", name: "Daniel Price", email: "daniel.price@ade.example.org", phone: "(501) 555-0402", status: "Active", roles: ["role-program-admin"], region: "Central", county: "Pulaski", localLead: "City of Little Rock", assignments: ["Pulaski county planning", "Escalated approval coverage"], facilityIds: ["fac-10017", "fac-11005"], lastActive: "2026-06-12T09:15:00", createdAt: "2025-09-14T10:00:00" },
    { id: "usr-003", name: "Whitney Logan", email: "whitney.logan@ade.example.org", phone: "(479) 555-0403", status: "Active", roles: ["role-reviewer"], region: "Northwest", county: "Washington", localLead: "Northwest Arkansas", assignments: ["Approval queue review", "Returned observation follow-up"], facilityIds: ["fac-10745"], lastActive: "2026-06-12T10:02:00", createdAt: "2025-10-02T11:30:00" },
    { id: "usr-004", name: "Carla Benson", email: "carla.benson@ade.example.org", phone: "(501) 555-0404", status: "Active", roles: ["role-evaluator"], region: "Central", county: "Pulaski", localLead: "City of Little Rock", assignments: ["Infant-toddler observation coverage", "Transfer educator follow-up"], facilityIds: ["fac-10017"], lastActive: "2026-06-11T15:44:00", createdAt: "2025-10-18T08:15:00" },
    { id: "usr-005", name: "Jared Holloway", email: "jared.holloway@ade.example.org", phone: "(501) 555-0405", status: "Active", roles: ["role-evaluator"], region: "Southwest", county: "Garland", localLead: "National Park", assignments: ["Hot Springs facility visits", "Quarterly classroom coverage"], facilityIds: ["fac-10280"], lastActive: "2026-06-12T07:55:00", createdAt: "2025-11-07T09:25:00" },
    { id: "usr-006", name: "Helen Suarez", email: "helen.suarez@ade.example.org", phone: "(479) 555-0406", status: "Active", roles: ["role-evaluator", "role-local-coordinator"], region: "Northwest", county: "Washington", localLead: "Northwest Arkansas", assignments: ["Evaluator scheduling", "Northwest coverage balancing"], facilityIds: ["fac-10745", "fac-12155"], lastActive: "2026-06-12T09:48:00", createdAt: "2025-11-20T13:45:00" },
    { id: "usr-007", name: "Robert Clay", email: "robert.clay@ade.example.org", phone: "(479) 555-0407", status: "Inactive", roles: ["role-reviewer"], region: "Delta", county: "Craighead", localLead: "Delta", assignments: ["Historical reviewer account"], facilityIds: ["fac-11892"], lastActive: "2026-03-18T16:30:00", createdAt: "2025-06-03T10:20:00" },
    { id: "usr-008", name: "Tasha Wilkes", email: "tasha.wilkes@ade.example.org", phone: "(479) 555-0408", status: "Active", roles: ["role-local-coordinator"], region: "River Valley", county: "Sebastian", localLead: "River Valley", assignments: ["Initial visit planning", "Facility readiness outreach"], facilityIds: ["fac-11005"], lastActive: "2026-06-10T14:05:00", createdAt: "2025-12-01T09:10:00" },
    { id: "usr-009", name: "Amelia Ford", email: "amelia.ford@ade.example.org", phone: "(870) 555-0409", status: "Pending", roles: ["role-evaluator"], region: "Delta", county: "Craighead", localLead: "Delta", assignments: ["Pending onboarding for Jonesboro coverage"], facilityIds: ["fac-11892"], lastActive: "", createdAt: "2026-06-06T12:15:00" }
  ];

  const seedAdminAuditLog = [
    { id: "audit-001", action: "Created user account", actor: "Monica Reeves", target: "Amelia Ford", detail: "Evaluator account created with pending activation for Delta coverage.", occurredAt: "2026-06-06T12:18:00" },
    { id: "audit-002", action: "Assigned role", actor: "Monica Reeves", target: "Helen Suarez", detail: "Added Local Coordinator role for Northwest Arkansas planning oversight.", occurredAt: "2026-06-04T09:42:00" },
    { id: "audit-003", action: "Updated permissions", actor: "Monica Reeves", target: "Reviewer", detail: "Enabled Planning visibility for reviewer workflow alignment.", occurredAt: "2026-06-03T15:20:00" },
    { id: "audit-004", action: "Deactivated user account", actor: "Monica Reeves", target: "Robert Clay", detail: "Historical reviewer account deactivated while preserving observation history.", occurredAt: "2026-05-22T16:10:00" },
    { id: "audit-005", action: "Assigned regional coverage", actor: "Daniel Price", target: "Carla Benson", detail: "Added Little Rock Early Learning Center transfer follow-up visits.", occurredAt: "2026-05-20T11:32:00" },
    { id: "audit-006", action: "Adjusted planning priority", actor: "Daniel Price", target: "River Valley Kids Center", detail: "Raised initial visit priority because no completed observations are on file.", occurredAt: "2026-05-16T10:05:00" },
    { id: "audit-007", action: "Returned observation for update", actor: "Whitney Logan", target: "Hot Springs Child Care Center", detail: "Requested evidence clarification before approval.", occurredAt: "2026-05-09T14:24:00" }
  ];

  let state = loadState();
  let filterRenderTimer = null;

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (stored && Array.isArray(stored.facilities)) {
        const merged = {
          ...createInitialState(),
          ...stored,
          filters: { ...createInitialState().filters, ...(stored.filters || {}) },
          rosterGrid: { ...createInitialState().rosterGrid, ...(stored.rosterGrid || {}) },
          attentionGrid: { ...createInitialState().attentionGrid, ...(stored.attentionGrid || {}) },
          approvalGrid: { ...createInitialState().approvalGrid, ...(stored.approvalGrid || {}) },
          recentEvaluationGrid: { ...createInitialState().recentEvaluationGrid, ...(stored.recentEvaluationGrid || {}) },
          adminUserFilters: { ...createInitialState().adminUserFilters, ...(stored.adminUserFilters || {}) },
          draftSetup: { ...createInitialState().draftSetup, ...(stored.draftSetup || {}) },
          entryDraft: { ...createInitialState().entryDraft, ...(stored.entryDraft || {}) },
          evaluationReturn: { ...createInitialState().evaluationReturn, ...(stored.evaluationReturn || {}) },
          entryUi: { ...createInitialState().entryUi, ...(stored.entryUi || {}) },
          evaluationDetailUi: { ...createInitialState().evaluationDetailUi, ...(stored.evaluationDetailUi || {}) },
          saveDecisionModal: { ...createInitialState().saveDecisionModal, ...(stored.saveDecisionModal || {}) }
        };
        if (!mainNav.some((item) => item.id === merged.activeMain)) {
          merged.activeMain = "facility";
        }
        if (!["roster", "detail", "employee"].includes(merged.facilityView)) {
          merged.facilityView = "roster";
        }
        if (!["landing", "workspace", "detail"].includes(merged.activeEntryView)) {
          merged.activeEntryView = "landing";
        }
        if (merged.rosterGrid.sortKey === "updates") {
          merged.rosterGrid.sortKey = "nextDue";
        }
        delete merged.elsChangeRequests;
        merged.evaluations = mergeEvaluationRecords(stored.evaluations || [], createInitialState().evaluations).map(normalizeEvaluationRecord);
        merged.observationDrafts = normalizeObservationDrafts(stored.observationDrafts || []);
        merged.entryDraft.attachments = normalizeAttachments(merged.entryDraft.attachments || []);
        merged.recentEvaluationGrid.selectedIds = Array.isArray(merged.recentEvaluationGrid.selectedIds)
          ? merged.recentEvaluationGrid.selectedIds.filter((id) => merged.evaluations.some((evaluation) => evaluation.id === id))
          : [];
        merged.entryDraft.cycles = buildCycleDrafts(merged.entryDraft.evaluationType || "Infant-Toddler", merged.entryDraft.cycles);
        merged.entryUi.expandedCycles = Array.isArray(merged.entryUi.expandedCycles)
          ? merged.entryUi.expandedCycles.slice(0, 4).concat(Array(Math.max(0, 4 - merged.entryUi.expandedCycles.length)).fill(false))
          : [false, false, false, false];
        if (!["cycle-1", "cycle-2", "cycle-3", "cycle-4", "summary"].includes(merged.entryUi.activeTab)) {
          merged.entryUi.activeTab = "cycle-1";
        }
        merged.evaluationDetailUi.expandedCycles = Array.isArray(merged.evaluationDetailUi.expandedCycles)
          ? merged.evaluationDetailUi.expandedCycles.slice(0, 4).concat(Array(Math.max(0, 4 - merged.evaluationDetailUi.expandedCycles.length)).fill(false))
          : [false, false, false, false];
        if (!adminTabs.some((tab) => tab.id === merged.activeAdminTab)) {
          merged.activeAdminTab = "planning";
        }
        if (!Array.isArray(merged.adminUsers) || !merged.adminUsers.length) {
          merged.adminUsers = structuredClone(seedAdminUsers);
        }
        if (!Array.isArray(merged.adminRoles) || !merged.adminRoles.length) {
          merged.adminRoles = structuredClone(seedAdminRoles);
        }
        if (!Array.isArray(merged.adminAuditLog) || !merged.adminAuditLog.length) {
          merged.adminAuditLog = structuredClone(seedAdminAuditLog);
        }
        if (!merged.adminUsers.some((user) => user.id === merged.selectedAdminUserId)) {
          merged.selectedAdminUserId = merged.adminUsers[0]?.id || "";
        }
        if (!merged.adminRoles.some((role) => role.id === merged.selectedAdminRoleId)) {
          merged.selectedAdminRoleId = merged.adminRoles[0]?.id || "";
        }
        return merged;
      }
    } catch (error) {
      console.warn("Unable to read local POC state", error);
    }
    return createInitialState();
  }

  function createInitialState() {
    const now = new Date().toISOString();
    return {
      activeMain: "entry",
      activeFacilityTab: "overview",
      facilityView: "roster",
      activeAdminTab: "planning",
      selectedAdminUserId: "usr-001",
      selectedAdminRoleId: "role-system-admin",
      activeObservationDraftId: "",
      selectedFacilityId: "fac-10017",
      selectedEmployeeId: "",
      activeEntryView: "landing",
      editingEvaluationId: "",
      selectedEvaluationId: "",
      evaluationReturn: {
        main: "entry",
        facilityView: "employee"
      },
      entryUi: {
        expandedCycles: [false, false, false, false],
        activeTab: "cycle-1"
      },
      evaluationDetailUi: {
        expandedCycles: [false, false, false, false],
        activeTab: "cycle-1"
      },
      saveDecisionModal: {
        open: false
      },
      lastSyncAt: "2026-06-03T14:10:00",
      syncCadence: "Manual",
      syncRunCount: 0,
      lastSyncSummary: {
        added: 0,
        updated: 5,
        flagged: 2,
        message: "Seed extract loaded from ELS sample data."
      },
      facilities: structuredClone(seedFacilities),
      syncHistory: [
        {
          id: "sync-001",
          ranAt: "2026-06-03T14:10:00",
          source: "ELS sample extract",
          added: 5,
          updated: 0,
          flagged: 2,
          status: "Completed"
        },
        {
          id: "sync-000",
          ranAt: "2026-05-27T06:45:00",
          source: "Nightly ELS sync",
          added: 1,
          updated: 7,
          flagged: 3,
          status: "Completed"
        },
        {
          id: "sync-00-prev",
          ranAt: "2026-05-20T06:45:00",
          source: "Nightly ELS sync",
          added: 0,
          updated: 4,
          flagged: 1,
          status: "Completed"
        }
      ],
      adminUsers: structuredClone(seedAdminUsers),
      adminRoles: structuredClone(seedAdminRoles),
      adminAuditLog: structuredClone(seedAdminAuditLog),
      evaluations: seedEmployeeObservations.map(normalizeEvaluationRecord),
      observationDrafts: [],
      validationReviews: {},
      filters: {
        search: "",
        localLead: "All",
        status: "All",
        readiness: "All"
      },
      attentionGrid: {
        search: "",
        sortKey: "readiness",
        sortDirection: "asc"
      },
      approvalGrid: {
        search: "",
        status: "All",
        ageGroup: "All",
        localLead: "All",
        sortKey: "submittedAt",
        sortDirection: "desc"
      },
      recentEvaluationGrid: {
        selectedIds: []
      },
      adminUserFilters: {
        search: "",
        role: "All",
        status: "All",
        county: "All",
        localLead: "All"
      },
      rosterGrid: {
        sortKey: "nextDue",
        sortDirection: "asc"
      },
      draftSetup: {
        classroomId: "",
        observationType: "Infant-Toddler"
      },
      entryDraft: createEntryDraft(),
      createdAt: now
    };
  }

  function mergeEvaluationRecords(storedEvaluations, seededEvaluations) {
    const mergedById = new Map();
    [...seededEvaluations, ...storedEvaluations].forEach((record) => {
      if (record?.id) mergedById.set(record.id, record);
    });
    return Array.from(mergedById.values());
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function render() {
    app.innerHTML = `
      <div class="flex min-h-screen">
        <aside class="no-print hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block">
          <div class="flex h-full flex-col">
            <div class="border-b border-slate-200 px-5 py-5">
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">ADE Early Childhood</div>
              <div class="mt-1 text-lg font-semibold text-slate-950">CLASS Observation POC</div>
            </div>
            <nav class="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
              ${mainNav.map(renderMainNavButton).join("")}
            </nav>
            <div class="border-t border-slate-200 px-5 py-4 text-xs text-slate-500">
              Local browser storage only
            </div>
          </div>
        </aside>
        <div class="min-w-0 flex-1">
          <header class="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div class="flex min-h-16 flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
              <div class="min-w-0">
                <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 lg:hidden">
                  <span>ADE Early Childhood</span>
                </div>
                <h1 class="truncate text-xl font-semibold text-slate-950">${currentMainLabel()}</h1>
              </div>
              <div class="flex min-w-0 flex-wrap items-center gap-2 lg:justify-end">
                <select data-action="mobile-main-nav" class="focus-ring rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 lg:hidden">
                  ${mainNav.map((item) => `<option value="${item.id}" ${item.id === state.activeMain ? "selected" : ""}>${item.label}</option>`).join("")}
                </select>
              </div>
            </div>
          </header>
          <main class="px-4 py-5 lg:px-6">
            ${renderActivePage()}
          </main>
        </div>
      </div>
      <div id="toast" class="pointer-events-none fixed bottom-4 right-4 z-50"></div>
      ${renderSaveDecisionModal()}
    `;
    safeCreateIcons();
  }

  function renderSaveDecisionModal() {
    if (!state.saveDecisionModal?.open) return "";
    return `
      <div class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 px-4 py-6">
        <div class="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-2xl">
          <div class="border-b border-slate-200 px-5 py-4">
            <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Observation Save Options</div>
            <h2 class="mt-1 text-lg font-semibold text-slate-950">Are you done with this evaluation?</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">Choose whether this entry should stay in Current Drafts for later or be saved as the completed electronic evaluation linked to the educator record.</p>
          </div>
          <div class="space-y-3 px-5 py-5">
            <button data-action="save-observation-as-draft" class="focus-ring flex w-full items-start justify-between gap-4 rounded-lg border border-slate-300 bg-white px-4 py-4 text-left hover:bg-slate-50">
              <div>
                <div class="text-sm font-semibold text-slate-950">Save to Draft</div>
                <p class="mt-1 text-sm text-slate-500">Keep working later and place this entry in the draft grid instead of Recently Saved Evaluations.</p>
              </div>
              <i data-lucide="file-clock" class="mt-0.5 h-5 w-5 shrink-0 text-slate-500"></i>
            </button>
            <button data-action="save-observation-complete" class="focus-ring flex w-full items-start justify-between gap-4 rounded-lg border border-[#173063] bg-[#173063] px-4 py-4 text-left text-white hover:bg-[#13274f]">
              <div>
                <div class="text-sm font-semibold">Save Completed Evaluation</div>
                <p class="mt-1 text-sm text-slate-200">Finalize this observation entry and link the electronic evaluation copy to the educator profile.</p>
              </div>
              <i data-lucide="badge-check" class="mt-0.5 h-5 w-5 shrink-0 text-white"></i>
            </button>
          </div>
          <div class="flex justify-end border-t border-slate-200 px-5 py-4">
            <button data-action="close-save-decision-modal" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="arrow-left" class="h-4 w-4"></i>
              Continue Editing
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderActivePage() {
    if (state.activeMain === "facility") return renderFacilityPage();
    if (state.activeMain === "entry") return renderObservationEntryPage();
    if (state.activeMain === "approval") return renderApprovalQueuePage();
    if (state.activeMain === "admin") return renderAdminPage();
    return renderFuturePage();
  }

  function renderMainNavButton(item) {
    const active = item.id === state.activeMain;
    return `
      <button data-main-nav="${item.id}" class="focus-ring flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium ${active ? "bg-ade-50 text-ade-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}">
        <i data-lucide="${item.icon}" class="h-4 w-4"></i>
        <span class="truncate">${item.label}</span>
      </button>
    `;
  }

  function renderFacilityPage() {
    if (state.facilityView === "employee") {
      const employee = getSelectedEmployee();
      if (employee) return renderEmployeeProfilePage(employee);
      state.facilityView = "detail";
    }
    if (state.facilityView === "detail") {
      const facility = getSelectedFacility();
      if (facility) return renderFacilityDetailPage(facility);
      state.facilityView = "roster";
    }
    return `
      <section class="space-y-5">
        ${renderDirectoryView()}
      </section>
    `;
  }

  function renderOverviewView() {
    const stats = getStats();
    const totalAttention = getBaseAttentionRecords().length;
    const attention = getAttentionRecords();

    return `
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${renderStatCard("Facilities", stats.facilities, "building-2", "ELS records loaded")}
        ${renderStatCard("Classrooms", stats.classrooms, "door-open", "Active and inactive")}
        ${renderStatCard("Ready", stats.ready, "check-circle-2", "Observation-ready records")}
        ${renderStatCard("Needs Review", stats.needsReview, "triangle-alert", "Data or status flags")}
      </div>

      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 class="text-base font-semibold text-slate-950">Facilities Not Ready for Observation Entry</h2>
            <p class="mt-1 text-sm text-slate-600">These facilities are shown because a data condition may prevent users from selecting them for a new observation. ELS-owned fields are read-only here and should be corrected through ELS or a future sync.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${attention.length} of ${totalAttention} rows</span>
            <button data-go-tab="validation" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="shield-alert" class="h-4 w-4"></i>
              Review Validation
            </button>
          </div>
        </div>
        <div class="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3 xl:flex-row xl:items-center xl:justify-between">
          <label class="relative block w-full max-w-xl">
            <span class="sr-only">Search attention records</span>
            <i data-lucide="search" class="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400"></i>
            <input data-attention-search value="${escapeAttribute(state.attentionGrid.search)}" class="focus-ring w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm" placeholder="Quick filter by facility, issue, ELS ID, county, or local lead">
          </label>
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span class="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">Observation entry readiness</span>
            <span class="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">Not an edit queue</span>
            <span class="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">ELS-owned data is read-only</span>
          </div>
        </div>
        <div class="max-h-[540px] overflow-auto scrollbar-thin">
          <table class="w-full min-w-[1120px] border-separate border-spacing-0 text-sm">
            <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 shadow-sm">
              <tr>
                ${renderAttentionHeader("facility", "Facility")}
                ${renderAttentionHeader("els", "ELS ID")}
                ${renderAttentionHeader("lead", "Local Lead")}
                ${renderAttentionHeader("county", "County")}
                ${renderAttentionHeader("status", "License")}
                ${renderAttentionHeader("readiness", "Observation Status")}
                ${renderAttentionHeader("issue", "Why It Is Listed")}
                ${renderAttentionHeader("classrooms", "Rooms")}
                <th class="border-b border-slate-200 px-4 py-3 text-right">Guidance</th>
              </tr>
            </thead>
            <tbody>
              ${attention.map(renderAttentionRow).join("") || `<tr><td colspan="9" class="px-5 py-10 text-center text-sm text-slate-500">No facilities are blocked by the current filter.</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="flex flex-col gap-2 border-t border-slate-200 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Last sync: ${formatDateTime(state.lastSyncAt)}</span>
          <span>${state.lastSyncSummary.added} added / ${state.lastSyncSummary.updated} updated / ${state.lastSyncSummary.flagged} flagged</span>
        </div>
      </section>
    `;
  }

  function renderSyncView() {
    return `
      <div class="grid gap-5 xl:grid-cols-[minmax(360px,0.8fr)_minmax(0,1.2fr)]">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h2 class="text-base font-semibold text-slate-950">ELS Sync Control</h2>
          </div>
          <div class="space-y-4 p-5">
            <label class="block">
              <span class="text-sm font-medium text-slate-700">Sync cadence</span>
              <select data-action="sync-cadence" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800">
                ${["Manual", "Nightly", "Weekly"].map((option) => `<option ${state.syncCadence === option ? "selected" : ""}>${option}</option>`).join("")}
              </select>
            </label>
            <div class="rounded-md border border-slate-200 bg-slate-50 p-4">
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Last successful sync</div>
              <div class="mt-1 text-sm font-medium text-slate-950">${formatDateTime(state.lastSyncAt)}</div>
              <p class="mt-2 text-sm text-slate-600">${escapeHtml(state.lastSyncSummary.message)}</p>
            </div>
            <button data-action="run-sync" class="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md bg-ade-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-ade-700">
              <i data-lucide="refresh-cw" class="h-4 w-4"></i>
              Run ELS Sync
            </button>
            <button data-action="reset-demo" class="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="rotate-ccw" class="h-4 w-4"></i>
              Reset Local Data
            </button>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h2 class="text-base font-semibold text-slate-950">Detected Changes</h2>
          </div>
          <div class="grid gap-3 p-5 md:grid-cols-3">
            ${renderChangeMetric("Added", state.lastSyncSummary.added, "plus")}
            ${renderChangeMetric("Updated", state.lastSyncSummary.updated, "refresh-cw")}
            ${renderChangeMetric("Flagged", state.lastSyncSummary.flagged, "triangle-alert")}
          </div>
          <div class="border-t border-slate-200 p-5">
            <div class="overflow-x-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-4 py-3">Facility</th>
                    <th class="px-4 py-3">ELS ID</th>
                    <th class="px-4 py-3">Readiness</th>
                    <th class="px-4 py-3">Last Synced</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.facilities.map((facility) => `
                    <tr>
                      <td class="px-4 py-3 font-medium text-slate-950">${escapeHtml(facility.name)}</td>
                      <td class="px-4 py-3 text-slate-600">${escapeHtml(facility.elsFacilityId)}</td>
                      <td class="px-4 py-3">${renderReadinessBadge(getReadiness(facility))}</td>
                      <td class="px-4 py-3 text-slate-600">${formatDateTime(facility.lastSyncedAt)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderDirectoryView() {
    const facilities = getFilteredFacilities();

    return `
      <div>
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h2 class="text-base font-semibold text-slate-950">Facility Roster</h2>
              <p class="mt-1 text-sm text-slate-600">Assigned facilities that evaluators can connect to observation work. Use this roster to confirm facility details and understand upcoming visit coverage.</p>
            </div>
          </div>
          ${renderFilters()}
          <div class="max-h-[640px] overflow-auto scrollbar-thin">
            <table class="w-full min-w-[1040px] border-separate border-spacing-0 text-sm">
              <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 shadow-sm">
                <tr>
                  ${renderRosterHeader("facility", "Facility")}
                  ${renderRosterHeader("els", "ELS ID")}
                  ${renderRosterHeader("lead", "Lead / County")}
                  ${renderRosterHeader("contact", "Primary Contact")}
                  ${renderRosterHeader("required", "Required")}
                  ${renderRosterHeader("remaining", "Remaining")}
                  ${renderRosterHeader("nextDue", "Next Due")}
                  <th class="border-b border-slate-200 px-4 py-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody>
                ${facilities.map((facility) => renderFacilityRow(facility, null)).join("") || renderEmptyRow("No facilities match the current filters")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function renderApprovalQueuePage() {
    const records = getApprovalQueueRecords();
    const pendingCount = records.filter((record) => record.status === "In Review").length;
    return `
      <section class="space-y-5">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h2 class="text-base font-semibold text-slate-950">Observation Approval Queue</h2>
              <p class="mt-1 text-sm text-slate-600">Review submitted observations, confirm the educator and facility context, open the electronic copy, and either approve or return the submission for follow-up.</p>
            </div>
            <div class="flex flex-wrap gap-2 text-sm">
              <span class="inline-flex rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">${records.length} total records</span>
              <span class="inline-flex rounded-full bg-ade-50 px-3 py-1 font-medium text-ade-700">${pendingCount} awaiting review</span>
            </div>
          </div>
          <div class="grid gap-3 border-b border-slate-200 p-5 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Search queue</span>
              <input data-approval-search value="${escapeAttribute(state.approvalGrid.search)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Facility, site, classroom, educator, evaluator, county, local lead">
            </label>
            ${renderApprovalFilterSelect("status", "Status", ["All", "In Review", "Approved", "Returned", "Historical"])}
            ${renderApprovalFilterSelect("ageGroup", "Age Group", ["All", ...unique(getApprovalQueueBaseRecords().map((record) => record.ageGroup))])}
            ${renderApprovalFilterSelect("localLead", "Local Lead", ["All", ...unique(getApprovalQueueBaseRecords().map((record) => record.localLead))])}
          </div>
          <div class="max-h-[680px] overflow-auto scrollbar-thin">
            <table class="w-full min-w-[1540px] border-separate border-spacing-0 text-sm">
              <thead class="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 shadow-sm">
                <tr>
                  ${renderApprovalHeader("facilityName", "Facility / Site")}
                  ${renderApprovalHeader("classroomName", "Classroom")}
                  ${renderApprovalHeader("educatorName", "Educator")}
                  ${renderApprovalHeader("evaluatorName", "Evaluator")}
                  ${renderApprovalHeader("observationDate", "Observation Date")}
                  ${renderApprovalHeader("submittedAt", "Submitted")}
                  ${renderApprovalHeader("ageGroup", "Age Group")}
                  ${renderApprovalHeader("localLead", "Local Lead / County")}
                  ${renderApprovalHeader("status", "Status")}
                  <th class="border-b border-slate-200 px-4 py-3">Next Steps</th>
                  <th class="border-b border-slate-200 px-4 py-3">Copy</th>
                  <th class="border-b border-slate-200 px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                ${records.map(renderApprovalRow).join("") || renderEmptyRow("No approval queue records match the current filters", 12)}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    `;
  }

  function renderValidationView() {
    const issueFacilities = state.facilities.filter((facility) => getFacilityIssues(facility).length > 0 || facility.status !== "Active");
    return `
      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 class="text-base font-semibold text-slate-950">Data Validation</h2>
            <p class="mt-1 text-sm text-slate-600">Records are checked for required identifiers, classroom age groups, and active licensing status.</p>
          </div>
          <span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${issueFacilities.length} records</span>
        </div>
        <div class="divide-y divide-slate-100">
          ${issueFacilities.map(renderValidationCard).join("") || `<div class="p-8 text-center text-sm text-slate-500">No validation issues found.</div>`}
        </div>
      </section>
    `;
  }

  function renderAdminPage() {
    return `
      <section class="space-y-5">
        <div class="rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
          <nav class="flex gap-1 overflow-x-auto scrollbar-thin" aria-label="Admin navigation">
            ${adminTabs.map(renderAdminTab).join("")}
          </nav>
        </div>
        ${renderAdminTabContent()}
      </section>
    `;
  }

  function renderAdminTab(item) {
    const active = item.id === state.activeAdminTab;
    return `
      <button data-admin-tab="${item.id}" class="focus-ring inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}">
        <i data-lucide="${item.icon}" class="h-4 w-4"></i>
        ${item.label}
      </button>
    `;
  }

  function renderAdminTabContent() {
    if (state.activeAdminTab === "planning") return renderAdminPlanningView();
    if (state.activeAdminTab === "users") return renderAdminUsersView();
    if (state.activeAdminTab === "roles") return renderAdminRolesView();
    return renderAdminPlaceholder();
  }

  function renderAdminPlanningView() {
    const coverageRows = getAdminPlanningRows();
    const upcomingRows = coverageRows.filter((row) => row.nextDue).slice(0, 6);
    const overdueCount = coverageRows.filter((row) => row.visitNeed === "Due Soon").length;
    const totalRemaining = coverageRows.reduce((sum, row) => sum + row.remaining, 0);
    const assignedCoverageRows = getAssignedCoverageRows();
    const upcomingNeedRows = getUpcomingObservationNeedRows();
    const classroomHistoryRows = getClassroomObservationHistoryRows();
    const educatorHistoryRows = getEducatorObservationHistoryRows();
    const coverageMonitorRows = getProgramCoverageRows();
    return `
      <section class="space-y-5">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          ${renderStatCard("Coverage Rows", coverageRows.length, "map", "Facilities available for planning")}
          ${renderStatCard("Remaining Visits", totalRemaining, "clipboard-list", "Observations still to be scheduled")}
          ${renderStatCard("Due Soon", overdueCount, "calendar-clock", "Facilities needing near-term attention")}
          ${renderStatCard("Assigned Leads", unique(coverageRows.map((row) => row.localLead)).length, "users-round", "Local lead groupings in planning")}
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 class="text-base font-semibold text-slate-950">Planning Overview</h2>
              <p class="mt-1 text-sm text-slate-600">Coverage, evaluation needs, pending visits, and scheduling gaps are centralized here for administrative planning.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">Evaluation Calendar</span>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">Planning Rules</span>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">Coverage Targets</span>
            </div>
          </div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-200 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Facility</th>
                  <th class="px-5 py-3">Local Lead / County</th>
                  <th class="px-5 py-3">Frequency</th>
                  <th class="px-5 py-3">Required</th>
                  <th class="px-5 py-3">Completed</th>
                  <th class="px-5 py-3">Remaining</th>
                  <th class="px-5 py-3">Next Due</th>
                  <th class="px-5 py-3">Need</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${coverageRows.map(renderAdminPlanningRow).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <div class="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Upcoming Evaluation Calendar</h3>
              <p class="mt-1 text-sm text-slate-600">Upcoming observation activity and visit timing for coordinators.</p>
            </div>
            <div class="divide-y divide-slate-100">
              ${upcomingRows.map(renderAdminCalendarRow).join("") || `<div class="px-5 py-8 text-sm text-slate-500">No upcoming visits are currently scheduled.</div>`}
            </div>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Planning Rules</h3>
              <p class="mt-1 text-sm text-slate-600">Administrative settings that drive due-date and coverage calculations in the POC.</p>
            </div>
            <div class="space-y-3 p-5">
              ${renderPlanningRuleCard("Evaluation Frequency", "Quarterly / semiannual cadence is set by facility planning profile.")}
              ${renderPlanningRuleCard("Due-Date Logic", "Next due dates roll from the most recent planned or completed observation window.")}
              ${renderPlanningRuleCard("Coverage Target", "Remaining visit counts highlight where evaluator capacity still needs to be assigned.")}
              ${renderPlanningRuleCard("Assignment Scope", "Coverage can be grouped by local lead, county, facility, and educator roster needs.")}
            </div>
          </section>
        </div>

        <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Assigned Observation Coverage</h3>
              <p class="mt-1 text-sm text-slate-600">Shows evaluator, reviewer, and coordinator assignments by county, local lead, and facility group.</p>
            </div>
            <div class="overflow-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-5 py-3">User</th>
                    <th class="px-5 py-3">Roles</th>
                    <th class="px-5 py-3">Coverage</th>
                    <th class="px-5 py-3">Facilities</th>
                    <th class="px-5 py-3">Pending</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${assignedCoverageRows.map(renderAssignedCoverageRow).join("")}
                </tbody>
              </table>
            </div>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Upcoming Observation Needs</h3>
              <p class="mt-1 text-sm text-slate-600">Highlights facilities and classrooms that still need future observation work scheduled.</p>
            </div>
            <div class="overflow-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-5 py-3">Facility</th>
                    <th class="px-5 py-3">Classroom</th>
                    <th class="px-5 py-3">Need</th>
                    <th class="px-5 py-3">Next Due</th>
                    <th class="px-5 py-3">Observation Context</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${upcomingNeedRows.map(renderUpcomingNeedRow).join("")}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h3 class="text-base font-semibold text-slate-950">Observation Program Coverage Monitor</h3>
            <p class="mt-1 text-sm text-slate-600">Regional and local-lead coverage snapshots to surface staffing gaps, overdue work, and planning concentration.</p>
          </div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-200 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Coverage Area</th>
                  <th class="px-5 py-3">Facilities</th>
                  <th class="px-5 py-3">Completed</th>
                  <th class="px-5 py-3">Pending</th>
                  <th class="px-5 py-3">Due Soon</th>
                  <th class="px-5 py-3">Assigned Staff</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${coverageMonitorRows.map(renderCoverageMonitorRow).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Classroom Observation History</h3>
              <p class="mt-1 text-sm text-slate-600">Historical classroom activity, evaluator attribution, and approval outcomes.</p>
            </div>
            <div class="overflow-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-5 py-3">Classroom</th>
                    <th class="px-5 py-3">Facility</th>
                    <th class="px-5 py-3">Last Observation</th>
                    <th class="px-5 py-3">Evaluator</th>
                    <th class="px-5 py-3">Outcome</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${classroomHistoryRows.map(renderClassroomHistoryRow).join("")}
                </tbody>
              </table>
            </div>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h3 class="text-base font-semibold text-slate-950">Educator Observation History</h3>
              <p class="mt-1 text-sm text-slate-600">Shows educator-level observation continuity, including observations retained across facility changes.</p>
            </div>
            <div class="overflow-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-5 py-3">Educator</th>
                    <th class="px-5 py-3">Current Facility</th>
                    <th class="px-5 py-3">Observations</th>
                    <th class="px-5 py-3">Facilities Seen</th>
                    <th class="px-5 py-3">Latest Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${educatorHistoryRows.map(renderEducatorHistoryRow).join("")}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    `;
  }

  function renderAdminUsersView() {
    const filteredUsers = getFilteredAdminUsers();
    const selectedUser = getSelectedAdminUser();
    const counties = ["All", ...unique(state.adminUsers.map((user) => user.county))];
    const localLeads = ["All", ...unique(state.adminUsers.map((user) => user.localLead))];
    const roles = ["All", ...state.adminRoles.map((role) => role.name)];
    const activeUsers = state.adminUsers.filter((user) => user.status === "Active").length;
    const evaluatorUsers = state.adminUsers.filter((user) => user.roles.includes("role-evaluator")).length;
    const reviewerUsers = state.adminUsers.filter((user) => user.roles.includes("role-reviewer")).length;

    return `
      <section class="space-y-5">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          ${renderStatCard("Users", state.adminUsers.length, "users", "Administrative directory records")}
          ${renderStatCard("Active", activeUsers, "user-check", "Accounts that currently have access")}
          ${renderStatCard("Evaluators", evaluatorUsers, "clipboard-pen-line", "Observation-entry coverage staff")}
          ${renderStatCard("Reviewers", reviewerUsers, "list-checks", "Approval queue coverage staff")}
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 class="text-base font-semibold text-slate-950">User Directory</h2>
              <p class="mt-1 text-sm text-slate-600">Search, filter, and review system users, role assignments, status, and planning coverage details.</p>
            </div>
            <button data-action="create-demo-user" class="focus-ring inline-flex items-center gap-2 rounded-md bg-[#173063] px-3 py-2 text-sm font-medium text-white hover:bg-[#13274f]">
              <i data-lucide="user-plus" class="h-4 w-4"></i>
              Create Demo User
            </button>
          </div>
          <div class="grid gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3 lg:grid-cols-5">
            <label class="block lg:col-span-2">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Search users</span>
              <input data-admin-user-search value="${escapeAttribute(state.adminUserFilters.search)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" placeholder="Name, email, county, local lead, or role">
            </label>
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Role</span>
              <select data-admin-user-filter="role" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                ${roles.map((role) => `<option ${state.adminUserFilters.role === role ? "selected" : ""}>${role}</option>`).join("")}
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</span>
              <select data-admin-user-filter="status" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                ${["All", "Active", "Inactive", "Pending"].map((status) => `<option ${state.adminUserFilters.status === status ? "selected" : ""}>${status}</option>`).join("")}
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">County</span>
              <select data-admin-user-filter="county" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                ${counties.map((county) => `<option ${state.adminUserFilters.county === county ? "selected" : ""}>${county}</option>`).join("")}
              </select>
            </label>
            <label class="block lg:col-span-2">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Local Lead</span>
              <select data-admin-user-filter="localLead" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                ${localLeads.map((lead) => `<option ${state.adminUserFilters.localLead === lead ? "selected" : ""}>${lead}</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="grid gap-5 p-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
            <div class="overflow-auto scrollbar-thin">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-4 py-3">User</th>
                    <th class="px-4 py-3">Role</th>
                    <th class="px-4 py-3">Status</th>
                    <th class="px-4 py-3">County</th>
                    <th class="px-4 py-3">Local Lead</th>
                    <th class="px-4 py-3 text-right">Open</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${filteredUsers.map(renderAdminUserRow).join("") || renderEmptyRow("No users match the current filters.", 6)}
                </tbody>
              </table>
            </div>
            <section class="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              ${selectedUser ? renderAdminUserProfile(selectedUser) : `<div class="text-sm text-slate-500">Select a user to view their administrative profile.</div>`}
            </section>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h3 class="text-base font-semibold text-slate-950">Administrative Activity</h3>
            <p class="mt-1 text-sm text-slate-600">Audit trail for account creation, activation, role changes, and permission administration.</p>
          </div>
          <div class="divide-y divide-slate-100">
            ${state.adminAuditLog.slice(0, 8).map(renderAdminAuditRow).join("")}
          </div>
        </section>
      </section>
    `;
  }

  function renderAdminRolesView() {
    const selectedRole = getSelectedAdminRole();
    const adminEnabledRoles = state.adminRoles.filter((role) => role.permissions.administration).length;
    const planningEnabledRoles = state.adminRoles.filter((role) => role.permissions.planning).length;
    return `
      <section class="space-y-5">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          ${renderStatCard("Roles", state.adminRoles.length, "shield-check", "Configured security roles")}
          ${renderStatCard("Admin Access", adminEnabledRoles, "shield", "Roles that can manage administration")}
          ${renderStatCard("Planning Access", planningEnabledRoles, "calendar-days", "Roles that can view planning")}
          ${renderStatCard("Assigned Users", state.adminUsers.filter((user) => user.roles.length).length, "users-round", "Users with at least one assigned role")}
        </div>

        <div class="grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(340px,1.1fr)]">
          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-5 py-4">
              <h2 class="text-base font-semibold text-slate-950">Role Directory</h2>
              <p class="mt-1 text-sm text-slate-600">Available system roles and the capabilities they grant.</p>
            </div>
            <div class="divide-y divide-slate-100">
              ${state.adminRoles.map(renderAdminRoleCard).join("")}
            </div>
          </section>

          <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
            ${selectedRole ? renderAdminRoleDetail(selectedRole) : `<div class="p-5 text-sm text-slate-500">Select a role to review permissions and assignments.</div>`}
          </section>
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <h3 class="text-base font-semibold text-slate-950">User Access Summary</h3>
            <p class="mt-1 text-sm text-slate-600">Audit-friendly summary of how users, roles, and permissions are distributed across the system.</p>
          </div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-200 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Role</th>
                  <th class="px-5 py-3">Assigned Users</th>
                  <th class="px-5 py-3">Observation Entry</th>
                  <th class="px-5 py-3">Approval Queue</th>
                  <th class="px-5 py-3">Planning</th>
                  <th class="px-5 py-3">Facility Management</th>
                  <th class="px-5 py-3">Administration</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.adminRoles.map(renderRoleAccessSummaryRow).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    `;
  }

  function renderAdminMappingView() {
    const mapped = state.facilities.filter((facility) => facility.crosswalkId).length;
    return `
      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 class="text-base font-semibold text-slate-950">Data Mapping</h2>
            <p class="mt-1 text-sm text-slate-600">ELS identifiers, license numbers, classroom IDs, and ADE crosswalk IDs.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${mapped} mapped</span>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${state.facilities.length - mapped} unmapped</span>
          </div>
        </div>
        <div class="overflow-x-auto scrollbar-thin">
          <table class="min-w-full divide-y divide-slate-200 text-sm">
            <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-5 py-3">Facility</th>
                <th class="px-5 py-3">ELS Facility ID</th>
                <th class="px-5 py-3">License</th>
                <th class="px-5 py-3">Classroom IDs</th>
                <th class="px-5 py-3">ADE Crosswalk ID</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${state.facilities.map(renderMappingRow).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderAdminPlaceholder() {
    const tab = adminTabs.find((item) => item.id === state.activeAdminTab);
    return `
      <section class="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-600">
          <i data-lucide="${tab?.icon || "settings"}" class="h-6 w-6"></i>
        </div>
        <h2 class="mt-4 text-lg font-semibold text-slate-950">${escapeHtml(tab?.label || "Admin")}</h2>
        <p class="mx-auto mt-2 max-w-xl text-sm text-slate-600">Reserved for administrative configuration as the POC expands.</p>
      </section>
    `;
  }

  function renderHistoryView() {
    return `
      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="border-b border-slate-200 px-5 py-4">
          <h2 class="text-base font-semibold text-slate-950">Sync History</h2>
        </div>
        <div class="overflow-x-auto scrollbar-thin">
          <table class="min-w-full divide-y divide-slate-200 text-sm">
            <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-5 py-3">Run Time</th>
                <th class="px-5 py-3">Source</th>
                <th class="px-5 py-3">Added</th>
                <th class="px-5 py-3">Updated</th>
                <th class="px-5 py-3">Flagged</th>
                <th class="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${state.syncHistory.map(renderHistoryRow).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderObservationEntryPage() {
    if (state.activeEntryView === "detail") {
      const evaluation = getSelectedEvaluation();
      if (evaluation) return renderEvaluationDetailPage(evaluation);
      state.activeEntryView = "landing";
    }
    if (state.activeEntryView === "workspace") return renderObservationEntryWorkspace();
    return renderObservationEntryLanding();
  }

  function renderObservationEntryLanding() {
    const recentEvaluations = getRecentEvaluations();
    const draftRows = getObservationDraftRows();
    const selectedRecentIds = state.recentEvaluationGrid.selectedIds || [];
    const allRecentSelected = recentEvaluations.length > 0 && recentEvaluations.every((evaluation) => selectedRecentIds.includes(evaluation.id));

    return `
      <section class="space-y-5">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="grid gap-8 p-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.85fr)] xl:items-start">
            <div>
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Observation Entry</div>
              <h2 class="mt-1 text-xl font-semibold text-slate-950">Start a new observation submission</h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Use this workspace to set up an observation, enter the four cycle details, save the electronic evaluation copy, and attach that saved record back to the educator profile.</p>
            </div>
            <div class="space-y-5 xl:pl-2">
              <div class="space-y-3">
                <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">View Templates</div>
                <div class="flex flex-wrap gap-2">
                  ${observationTemplates.map((template) => `
                    <a href="${template.href}" target="_blank" rel="noreferrer" download class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      <i data-lucide="file-down" class="h-4 w-4"></i>
                      ${escapeHtml(template.label)}
                    </a>
                  `).join("")}
                </div>
                <p class="text-sm text-slate-500">Open, download, or print the scoring sheets before creating a new observation entry.</p>
              </div>
              <div class="flex w-full max-w-sm flex-col items-start gap-2">
                <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Create Observation</div>
                <button data-action="start-new-observation" class="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#173063] px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#13274f] sm:w-auto">
                  <i data-lucide="plus" class="h-4 w-4"></i>
                  <span>Enter New Observation</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 class="text-sm font-semibold text-slate-950">Recently Saved Evaluations</h3>
              <p class="mt-1 text-sm text-slate-500">Saved entries remain attached to the educator and are available from Facility Management and Approval Queue.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${recentEvaluations.length} saved</span>
              <button data-action="delete-selected-recent-evaluations" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 ${selectedRecentIds.length ? "" : "opacity-50"}" ${selectedRecentIds.length ? "" : "disabled"}>
                <i data-lucide="trash-2" class="h-4 w-4"></i>
                Remove Selected
              </button>
            </div>
          </div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-100 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">
                    <label class="inline-flex items-center gap-2 text-slate-500">
                      <input type="checkbox" data-toggle-all-recent-evaluations ${allRecentSelected ? "checked" : ""} class="h-4 w-4 rounded border-slate-300 text-[#173063] focus:ring-[#173063]">
                      <span>Select</span>
                    </label>
                  </th>
                  <th class="px-5 py-3">Educator</th>
                  <th class="px-5 py-3">Facility</th>
                  <th class="px-5 py-3">Observation Date</th>
                  <th class="px-5 py-3">Status</th>
                  <th class="px-5 py-3">Submitted</th>
                  <th class="px-5 py-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${recentEvaluations.map(renderRecentEvaluationRow).join("") || `<tr><td colspan="7" class="px-5 py-8 text-center text-sm text-slate-500">No saved evaluations yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </section>

        <details class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <summary class="cursor-pointer list-none px-5 py-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="text-sm font-semibold text-slate-950">Current Drafts</h3>
                <p class="mt-1 text-sm text-slate-500">Saved in-progress drafts can be reopened later so an evaluator can pause one entry and start another.</p>
              </div>
              <span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${draftRows.length} drafts</span>
            </div>
          </summary>
          <div class="border-t border-slate-200 overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-100 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Educator</th>
                  <th class="px-5 py-3">Facility</th>
                  <th class="px-5 py-3">Rubric</th>
                  <th class="px-5 py-3">Observation Date</th>
                  <th class="px-5 py-3">Updated</th>
                  <th class="px-5 py-3">Status</th>
                  <th class="px-5 py-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${draftRows.map(renderObservationDraftRow).join("") || `<tr><td colspan="7" class="px-5 py-8 text-center text-sm text-slate-500">No drafts are currently saved.</td></tr>`}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    `;
  }

  function renderObservationEntryWorkspace() {
    const draft = state.entryDraft;
    const facilityOptions = state.facilities.filter((facility) => facility.status === "Active");
    const employeeOptions = getFacilityEmployees(draft.facilityId);
    const selectedEmployee = employeeOptions.find((employee) => employee.id === draft.employeeId) || employeeOptions[0] || null;
    const classroom = selectedEmployee ? getClassroomById(selectedEmployee.classroomId) : null;
    const template = getEvaluationTemplate(draft.evaluationType);
    const isEditing = Boolean(state.editingEvaluationId);
    const activeEntryTab = state.entryUi.activeTab || "cycle-1";

    return `
      <section class="space-y-5">
        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <div>
              <h2 class="text-base font-semibold text-slate-950">Observation Entry</h2>
              <p class="mt-1 text-sm text-slate-600">${isEditing ? "Adjust the saved observation, then update the entry to keep the same record current." : "Start by setting up the evaluation, then move through each cycle tab to enter rubric scores, evidence, and final educator feedback."}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button data-action="save-evaluation" class="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[#173063] px-3 py-2 text-sm font-medium text-white hover:bg-[#13274f]">
                <i data-lucide="save" class="h-4 w-4"></i>
                ${isEditing ? "Update Observation Entry" : "Save Observation Entry"}
              </button>
              <button data-action="back-to-entry-landing" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <i data-lucide="arrow-left" class="h-4 w-4"></i>
                Back to Entry Home
              </button>
            </div>
          </div>
          <div class="space-y-4 p-5">
            <section class="space-y-4 rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Evaluation Setup</div>
              <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Facility</span>
                  <select data-entry-field="facilityId" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    ${facilityOptions.map((facility) => `<option value="${facility.id}" ${draft.facilityId === facility.id ? "selected" : ""}>${escapeHtml(facility.name)}</option>`).join("")}
                    <option value="__add_new_facility__">+ Add new facility</option>
                  </select>
                </label>
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Educator</span>
                  <select data-entry-field="employeeId" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    ${employeeOptions.map((employee) => `<option value="${employee.id}" ${draft.employeeId === employee.id ? "selected" : ""}>${escapeHtml(employee.name)}</option>`).join("")}
                    <option value="__add_new_educator__">+ Add new educator</option>
                  </select>
                </label>
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Evaluation Type</span>
                  <select data-entry-field="evaluationType" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    ${["Infant-Toddler", "Pre-K-3rd"].map((option) => `<option ${draft.evaluationType === option ? "selected" : ""}>${option}</option>`).join("")}
                  </select>
                </label>
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Observation Date</span>
                  <input data-entry-field="observationDate" type="date" value="${escapeAttribute(draft.observationDate)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                </label>
              </div>
              <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Evaluator</span>
                  <input data-entry-field="evaluatorName" value="${escapeAttribute(draft.evaluatorName)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Evaluator name">
                </label>
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Attachment / file label</span>
                  <input data-entry-field="attachmentLabel" value="${escapeAttribute(draft.attachmentLabel)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Cycle notes, scanned rubric, or evaluator packet">
                </label>
              </div>
              <div class="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
                ${selectedEmployee ? `Active classroom: <span class="font-medium text-slate-900">${escapeHtml(classroom?.name || "Unassigned")}</span> | Age group: <span class="font-medium text-slate-900">${escapeHtml(classroom?.ageGroup || "Missing")}</span> | Rubric: <span class="font-medium text-slate-900">${escapeHtml(getRubricSummaryText(draft.evaluationType))}</span>` : "Select an educator to begin."}
              </div>
              <section class="rounded-lg border border-dashed border-slate-300 p-4">
                <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div class="text-sm font-semibold text-slate-950">Attachments / Paper Copy Uploads</div>
                    <p class="mt-1 text-sm text-slate-500">Upload scanned pages or photos of the paper observation so the saved record includes the original source copy.</p>
                  </div>
                  <label class="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <i data-lucide="paperclip" class="h-4 w-4"></i>
                    Add files
                    <input data-entry-attachments type="file" multiple accept=".pdf,image/*" class="sr-only">
                  </label>
                </div>
                <div class="mt-4 space-y-2">
                  ${draft.attachments.length ? draft.attachments.map(renderDraftAttachmentRow).join("") : `<div class="rounded-md bg-slate-50 px-3 py-3 text-sm text-slate-500">No uploads added yet.</div>`}
                </div>
              </section>
            </section>

            <section class="rounded-lg border border-slate-200">
              <div class="border-b border-slate-200 px-4 py-3">
                <div class="flex flex-wrap items-center gap-2">
                  ${renderObservationEntryTabButton("cycle-1", "Cycle 1")}
                  ${renderObservationEntryTabButton("cycle-2", "Cycle 2")}
                  ${renderObservationEntryTabButton("cycle-3", "Cycle 3")}
                  ${renderObservationEntryTabButton("cycle-4", "Cycle 4")}
                  ${renderObservationEntryTabButton("summary", "Evaluation Feedback")}
                </div>
              </div>
              <div class="p-5">
                <div class="rounded-md bg-slate-50 px-3 py-3 text-sm text-slate-600">
                  ${selectedEmployee
                    ? `Observing <span class="font-medium text-slate-900">${escapeHtml(selectedEmployee.name)}</span> at <span class="font-medium text-slate-900">${escapeHtml(facilityOptions.find((facility) => facility.id === draft.facilityId)?.name || "Selected facility")}</span>${classroom?.name ? ` in <span class="font-medium text-slate-900">${escapeHtml(classroom.name)}</span>` : ""}.`
                    : "Select the facility and educator above to begin documenting the observation."}
                </div>
                <div class="mt-4">
                  ${activeEntryTab === "summary"
                    ? renderObservationSummaryTabPanel(draft, isEditing)
                    : renderObservationCycleTabPanel(draft.cycles[Math.max(0, Number(activeEntryTab.split("-")[1]) - 1)], Math.max(0, Number(activeEntryTab.split("-")[1]) - 1), template)}
                </div>
              </div>
            </section>
          </div>
        </section>
      </section>
    `;
  }

  function renderObservationEntryTabButton(tabId, label) {
    const active = state.entryUi.activeTab === tabId;
    return `
      <button data-entry-tab="${tabId}" class="focus-ring inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition ${active ? "border-[#173063] bg-[#173063] text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}">
        ${escapeHtml(label)}
      </button>
    `;
  }

  function renderObservationCycleTabPanel(cycle, index, template) {
    if (!cycle) return "";
    const scoredCount = template.filter((item) => cycle.scores[item.key]).length;
    const countFields = getCycleCountFields(state.entryDraft.evaluationType);
    const domains = getTemplateDomains(template);
    return `
      <section class="space-y-4">
        <div class="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0">
            <h3 class="text-sm font-semibold text-slate-950">Cycle ${cycle.cycleNumber}</h3>
            <p class="mt-1 text-sm text-slate-500">${cycle.startTime || cycle.endTime ? `${escapeHtml(cycle.startTime || "--:--")} - ${escapeHtml(cycle.endTime || "--:--")}` : "No time entered yet"} | ${scoredCount} of ${template.length} rubric areas scored</p>
          </div>
          <div class="rounded-md bg-slate-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            Cycle workspace
          </div>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Start</span>
            <input data-cycle-field="startTime" data-cycle-index="${index}" type="time" value="${escapeAttribute(cycle.startTime)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
          </label>
          <label class="block">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">End</span>
            <input data-cycle-field="endTime" data-cycle-index="${index}" type="time" value="${escapeAttribute(cycle.endTime)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
          </label>
        </div>
        <div class="grid gap-3 sm:grid-cols-${countFields.length === 3 ? "3" : "2"}">
          ${countFields.map((field) => `
            <label class="block">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(field.label)}</span>
              <input data-cycle-field="${field.key}" data-cycle-index="${index}" value="${escapeAttribute(cycle[field.key] || "")}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="${escapeAttribute(field.placeholder)}">
            </label>
          `).join("")}
        </div>
        <label class="block">
          <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Cycle focus</span>
          <input data-cycle-field="focus" data-cycle-index="${index}" value="${escapeAttribute(cycle.focus)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="What was the main focus during this cycle?">
        </label>
        <div class="space-y-4">
          ${domains.map((domain) => renderObservationDomainSection(domain, template.filter((item) => item.domain === domain), cycle, index)).join("")}
        </div>
        <label class="block">
          <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Additional notes / evidence</span>
          <textarea data-cycle-field="evidence" data-cycle-index="${index}" rows="6" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Capture observation evidence, contextual notes, and anything from the paper score sheet that should travel with this cycle.">${escapeHtml(cycle.evidence)}</textarea>
        </label>
      </section>
    `;
  }

  function renderObservationDomainSection(domain, items, cycle, index) {
    return `
      <section class="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
        <div class="mb-3 text-sm font-semibold text-slate-950">${escapeHtml(domain)}</div>
        <div class="grid gap-3 sm:grid-cols-2">
          ${items.map((item) => `
            <label class="block rounded-md border border-slate-200 bg-white p-3">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(item.label)}</span>
              <select data-cycle-score="${item.key}" data-cycle-index="${index}" class="focus-ring mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                <option value="">Select score</option>
                ${["1","2","3","4","5","6","7"].map((score) => `<option value="${score}" ${cycle.scores[item.key] === score ? "selected" : ""}>${score}</option>`).join("")}
              </select>
              <div class="mt-2 text-xs leading-5 text-slate-500">${escapeHtml(item.indicators.join(" | "))}</div>
            </label>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderObservationSummaryTabPanel(draft, isEditing) {
    return `
      <section class="space-y-4">
        <div>
          <div class="text-sm font-semibold text-slate-950">Educator Next Steps & Actions</div>
          <p class="mt-1 text-sm text-slate-500">Use this final section to summarize strengths, opportunities, and concrete follow-up actions from across all four cycles.</p>
        </div>
        <label class="block">
          <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Action-oriented feedback</span>
          <textarea data-entry-field="overallSummary" rows="8" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Capture strengths, learnings, opportunities to improve, and the next actions the educator should focus on after this observation.">${escapeHtml(draft.overallSummary)}</textarea>
        </label>
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm text-slate-500">${isEditing ? "Saving updates the existing observation and keeps it linked to the educator record." : "Saving creates the electronic observation copy and links it to the educator record."}</p>
          <button data-action="save-evaluation" class="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[#173063] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#13274f]">
            <i data-lucide="save" class="h-4 w-4"></i>
            ${isEditing ? "Update Observation Entry" : "Save Observation Entry"}
          </button>
        </div>
      </section>
    `;
  }

  function renderEvaluationDetailPage(evaluation) {
    const employee = seedEmployees.find((item) => item.id === evaluation.employeeId);
    const facility = state.facilities.find((item) => item.id === evaluation.facilityId);
    const classroom = getClassroomById(evaluation.classroomId);
    const template = getEvaluationTemplate(evaluation.evaluationType);
    const reviewContext = state.evaluationReturn.main === "approval";
    const activeDetailTab = state.evaluationDetailUi.activeTab || "cycle-1";
    const averageScore = getEvaluationAverageScore(evaluation);
    const latestReviewerFeedback = getLatestReviewerFeedback(evaluation);

    return `
      <section class="space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <button data-action="back-to-evaluation-origin" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="arrow-left" class="h-4 w-4"></i>
            Back
          </button>
          ${reviewContext && evaluation.status === "In Review" ? `
            <button data-approval-decision="approve" data-evaluation-id="${evaluation.id}" class="focus-ring inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700">
              <i data-lucide="check" class="h-4 w-4"></i>
              Approve
            </button>
            <button data-approval-decision="return" data-evaluation-id="${evaluation.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100">
              <i data-lucide="rotate-ccw" class="h-4 w-4"></i>
              Return
            </button>
          ` : ""}
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-start lg:justify-between">
            <div class="min-w-0">
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Electronic Evaluation Copy</div>
              <h2 class="mt-1 text-xl font-semibold text-slate-950">${escapeHtml(employee?.name || "Educator")}</h2>
              <p class="mt-1 text-sm text-slate-500">${escapeHtml(evaluation.evaluationType)} | ${formatDate(evaluation.observationDate)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${renderObservationQueueStatus(evaluation.status)}
              <span class="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${template.length} rubric areas</span>
            </div>
          </div>
          <div class="grid gap-5 p-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Evaluation Information</div>
              <dl class="mt-3 grid gap-3 sm:grid-cols-2">
                ${renderMiniDefinition("Educator", employee?.name || "Unknown")}
                ${renderMiniDefinition("Facility", facility?.name || "Unknown")}
                ${renderMiniDefinition("Classroom", classroom?.name || "Unknown")}
                ${renderMiniDefinition("Age Group", classroom?.ageGroup || "Missing")}
                ${renderMiniDefinition("Evaluator", evaluation.evaluatorName)}
                ${renderMiniDefinition("Evaluator Role", evaluation.evaluatorRole || "Class Observer")}
                ${renderMiniDefinition("Submitted", formatDateTime(evaluation.submittedAt))}
                ${renderMiniDefinition("Attachment", evaluation.attachmentLabel || "Not provided")}
              </dl>
            </section>
            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Educator Next Steps & Actions</div>
              <div class="mt-3 grid gap-3 sm:grid-cols-2">
                ${renderMiniDefinition("Average Score", averageScore)}
                ${renderMiniDefinition("Cycles Entered", evaluation.cyclesData?.length || 0)}
              </div>
              <div class="mt-3 rounded-md bg-slate-50 px-3 py-3 text-sm leading-6 text-slate-700">${escapeHtml(evaluation.overallSummary || "No educator next steps or action items were entered.")}</div>
              ${latestReviewerFeedback ? `
                <div class="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-3 text-sm leading-6 text-amber-900">
                  <div class="text-xs font-semibold uppercase tracking-wide text-amber-800">Latest Reviewer Feedback</div>
                  <div class="mt-1">${escapeHtml(latestReviewerFeedback)}</div>
                </div>
              ` : ""}
            </section>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 px-5 py-4">
            <div class="flex flex-wrap gap-2">
              ${evaluation.cyclesData.map((cycle, index) => renderEvaluationDetailTab(`cycle-${index + 1}`, `Cycle ${cycle.cycleNumber}`, activeDetailTab)).join("")}
              ${renderEvaluationDetailTab("summary", "Evaluation Feedback", activeDetailTab)}
              ${renderEvaluationDetailTab("attachments", `Attachments (${evaluation.attachments.length})`, activeDetailTab)}
            </div>
          </div>
          <div class="p-5">
            <div class="rounded-md bg-slate-50 px-3 py-3 text-sm text-slate-600">
              Observing <span class="font-medium text-slate-900">${escapeHtml(employee?.name || "Educator")}</span> at <span class="font-medium text-slate-900">${escapeHtml(facility?.name || "Facility")}</span>${classroom?.name ? ` in <span class="font-medium text-slate-900">${escapeHtml(classroom.name)}</span>` : ""}.
            </div>
            <div class="mt-4">
              ${renderEvaluationDetailPanel(evaluation, template, activeDetailTab, averageScore, latestReviewerFeedback)}
            </div>
          </div>
        </section>
      </section>
    `;
  }

  function renderEvaluationDetailTab(tabId, label, activeTab) {
    const active = tabId === activeTab;
    return `
      <button data-evaluation-detail-tab="${tabId}" class="focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950"}">
        ${escapeHtml(label)}
      </button>
    `;
  }

  function renderEvaluationAttachmentsPanel(evaluation) {
    if (!evaluation.attachments.length) {
      return `<div class="rounded-md bg-slate-50 px-4 py-4 text-sm text-slate-500">No paper copies or uploaded attachments were included with this observation.</div>`;
    }
    return `
      <section class="space-y-3">
        <div class="text-sm text-slate-500">Uploaded paper copies and supporting images saved with this observation record.</div>
        ${evaluation.attachments.map(renderSavedAttachmentRow).join("")}
      </section>
    `;
  }

  function renderEvaluationDetailPanel(evaluation, template, activeDetailTab, averageScore, latestReviewerFeedback) {
    if (activeDetailTab === "attachments") {
      return renderEvaluationAttachmentsPanel(evaluation);
    }
    if (activeDetailTab === "summary") {
      return renderEvaluationSummaryTabPanel(evaluation, averageScore, latestReviewerFeedback);
    }
    const cycleIndex = Math.max(0, Number((activeDetailTab || "cycle-1").split("-")[1]) - 1);
    return renderEvaluationCyclePanel(evaluation.cyclesData[cycleIndex], template, cycleIndex, evaluation.evaluationType);
  }

  function renderEvaluationSummaryTabPanel(evaluation, averageScore, latestReviewerFeedback) {
    return `
      <section class="space-y-4">
        <div>
          <div class="text-sm font-semibold text-slate-950">Educator Next Steps & Actions</div>
          <p class="mt-1 text-sm text-slate-500">This final summary captures the main coaching themes, strengths, and follow-up actions from the completed observation.</p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          ${renderMiniDefinition("Average Score", averageScore)}
          ${renderMiniDefinition("Cycles Entered", evaluation.cyclesData?.length || 0)}
        </div>
        <div class="rounded-md border border-slate-200 bg-white px-4 py-4 text-sm leading-6 text-slate-700">${escapeHtml(evaluation.overallSummary || "No educator next steps or action items were entered.")}</div>
        ${latestReviewerFeedback ? `
          <div class="rounded-md border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-6 text-amber-900">
            <div class="text-xs font-semibold uppercase tracking-wide text-amber-800">Latest Reviewer Feedback</div>
            <div class="mt-1">${escapeHtml(latestReviewerFeedback)}</div>
          </div>
        ` : ""}
      </section>
    `;
  }

  function renderEvaluationCyclePanel(cycle, template, index, evaluationType) {
    if (!cycle) return "";
    const timeRange = cycle.startTime && cycle.endTime ? `${cycle.startTime} - ${cycle.endTime}` : "Time not entered";
    const scoredCount = template.filter((item) => cycle.scores[item.key]).length;
    const countFields = getCycleCountFields(evaluationType);
    const domains = getTemplateDomains(template);
    return `
      <section class="space-y-4">
        <div class="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-slate-950">Cycle ${cycle.cycleNumber}</div>
            <div class="mt-1 text-sm text-slate-500">${escapeHtml(timeRange)} | ${scoredCount}/${template.length} rubric areas scored</div>
          </div>
          <div class="rounded-md bg-slate-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
            Cycle workspace
          </div>
        </div>
        <div class="grid gap-3 sm:grid-cols-3">
          ${renderMiniDefinition("Start", cycle.startTime || "Not entered")}
          ${renderMiniDefinition("End", cycle.endTime || "Not entered")}
          ${renderMiniDefinition("Focus", cycle.focus || "Not entered")}
        </div>
        <div class="grid gap-3 sm:grid-cols-${countFields.length === 3 ? "3" : "2"}">
          ${countFields.map((field) => renderMiniDefinition(field.label, cycle[field.key] || "Not entered")).join("")}
        </div>
        <div class="space-y-4">
          ${domains.map((domain) => `
            <section class="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div class="mb-3 text-sm font-semibold text-slate-950">${escapeHtml(domain)}</div>
              <div class="grid gap-3 sm:grid-cols-2">
                ${template.filter((item) => item.domain === domain).map((item) => `
                  <div class="rounded-md border border-slate-200 bg-white p-3">
                    <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(item.label)}</div>
                    <div class="mt-2 text-sm font-medium text-slate-950">${escapeHtml(cycle.scores[item.key] || "Not scored")}</div>
                    <div class="mt-2 text-xs leading-5 text-slate-500">${escapeHtml(item.indicators.join(" | "))}</div>
                  </div>
                `).join("")}
              </div>
            </section>
          `).join("")}
        </div>
        <div class="rounded-md bg-slate-50 px-3 py-3 text-sm leading-6 text-slate-700">${escapeHtml(cycle.evidence || "No evidence notes entered for this cycle.")}</div>
      </section>
    `;
  }

  function renderFuturePage() {
    const tabs = futureTabs[state.activeMain] || [];
    return `
      <section class="space-y-5">
        <div class="rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
          <nav class="flex gap-1 overflow-x-auto scrollbar-thin" aria-label="Secondary navigation">
            ${tabs.map((label, index) => `
              <button class="focus-ring inline-flex shrink-0 items-center rounded-md px-3 py-2 text-sm font-medium ${index === 0 ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}">${label}</button>
            `).join("")}
          </nav>
        </div>
        <div class="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-600">
            <i data-lucide="${mainNav.find((item) => item.id === state.activeMain)?.icon || "panel-top"}" class="h-6 w-6"></i>
          </div>
          <h2 class="mt-4 text-lg font-semibold text-slate-950">${currentMainLabel()}</h2>
          <p class="mx-auto mt-2 max-w-xl text-sm text-slate-600">This workspace is reserved in the navigation model so the facility foundation can expand into the remaining ADE observation workflows.</p>
          <button data-main-nav="facility" class="focus-ring mt-5 inline-flex items-center gap-2 rounded-md bg-ade-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-ade-700">
            <i data-lucide="building-2" class="h-4 w-4"></i>
            Return to Facility Management
          </button>
        </div>
      </section>
    `;
  }

  function renderStatCard(label, value, icon, caption) {
    return `
      <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-sm font-medium text-slate-500">${label}</div>
            <div class="mt-2 text-3xl font-semibold tabular text-slate-950">${value}</div>
          </div>
          <div class="flex h-10 w-10 items-center justify-center rounded-md bg-ade-50 text-ade-700">
            <i data-lucide="${icon}" class="h-5 w-5"></i>
          </div>
        </div>
        <div class="mt-3 text-sm text-slate-500">${caption}</div>
      </section>
    `;
  }

  function renderDefinitionRow(label, value) {
    return `
      <div class="flex items-center justify-between gap-4 px-5 py-3 text-sm">
        <dt class="text-slate-500">${label}</dt>
        <dd class="text-right font-medium text-slate-950">${value}</dd>
      </div>
    `;
  }

  function renderAttentionHeader(sortKey, label) {
    const active = state.attentionGrid.sortKey === sortKey;
    const icon = active && state.attentionGrid.sortDirection === "asc" ? "chevron-up" : active ? "chevron-down" : "chevrons-up-down";
    return `
      <th class="border-b border-slate-200 px-4 py-3">
        <button data-attention-sort="${sortKey}" class="focus-ring inline-flex items-center gap-1 rounded px-1 py-0.5 text-left hover:bg-slate-200/70 ${active ? "text-slate-950" : ""}">
          ${label}
          <i data-lucide="${icon}" class="h-3.5 w-3.5"></i>
        </button>
      </th>
    `;
  }

  function renderAttentionRow(facility) {
    const issues = getFacilityIssues(facility);
    const issue = issues[0] || { label: facility.status === "Active" ? "Review needed" : "Inactive license" };
    const reviewed = Boolean(state.validationReviews[facility.id]);
    const observationStatus = getObservationEntryUseStatus(facility);
    const guidance = getAttentionNextStep(facility, issue);
    return `
      <tr class="group border-b border-slate-100 hover:bg-ade-50/50">
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(facility.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(facility.provider)} | ${escapeHtml(facility.site)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 font-mono text-xs text-slate-600">${escapeHtml(facility.elsFacilityId || "Missing")}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${escapeHtml(facility.localLead || "Missing")}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${escapeHtml(facility.county || "Missing")}</td>
        <td class="border-b border-slate-100 px-4 py-3">${renderStatusBadge(facility.status)}</td>
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="flex flex-wrap items-center gap-2">
            ${renderObservationEntryBadge(observationStatus)}
            ${reviewed ? `<span class="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Reviewed</span>` : ""}
          </div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">
          <div class="flex items-start gap-2">
            <i data-lucide="triangle-alert" class="mt-0.5 h-4 w-4 shrink-0 text-amber-500"></i>
            <div>
              <div class="font-medium text-slate-900">${escapeHtml(issue.label)}</div>
              <div class="text-xs text-slate-500">${escapeHtml(issue.detail || observationStatus.description)}</div>
            </div>
          </div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 tabular text-slate-700">${facility.classrooms.length}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-right">
          <div class="flex flex-col items-end gap-2">
            <div class="max-w-48 text-right text-xs leading-5 text-slate-500">${escapeHtml(guidance)}</div>
            <button data-select-facility="${facility.id}" data-go-tab="directory" class="focus-ring inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="panel-right-open" class="h-3.5 w-3.5"></i>
              View Details
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  function getObservationEntryUseStatus(facility) {
    const issues = getFacilityIssues(facility);
    const labels = issues.map((issue) => issue.label.toLowerCase());
    if (facility.status !== "Active") {
      return {
        label: "Historical only",
        tone: "slate",
        description: "Inactive facilities should remain available for history, but not for new observations."
      };
    }
    if (labels.some((label) => label.includes("classroom age group") || label.includes("no classrooms") || label.includes("els facility id"))) {
      return {
        label: "Cannot start observation",
        tone: "red",
        description: "Observation Entry needs a valid facility, classroom, and age group."
      };
    }
    return {
      label: "Hold before use",
      tone: "amber",
      description: "The facility should be reviewed before it is used for a new observation."
    };
  }

  function renderObservationEntryBadge(status) {
    const classes = {
      red: "bg-red-50 text-red-700 ring-red-600/20",
      amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
      slate: "bg-slate-100 text-slate-600 ring-slate-500/20"
    };
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${classes[status.tone] || classes.amber}">${escapeHtml(status.label)}</span>`;
  }

  function getAttentionNextStep(facility, issue) {
    const label = `${issue.label || ""}`.toLowerCase();
    if (facility.status !== "Active") return "Do not use for new observations; keep for historical reporting.";
    if (label.includes("crosswalk")) return "Admin mapping is needed before this record is fully connected.";
    if (label.includes("local status")) return "Local review is needed before this facility should be used.";
    if (label.includes("classroom age group")) return "Wait for ELS classroom data correction before observation entry.";
    if (label.includes("license") || label.includes("els") || label.includes("local lead") || label.includes("county") || label.includes("no classrooms")) {
      return "Correct the source data in ELS, then run sync.";
    }
    return "Review the facility details before using it for observation entry.";
  }

  function renderFilters() {
    return `
      <div class="grid gap-3 border-b border-slate-200 p-5 md:grid-cols-4">
        <label class="block md:col-span-1">
          <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">Search</span>
          <input data-filter="search" value="${escapeAttribute(state.filters.search)}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="Facility, provider, ELS ID, contact">
        </label>
        ${renderFilterSelect("localLead", "Local Lead", ["All", ...unique(state.facilities.map((facility) => facility.localLead))])}
        ${renderFilterSelect("status", "Status", ["All", "Active", "Inactive"])}
        ${renderFilterSelect("readiness", "Visit Need", ["All", "Due Soon", "Scheduled", "On Track", "Historical"])}
      </div>
    `;
  }

  function renderFilterSelect(key, label, options) {
    const selectedValue = options.includes(state.filters[key]) ? state.filters[key] : options[0];
    return `
      <label class="block">
        <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${label}</span>
        <select data-filter="${key}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800">
          ${options.map((option) => `<option value="${escapeAttribute(option)}" ${selectedValue === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function renderRosterMetric(label, value) {
    return `
      <div class="rounded-md bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
        <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">${label}</div>
        <div class="mt-1 text-xl font-semibold tabular text-slate-950">${value}</div>
      </div>
    `;
  }

  function renderApprovalFilterSelect(key, label, options) {
    const selectedValue = options.includes(state.approvalGrid[key]) ? state.approvalGrid[key] : options[0];
    return `
      <label class="block">
        <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${label}</span>
        <select data-approval-filter="${key}" class="focus-ring mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800">
          ${options.map((option) => `<option value="${escapeAttribute(option)}" ${selectedValue === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function renderApprovalHeader(sortKey, label) {
    const active = state.approvalGrid.sortKey === sortKey;
    const icon = active && state.approvalGrid.sortDirection === "asc" ? "chevron-up" : active ? "chevron-down" : "chevrons-up-down";
    return `
      <th class="border-b border-slate-200 px-4 py-3">
        <button data-approval-sort="${sortKey}" class="focus-ring inline-flex items-center gap-1 rounded px-1 py-0.5 text-left hover:bg-slate-200/70 ${active ? "text-slate-950" : ""}">
          ${label}
          <i data-lucide="${icon}" class="h-3.5 w-3.5"></i>
        </button>
      </th>
    `;
  }

  function renderRosterHeader(sortKey, label) {
    const active = state.rosterGrid.sortKey === sortKey;
    const icon = active && state.rosterGrid.sortDirection === "asc" ? "chevron-up" : active ? "chevron-down" : "chevrons-up-down";
    return `
      <th class="border-b border-slate-200 px-4 py-3">
        <button data-roster-sort="${sortKey}" class="focus-ring inline-flex items-center gap-1 rounded px-1 py-0.5 text-left hover:bg-slate-200/70 ${active ? "text-slate-950" : ""}">
          ${label}
          <i data-lucide="${icon}" class="h-3.5 w-3.5"></i>
        </button>
      </th>
    `;
  }

  function renderFacilityRow(facility, selectedFacilityId = state.selectedFacilityId) {
    const active = facility.id === selectedFacilityId;
    const plan = getFacilityObservationPlan(facility);
    const contact = getPrimaryContact(facility);
    return `
      <tr class="${active ? "bg-ade-50/60" : "hover:bg-slate-50"}">
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(facility.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(facility.provider)} | ${escapeHtml(facility.site)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 font-mono text-xs text-slate-600">${escapeHtml(facility.elsFacilityId)}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-600">
          <div>${escapeHtml(facility.localLead)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(facility.county)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-600">
          <div class="font-medium text-slate-800">${escapeHtml(contact.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(contact.email)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="tabular font-medium text-slate-950">${plan.required}</div>
          <div class="text-xs text-slate-500">${escapeHtml(plan.frequency)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3">${renderRemainingBadge(plan.remaining)}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">
          <div>${plan.nextDue ? formatDate(plan.nextDue) : "Not scheduled"}</div>
          <div class="text-xs text-slate-500">${escapeHtml(getVisitNeed(facility, plan))}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-right">
          <button data-select-facility="${facility.id}" class="focus-ring inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="panel-right-open" class="h-3.5 w-3.5"></i>
            Open
          </button>
        </td>
      </tr>
    `;
  }

  function renderRemainingBadge(remaining) {
    const classes = remaining === 0
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : remaining <= 1
        ? "bg-amber-50 text-amber-700 ring-amber-600/20"
        : "bg-red-50 text-red-700 ring-red-600/20";
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium tabular ring-1 ring-inset ${classes}">${remaining} remaining</span>`;
  }

  function getRosterStats(facilities) {
    return facilities.reduce((stats, facility) => {
      const plan = getFacilityObservationPlan(facility);
      stats.facilities += 1;
      stats.required += plan.required;
      stats.completed += plan.completed;
      stats.remaining += plan.remaining;
      return stats;
    }, { facilities: 0, required: 0, completed: 0, remaining: 0 });
  }

  function getFacilityObservationPlan(facility) {
    const configured = getConfiguredObservationPlan(facility);
    const completed = configured.completed ?? facility.classrooms.filter((classroom) => classroom.lastObservation).length;
    return {
      required: configured.required,
      completed,
      remaining: Math.max(configured.required - completed, 0),
      nextDue: configured.nextDue,
      frequency: configured.frequency
    };
  }

  function getConfiguredObservationPlan(facility) {
    const plans = {
      "fac-10017": { required: 5, completed: 3, nextDue: "2026-06-24", frequency: "Quarterly" },
      "fac-10280": { required: 3, completed: 1, nextDue: "2026-06-18", frequency: "Quarterly" },
      "fac-10745": { required: 3, completed: 1, nextDue: "2026-07-02", frequency: "Semiannual" },
      "fac-11005": { required: 2, completed: 0, nextDue: "2026-06-20", frequency: "Initial visit" },
      "fac-11892": { required: 0, completed: 1, nextDue: "", frequency: "Historical only" },
      "fac-12155": { required: 2, completed: 0, nextDue: "2026-07-10", frequency: "Initial visit" }
    };
    return plans[facility.id] || { required: Math.max(facility.classrooms?.length || 1, 1), completed: undefined, nextDue: "", frequency: "Quarterly" };
  }

  function getEvaluationTemplate(evaluationType) {
    if (normalizeEvaluationTypeValue(evaluationType) === "Pre-K-3rd") {
      return [
        { key: "positiveClimate", label: "Positive Climate", domain: "Emotional Support", indicators: ["Relationships", "Enjoyment", "Positive Communication", "Respect"] },
        { key: "negativeClimate", label: "Negative Climate", domain: "Emotional Support", indicators: ["Expressed Negativity", "Punitive Control", "Disrespect", "Severe Negativity"] },
        { key: "educatorSensitivity", label: "Educator Sensitivity", domain: "Emotional Support", indicators: ["Awareness", "Responsiveness", "Problem Resolution", "Child Comfort"] },
        { key: "regardForChildPerspectives", label: "Regard for Child Perspectives", domain: "Emotional Support", indicators: ["Child-centered", "Support for autonomy and leadership", "Child expression", "Allows movement"] },
        { key: "behaviorManagement", label: "Behavior Management", domain: "Classroom Organization", indicators: ["Behavior expectations", "Proactive", "Redirection of behavior", "Child behavior"] },
        { key: "productivity", label: "Productivity", domain: "Classroom Organization", indicators: ["Opportunities for learning", "Routines", "Transitions", "Preparation"] },
        { key: "instructionalLearningFormats", label: "Instructional Learning Formats", domain: "Classroom Organization", indicators: ["Effective facilitation", "Variation in approach", "Child interest", "Clarity of learning objectives"] },
        { key: "conceptDevelopment", label: "Concept Development", domain: "Instructional Support", indicators: ["Analysis and reasoning", "Creativity", "Integration", "Connections to everyday lives"] },
        { key: "qualityOfFeedback", label: "Quality of Feedback", domain: "Instructional Support", indicators: ["Scaffolding", "Feedback loops", "Prompting thought processes", "Providing information", "Encouragement and affirmation"] },
        { key: "languageModeling", label: "Language Modeling", domain: "Instructional Support", indicators: ["Frequent conversation", "Open-ended prompts", "Communication extensions", "Narration", "Advanced language"] }
      ];
    }
    return [
      { key: "positiveClimate", label: "Positive Climate", domain: "Emotional and Behavioral Support", indicators: ["Relationships", "Enjoyment", "Positive Communication", "Respect"] },
      { key: "negativeClimate", label: "Negative Climate", domain: "Emotional and Behavioral Support", indicators: ["Expressed Negativity", "Punitive Control", "Disrespect", "Severe Negativity"] },
      { key: "educatorSensitivity", label: "Educator Sensitivity", domain: "Emotional and Behavioral Support", indicators: ["Awareness", "Responsiveness", "Child Comfort"] },
      { key: "regardForChildPerspectives", label: "Regard for Child Perspectives", domain: "Emotional and Behavioral Support", indicators: ["Child-centered", "Support for Autonomy", "Child Movement and Expression"] },
      { key: "behaviorGuidance", label: "Behavior Guidance", domain: "Emotional and Behavioral Support", indicators: ["Behavior Foundations", "Proactive", "Redirection of Behavior"] },
      { key: "facilitatedExploration", label: "Facilitated Exploration", domain: "Engaged Support for Learning", indicators: ["Effective Facilitation", "Child Interest", "Enhanced Learning", "Scaffolding"] },
      { key: "languageModeling", label: "Language Modeling", domain: "Engaged Support for Learning", indicators: ["Frequent Exchanges", "Communication Extensions", "Narration", "Advanced Language"] }
    ];
  }

  function getTemplateDomains(template) {
    return unique(template.map((item) => item.domain));
  }

  function getRubricSummaryText(evaluationType) {
    const template = getEvaluationTemplate(evaluationType);
    const domains = getTemplateDomains(template);
    return `${domains.join(", ")} (${template.length} dimensions)`;
  }

  function getCycleCountFields(evaluationType) {
    if (normalizeEvaluationTypeValue(evaluationType) === "Pre-K-3rd") {
      return [
        { key: "adultCount", label: "Number of Adults", placeholder: "Adults present" },
        { key: "childCount", label: "Number of Children", placeholder: "Children present" }
      ];
    }
    return [
      { key: "adultCount", label: "Number of Adults", placeholder: "Adults present" },
      { key: "childrenAwake", label: "Number of Children Awake", placeholder: "Awake children" },
      { key: "childrenAsleep", label: "Number of Children Asleep", placeholder: "Asleep children" }
    ];
  }

  function getLegacyScoreFallback(evaluationType, scoreKey, existingScores = {}) {
    const type = normalizeEvaluationTypeValue(evaluationType);
    const preKFallbacks = {
      positiveClimate: existingScores.emotionalSupport,
      negativeClimate: existingScores.emotionalSupport,
      educatorSensitivity: existingScores.emotionalSupport,
      regardForChildPerspectives: existingScores.emotionalSupport,
      behaviorManagement: existingScores.classroomOrganization,
      productivity: existingScores.classroomOrganization,
      instructionalLearningFormats: existingScores.classroomOrganization,
      conceptDevelopment: existingScores.instructionalSupport,
      qualityOfFeedback: existingScores.instructionalSupport,
      languageModeling: existingScores.instructionalSupport
    };
    const infantFallbacks = {
      positiveClimate: existingScores.relationalClimate || existingScores.teacherSensitivity,
      negativeClimate: existingScores.relationalClimate,
      educatorSensitivity: existingScores.teacherSensitivity || existingScores.relationalClimate,
      regardForChildPerspectives: existingScores.relationalClimate,
      behaviorGuidance: existingScores.relationalClimate,
      facilitatedExploration: existingScores.facilitatedExploration,
      languageModeling: existingScores.languageSupport
    };
    const fallbacks = type === "Pre-K-3rd" ? preKFallbacks : infantFallbacks;
    return fallbacks[scoreKey] || "";
  }

  function getSuggestedEvaluationTypeForAgeGroup(ageGroup) {
    const group = `${ageGroup || ""}`.toLowerCase();
    if (group.includes("infant") || group.includes("toddler")) return "Infant-Toddler";
    return "Pre-K-3rd";
  }

  function buildCycleDrafts(evaluationType, existingCycles = []) {
    const template = getEvaluationTemplate(evaluationType);
    return Array.from({ length: 4 }, (_, index) => {
      const existing = existingCycles[index] || {};
      const scores = {};
      template.forEach((item) => {
        scores[item.key] = existing.scores?.[item.key] || getLegacyScoreFallback(evaluationType, item.key, existing.scores || {});
      });
      return {
        cycleNumber: index + 1,
        startTime: existing.startTime || "",
        endTime: existing.endTime || "",
        adultCount: existing.adultCount || "",
        childCount: existing.childCount || "",
        childrenAwake: existing.childrenAwake || "",
        childrenAsleep: existing.childrenAsleep || "",
        focus: existing.focus || "",
        evidence: existing.evidence || "",
        scores
      };
    });
  }

  function createEntryDraft(overrides = {}) {
    const defaultFacilityId = overrides.facilityId || seedFacilities[0]?.id || "";
    const defaultEmployee = seedEmployees.find((employee) => employee.facilityId === defaultFacilityId) || seedEmployees[0];
    const employeeId = overrides.employeeId || defaultEmployee?.id || "";
    const classroom = seedFacilities
      .flatMap((facility) => facility.classrooms)
      .find((item) => item.id === (defaultEmployee?.classroomId || ""));
    const evaluationType = overrides.evaluationType || getSuggestedEvaluationTypeForAgeGroup(classroom?.ageGroup);
    return {
      facilityId: defaultFacilityId,
      employeeId,
      evaluationType,
      observationDate: overrides.observationDate || "2026-06-11",
      evaluatorName: overrides.evaluatorName || "ADE Evaluator",
      attachmentLabel: overrides.attachmentLabel || "",
      attachments: normalizeAttachments(overrides.attachments || []),
      overallSummary: overrides.overallSummary || "",
      cycles: buildCycleDrafts(evaluationType, overrides.cycles)
    };
  }

  function isDraftMeaningful(draft) {
    if (!draft) return false;
    if ((draft.overallSummary || "").trim()) return true;
    if ((draft.attachments || []).length) return true;
    if ((draft.attachmentLabel || "").trim()) return true;
    return (draft.cycles || []).some((cycle) => {
      if (cycle.startTime || cycle.endTime || cycle.focus || cycle.evidence) return true;
      if (cycle.adultCount || cycle.childCount || cycle.childrenAwake || cycle.childrenAsleep) return true;
      return Object.values(cycle.scores || {}).some(Boolean);
    });
  }

  function buildObservationDraftRecord(draft, draftId = `draft-${Date.now()}`) {
    const employee = seedEmployees.find((item) => item.id === draft.employeeId);
    const facility = state.facilities.find((item) => item.id === draft.facilityId);
    const classroom = employee ? getClassroomById(employee.classroomId) : null;
    const now = new Date().toISOString();
    return {
      id: draftId,
      label: employee?.name ? `${employee.name} Draft` : "Observation Draft",
      facilityId: draft.facilityId || "",
      employeeId: draft.employeeId || "",
      evaluationType: normalizeEvaluationTypeValue(draft.evaluationType),
      observationDate: draft.observationDate || "",
      status: "Draft",
      createdAt: now,
      updatedAt: now,
      draftData: createEntryDraft(structuredClone(draft)),
      facilityName: facility?.name || "Unknown facility",
      educatorName: employee?.name || "Unassigned educator",
      classroomName: classroom?.name || "No classroom selected"
    };
  }

  function archiveCurrentObservationDraft() {
    if (state.editingEvaluationId || !isDraftMeaningful(state.entryDraft)) return;
    const draftId = state.activeObservationDraftId || `draft-${Date.now()}`;
    const record = buildObservationDraftRecord(state.entryDraft, draftId);
    record.createdAt = state.observationDrafts.find((item) => item.id === draftId)?.createdAt || record.createdAt;
    state.observationDrafts = [
      record,
      ...(state.observationDrafts || []).filter((item) => item.id !== draftId)
    ];
    state.activeObservationDraftId = "";
  }

  function getObservationDraftRows() {
    return normalizeObservationDrafts(state.observationDrafts || []).map((draft) => {
      const employee = seedEmployees.find((item) => item.id === draft.employeeId);
      const facility = state.facilities.find((item) => item.id === draft.facilityId);
      const classroom = employee ? getClassroomById(employee.classroomId) : null;
      return {
        ...draft,
        facilityName: facility?.name || "Unknown facility",
        educatorName: employee?.name || "Unassigned educator",
        classroomName: classroom?.name || "No classroom selected"
      };
    }).sort((left, right) => new Date(right.updatedAt || 0) - new Date(left.updatedAt || 0));
  }

  function openObservationDraft(draftId) {
    const draft = (state.observationDrafts || []).find((item) => item.id === draftId);
    if (!draft) return;
    state.entryDraft = createEntryDraft(structuredClone(draft.draftData));
    state.activeObservationDraftId = draft.id;
    state.observationDrafts = (state.observationDrafts || []).filter((item) => item.id !== draftId);
    state.editingEvaluationId = "";
    state.activeMain = "entry";
    state.activeEntryView = "workspace";
    state.evaluationReturn = { main: "entry", facilityView: "employee" };
    resetEntryWorkspaceUi();
    saveState();
    render();
    showToast("Observation draft reopened.");
  }

  function deleteObservationDraft(draftId) {
    state.observationDrafts = (state.observationDrafts || []).filter((item) => item.id !== draftId);
    saveState();
    render();
    showToast("Observation draft removed.");
  }

  function createSampleCycles(evaluationType, summary = "") {
    const template = getEvaluationTemplate(evaluationType);
    return Array.from({ length: 4 }, (_, index) => {
      const baseScore = Math.min(7, 4 + (index % 3));
      const scores = {};
      template.forEach((item, templateIndex) => {
        scores[item.key] = String(Math.min(7, baseScore + (templateIndex % 2)));
      });
      return {
        cycleNumber: index + 1,
        startTime: `${8 + index}:00`,
        endTime: `${8 + index}:20`,
        adultCount: `${2 + (index % 2)}`,
        childCount: `${10 + index}`,
        childrenAwake: `${7 + index}`,
        childrenAsleep: `${2 - (index % 2)}`,
        focus: `Cycle ${index + 1} classroom interactions`,
        evidence: summary || `Evidence captured for cycle ${index + 1}.`,
        scores
      };
    });
  }

  function normalizeEvaluationRecord(record) {
    const employee = seedEmployees.find((item) => item.id === record.employeeId);
    const seedClassroom = seedFacilities
      .flatMap((facility) => facility.classrooms)
      .find((classroom) => classroom.id === (record.classroomId || employee?.classroomId));
    const evaluationType = normalizeEvaluationTypeValue(record.evaluationType || getSuggestedEvaluationTypeForAgeGroup(seedClassroom?.ageGroup));
    return {
      ...record,
      facilityId: record.facilityId || employee?.facilityId || "",
      classroomId: record.classroomId || employee?.classroomId || "",
      observationDate: record.observationDate || record.date || "",
      evaluationType,
      evaluatorName: record.evaluatorName || "ADE Evaluator",
      evaluatorRole: record.evaluatorRole || "Class Observer",
      evaluatorEmail: record.evaluatorEmail || "ade.observer@example.org",
      submittedAt: record.submittedAt || buildSubmittedAt(record.observationDate || record.date || ""),
      attachmentLabel: record.attachmentLabel || "Electronic evaluation copy",
      attachments: normalizeAttachments(record.attachments || []),
      overallSummary: record.overallSummary || record.scoreSummary || "",
      reviewHistory: Array.isArray(record.reviewHistory) ? record.reviewHistory : [],
      cyclesData: buildCycleDrafts(evaluationType, record.cyclesData || createSampleCycles(evaluationType, record.scoreSummary || ""))
    };
  }

  function normalizeAttachments(attachments) {
    return Array.isArray(attachments)
      ? attachments
        .filter((attachment) => attachment && attachment.id && attachment.name)
        .map((attachment) => ({
          id: attachment.id,
          name: attachment.name,
          type: attachment.type || "application/octet-stream",
          size: Number.isFinite(attachment.size) ? attachment.size : Number(attachment.size) || 0,
          dataUrl: attachment.dataUrl || "",
          addedAt: attachment.addedAt || new Date().toISOString()
        }))
      : [];
  }

  function normalizeObservationDrafts(drafts) {
    return Array.isArray(drafts)
      ? drafts
        .filter((draft) => draft && draft.id)
        .map((draft) => ({
          id: draft.id,
          label: draft.label || "Observation Draft",
          facilityId: draft.facilityId || draft.draftData?.facilityId || "",
          employeeId: draft.employeeId || draft.draftData?.employeeId || "",
          evaluationType: normalizeEvaluationTypeValue(draft.evaluationType || draft.draftData?.evaluationType || "Infant-Toddler"),
          observationDate: draft.observationDate || draft.draftData?.observationDate || "",
          status: draft.status || "Draft",
          createdAt: draft.createdAt || new Date().toISOString(),
          updatedAt: draft.updatedAt || draft.createdAt || new Date().toISOString(),
          draftData: createEntryDraft(draft.draftData || {
            facilityId: draft.facilityId || "",
            employeeId: draft.employeeId || "",
            evaluationType: draft.evaluationType || "Infant-Toddler",
            observationDate: draft.observationDate || ""
          })
        }))
      : [];
  }

  function normalizeEvaluationTypeValue(value) {
    return `${value || ""}`.toLowerCase().includes("pre-k") || `${value || ""}`.toLowerCase().includes("3rd")
      ? "Pre-K-3rd"
      : "Infant-Toddler";
  }

  function buildSubmittedAt(observationDate) {
    const base = observationDate || "2026-06-01";
    return `${base}T17:00:00`;
  }

  function getVisitNeed(facility, plan = getFacilityObservationPlan(facility)) {
    if (facility.status !== "Active") return "Historical";
    if (plan.remaining === 0) return "On Track";
    if (!plan.nextDue) return "Scheduled";
    const dueDate = new Date(`${plan.nextDue}T00:00:00`);
    const now = new Date();
    const daysUntilDue = Math.ceil((dueDate - now) / 86400000);
    return daysUntilDue <= 14 ? "Due Soon" : "Scheduled";
  }

  function getPrimaryContact(facility) {
    const contacts = {
      "fac-10017": { name: "Maya Johnson", email: "maya.johnson@example.org", phone: "(501) 555-0140" },
      "fac-10280": { name: "Caleb Reyes", email: "caleb.reyes@example.org", phone: "(501) 555-0168" },
      "fac-10745": { name: "Priya Nair", email: "priya.nair@example.org", phone: "(479) 555-0192" },
      "fac-11005": { name: "Denise Walker", email: "denise.walker@example.org", phone: "(479) 555-0115" },
      "fac-11892": { name: "Marcus Lee", email: "marcus.lee@example.org", phone: "(870) 555-0134" },
      "fac-12155": { name: "Hannah Brooks", email: "hannah.brooks@example.org", phone: "(479) 555-0181" }
    };
    return contacts[facility.id] || { name: "Primary contact pending", email: "Not provided", phone: "" };
  }

  function renderFacilityDetailPage(facility) {
    const issues = getFacilityIssues(facility);
    const plan = getFacilityObservationPlan(facility);
    const contact = getPrimaryContact(facility);

    return `
      <section class="space-y-5">
        <button data-action="back-to-facility-roster" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          <i data-lucide="arrow-left" class="h-4 w-4"></i>
          Back to Facility Roster
        </button>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-start lg:justify-between">
            <div class="min-w-0">
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Facility Profile</div>
              <h2 class="mt-1 text-xl font-semibold text-slate-950">${escapeHtml(facility.name)}</h2>
              <p class="mt-1 text-sm text-slate-500">${escapeHtml(facility.provider)} | ${escapeHtml(facility.site)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${renderStatusBadge(facility.status)}
              ${renderReadinessBadge(getReadiness(facility))}
            </div>
          </div>
          <div class="grid gap-5 p-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Facility Details</div>
              <dl class="mt-3 grid gap-3 sm:grid-cols-2">
                ${renderMiniDefinition("ELS ID", facility.elsFacilityId)}
                ${renderMiniDefinition("License", facility.licenseNumber || "Missing")}
                ${renderMiniDefinition("Local Lead", facility.localLead)}
                ${renderMiniDefinition("County", facility.county)}
                ${renderMiniDefinition("Capacity", facility.capacity)}
                ${renderMiniDefinition("Classrooms", facility.classrooms.length)}
              </dl>
              <div class="mt-3 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">${escapeHtml(facility.address || "Address not provided")}</div>
            </section>

            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Observation Coverage</div>
              <div class="mt-3 grid gap-3 sm:grid-cols-3">
                ${renderMiniDefinition("Required", plan.required)}
                ${renderMiniDefinition("Completed", plan.completed)}
                ${renderMiniDefinition("Remaining", plan.remaining)}
              </div>
              <div class="mt-3 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
                Next planned visit: <span class="font-medium text-slate-900">${plan.nextDue ? formatDate(plan.nextDue) : "Not scheduled"}</span> | Frequency: <span class="font-medium text-slate-900">${escapeHtml(plan.frequency)}</span>
              </div>
            </section>

            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Primary Contact</div>
              <div class="mt-2 text-sm font-medium text-slate-800">${escapeHtml(contact.name)}</div>
              <div class="mt-1 text-sm text-slate-500">${escapeHtml(contact.email)}</div>
              ${contact.phone ? `<div class="mt-1 text-sm text-slate-500">${escapeHtml(contact.phone)}</div>` : ""}
            </section>

          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-950">Classrooms</div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-100 text-sm">
              <thead class="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Room</th>
                  <th class="px-5 py-3">Age</th>
                  <th class="px-5 py-3">Capacity</th>
                  <th class="px-5 py-3">Last Obs.</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${facility.classrooms.map(renderClassroomRow).join("")}
              </tbody>
            </table>
          </div>
        </section>

        ${renderEmployeeRosterSection(facility)}
      </section>
    `;
  }

  function renderEmployeeRosterSection(facility) {
    const employees = getFacilityEmployees(facility.id);
    return `
      <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 class="text-sm font-semibold text-slate-950">Employees</h3>
            <p class="mt-1 text-sm text-slate-600">Staff currently associated with this facility and classroom assignment.</p>
          </div>
          <span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${employees.length} active</span>
        </div>
        <div class="overflow-auto scrollbar-thin">
          <table class="min-w-full divide-y divide-slate-100 text-sm">
            <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-5 py-3">Employee</th>
                <th class="px-5 py-3">Active Classroom</th>
                <th class="px-5 py-3">Age Group</th>
                <th class="px-5 py-3">Tenure Start</th>
                <th class="px-5 py-3 text-right">Observations</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${employees.map(renderEmployeeRosterRow).join("") || `<tr><td colspan="5" class="px-5 py-8 text-center text-sm text-slate-500">No employees are associated with this facility in the sample data.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderEmployeeRosterRow(employee) {
    const classroom = getClassroomById(employee.classroomId);
    const observations = getEmployeeObservations(employee.id);
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(employee.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(employee.role)} | ${escapeHtml(employee.elsEmployeeId)}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(classroom?.name || "Unassigned")}</td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(classroom?.ageGroup || "Missing")}</td>
        <td class="px-5 py-3 text-slate-700">${formatDate(employee.tenureStart)}</td>
        <td class="px-5 py-3 text-right">
          ${observations.length ? `
            <button data-select-employee="${employee.id}" class="focus-ring inline-flex items-center justify-end gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="history" class="h-3.5 w-3.5"></i>
              ${observations.length} record${observations.length === 1 ? "" : "s"}
            </button>
          ` : `<span class="text-xs font-medium text-slate-500">No observations</span>`}
        </td>
      </tr>
    `;
  }

  function renderEmployeeProfilePage(employee) {
    const facility = getEmployeeFacility(employee);
    const classroom = getClassroomById(employee.classroomId);
    const observations = getEmployeeObservations(employee.id);
    const assignmentHistory = getEmployeeAssignmentHistory(employee);
    const priorFacilityCount = new Set(
      observations
        .map((observation) => observation.facilityId)
        .filter((facilityId) => facilityId && facilityId !== employee.facilityId)
    ).size;

    return `
      <section class="space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <button data-action="back-to-facility-detail" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="arrow-left" class="h-4 w-4"></i>
            Back to Facility Profile
          </button>
          <button data-action="start-entry-for-employee" data-employee-id="${employee.id}" class="focus-ring inline-flex items-center gap-2 rounded-md bg-ade-600 px-3 py-2 text-sm font-medium text-white hover:bg-ade-700">
            <i data-lucide="clipboard-pen-line" class="h-4 w-4"></i>
            New Evaluation Entry
          </button>
          <button data-action="back-to-facility-roster" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="list" class="h-4 w-4"></i>
            Facility Roster
          </button>
        </div>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-start lg:justify-between">
            <div class="min-w-0">
              <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Employee Profile</div>
              <h2 class="mt-1 text-xl font-semibold text-slate-950">${escapeHtml(employee.name)}</h2>
              <p class="mt-1 text-sm text-slate-500">${escapeHtml(employee.role)} | ${escapeHtml(facility?.name || "Facility not found")}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <span class="inline-flex w-fit rounded-full bg-ade-50 px-3 py-1 text-sm font-medium text-ade-700">${observations.length} observation${observations.length === 1 ? "" : "s"}</span>
              ${priorFacilityCount ? `<span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${priorFacilityCount} prior facilit${priorFacilityCount === 1 ? "y" : "ies"} retained</span>` : ""}
            </div>
          </div>
          <div class="grid gap-5 p-5 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Personal Information</div>
              <dl class="mt-3 grid gap-3 sm:grid-cols-2">
                ${renderMiniDefinition("Name", employee.name)}
                ${renderMiniDefinition("ELS Staff ID", employee.elsEmployeeId)}
                ${renderMiniDefinition("School / Facility", facility?.name || "Unknown")}
                ${renderMiniDefinition("Active Classroom", classroom?.name || "Unassigned")}
                ${renderMiniDefinition("Age Group", classroom?.ageGroup || "Missing")}
                ${renderMiniDefinition("Tenure Start", formatDate(employee.tenureStart))}
                ${renderMiniDefinition("Email", employee.email)}
                ${renderMiniDefinition("Phone", employee.phone)}
              </dl>
            </section>

            <section class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Current Assignment</div>
              <div class="mt-3 grid gap-3 sm:grid-cols-3">
                ${renderMiniDefinition("Facility", facility?.site || "Unknown")}
                ${renderMiniDefinition("Classroom", classroom?.name || "Unassigned")}
                ${renderMiniDefinition("Age Group", classroom?.ageGroup || "Missing")}
              </div>
              <div class="mt-3 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
                ${escapeHtml(facility?.address || "Facility address not provided")}
              </div>
            </section>
          </div>
          <div class="border-t border-slate-200 px-5 py-5">
            <div class="rounded-lg border border-slate-200 p-4">
              <div class="text-sm font-semibold text-slate-950">Assignment History</div>
              <p class="mt-1 text-sm text-slate-500">Observation records stay with the educator even when they move between facilities.</p>
              <div class="mt-4 space-y-3">
                ${assignmentHistory.map(renderAssignmentHistoryItem).join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div class="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 class="text-sm font-semibold text-slate-950">Observation Queue / History</h3>
            <span class="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">${observations.length} records</span>
          </div>
          <div class="overflow-auto scrollbar-thin">
            <table class="min-w-full divide-y divide-slate-100 text-sm">
              <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th class="px-5 py-3">Date</th>
                  <th class="px-5 py-3">Facility</th>
                  <th class="px-5 py-3">Classroom</th>
                  <th class="px-5 py-3">Observation Type</th>
                  <th class="px-5 py-3">Cycles</th>
                  <th class="px-5 py-3">Queue Status</th>
                  <th class="px-5 py-3">Next Steps</th>
                  <th class="px-5 py-3 text-right">Electronic Copy</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${observations.map(renderEmployeeObservationRow).join("") || `<tr><td colspan="8" class="px-5 py-8 text-center text-sm text-slate-500">No observation records are associated with this employee.</td></tr>`}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    `;
  }

  function renderEmployeeObservationRow(observation) {
    const facility = state.facilities.find((item) => item.id === observation.facilityId);
    const classroom = getClassroomById(observation.classroomId);
    const employee = seedEmployees.find((item) => item.id === observation.employeeId);
    const isCurrentFacility = employee?.facilityId === observation.facilityId;
    return `
      <tr>
        <td class="px-5 py-3 text-slate-700">${formatDate(observation.observationDate)}</td>
        <td class="px-5 py-3">
          <div class="flex flex-wrap items-center gap-2">
            <div class="font-medium text-slate-950">${escapeHtml(facility?.name || "Unknown facility")}</div>
            <span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${isCurrentFacility ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"}">${isCurrentFacility ? "Current facility" : "Previous facility"}</span>
          </div>
          <div class="text-xs text-slate-500">${escapeHtml(facility?.site || "")}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(classroom?.name || "Unknown classroom")}</td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(observation.observationType)}</td>
        <td class="px-5 py-3 tabular text-slate-700">${observation.cycles}</td>
        <td class="px-5 py-3">${renderObservationQueueStatus(observation.status)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(observation.overallSummary || observation.scoreSummary || "No next steps captured yet")}</td>
        <td class="px-5 py-3 text-right">
          <div class="flex flex-wrap justify-end gap-2">
            <button data-edit-evaluation="${observation.id}" data-evaluation-return-main="facility" data-evaluation-return-view="employee" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="pencil" class="h-3.5 w-3.5"></i>
              Edit
            </button>
            <button data-select-evaluation="${observation.id}" data-evaluation-return-main="facility" data-evaluation-return-view="employee" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="file-text" class="h-3.5 w-3.5"></i>
              Open copy
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  function renderApprovalRow(record) {
    return `
      <tr class="hover:bg-slate-50">
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(record.facilityName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(record.site)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${escapeHtml(record.classroomName)}</td>
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(record.educatorName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(record.educatorId)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(record.evaluatorName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(record.evaluatorRole)} | ${escapeHtml(record.evaluatorEmail)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${formatDate(record.observationDate)}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${formatDateTime(record.submittedAt)}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-700">${escapeHtml(record.ageGroup)}</td>
        <td class="border-b border-slate-100 px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(record.localLead)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(record.county)}</div>
        </td>
        <td class="border-b border-slate-100 px-4 py-3">${renderObservationQueueStatus(record.status)}</td>
        <td class="border-b border-slate-100 px-4 py-3 text-slate-600">${escapeHtml(record.nextSteps || "No next steps captured yet")}</td>
        <td class="border-b border-slate-100 px-4 py-3">
          <button data-select-evaluation="${record.id}" data-evaluation-return-main="approval" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="file-text" class="h-3.5 w-3.5"></i>
            Open copy
          </button>
        </td>
        <td class="border-b border-slate-100 px-4 py-3 text-right">
          <div class="flex flex-wrap justify-end gap-2">
            ${record.status === "In Review" ? `
              <button data-approval-decision="approve" data-evaluation-id="${record.id}" class="focus-ring inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">
                <i data-lucide="check" class="h-3.5 w-3.5"></i>
                Approve
              </button>
              <button data-approval-decision="return" data-evaluation-id="${record.id}" class="focus-ring inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100">
                <i data-lucide="rotate-ccw" class="h-3.5 w-3.5"></i>
                Return
              </button>
            ` : `<span class="text-xs text-slate-500">Decision recorded</span>`}
          </div>
        </td>
      </tr>
    `;
  }

  function renderRecentEvaluationRow(evaluation) {
    const employee = seedEmployees.find((item) => item.id === evaluation.employeeId);
    const facility = state.facilities.find((item) => item.id === evaluation.facilityId);
    const selected = (state.recentEvaluationGrid.selectedIds || []).includes(evaluation.id);
    return `
      <tr class="${selected ? "bg-ade-50/60" : ""}">
        <td class="px-5 py-3">
          <input type="checkbox" data-toggle-recent-evaluation="${evaluation.id}" ${selected ? "checked" : ""} class="h-4 w-4 rounded border-slate-300 text-[#173063] focus:ring-[#173063]">
        </td>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(employee?.name || "Unknown educator")}</div>
          <div class="text-xs text-slate-500">${escapeHtml(employee?.elsEmployeeId || "")}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(facility?.name || "Unknown facility")}</td>
        <td class="px-5 py-3 text-slate-700">${formatDate(evaluation.observationDate)}</td>
        <td class="px-5 py-3">${renderObservationQueueStatus(evaluation.status)}</td>
        <td class="px-5 py-3 text-slate-700">${formatDateTime(evaluation.submittedAt)}</td>
        <td class="px-5 py-3 text-right">
          <div class="flex flex-wrap justify-end gap-2">
            <button data-edit-evaluation="${evaluation.id}" data-evaluation-return-main="entry" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="pencil" class="h-3.5 w-3.5"></i>
              Edit
            </button>
            <button data-select-evaluation="${evaluation.id}" data-evaluation-return-main="entry" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="file-text" class="h-3.5 w-3.5"></i>
              Open copy
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  function renderObservationDraftRow(draft) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(draft.educatorName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(draft.classroomName)}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(draft.facilityName)}</td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(draft.evaluationType)}</td>
        <td class="px-5 py-3 text-slate-700">${draft.observationDate ? formatDate(draft.observationDate) : "Not entered"}</td>
        <td class="px-5 py-3 text-slate-700">${formatDateTime(draft.updatedAt)}</td>
        <td class="px-5 py-3"><span class="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">${escapeHtml(draft.status)}</span></td>
        <td class="px-5 py-3 text-right">
          <div class="flex flex-wrap justify-end gap-2">
            <button data-open-observation-draft="${draft.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="clipboard-pen-line" class="h-3.5 w-3.5"></i>
              Resume
            </button>
            <button data-delete-observation-draft="${draft.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>
              Remove
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  function renderDraftAttachmentRow(attachment) {
    return `
      <div class="flex flex-col gap-3 rounded-md border border-slate-200 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <div class="font-medium text-slate-950">${escapeHtml(attachment.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(formatFileSize(attachment.size))} | ${escapeHtml(attachment.type || "File")}</div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${attachment.dataUrl ? `<a href="${escapeAttribute(attachment.dataUrl)}" target="_blank" rel="noreferrer" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="external-link" class="h-3.5 w-3.5"></i>View</a>` : ""}
          <button data-remove-draft-attachment="${attachment.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="x" class="h-3.5 w-3.5"></i>
            Remove
          </button>
        </div>
      </div>
    `;
  }

  function renderSavedAttachmentRow(attachment) {
    return `
      <div class="flex flex-col gap-3 rounded-md border border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <div class="font-medium text-slate-950">${escapeHtml(attachment.name)}</div>
          <div class="mt-1 text-xs text-slate-500">${escapeHtml(formatFileSize(attachment.size))} | ${escapeHtml(attachment.type || "File")}</div>
        </div>
        <div class="flex flex-wrap gap-2">
          ${attachment.dataUrl ? `<a href="${escapeAttribute(attachment.dataUrl)}" target="_blank" rel="noreferrer" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="eye" class="h-4 w-4"></i>Open Attachment</a>` : ""}
          ${attachment.type.startsWith("image/") && attachment.dataUrl ? `<a href="${escapeAttribute(attachment.dataUrl)}" target="_blank" rel="noreferrer" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="image" class="h-4 w-4"></i>View Image</a>` : ""}
        </div>
      </div>
    `;
  }

  function renderObservationQueueStatus(status) {
    const classes = {
      Approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      "In Review": "bg-ade-50 text-ade-700 ring-ade-600/20",
      Returned: "bg-amber-50 text-amber-700 ring-amber-600/20",
      Historical: "bg-slate-100 text-slate-600 ring-slate-500/20"
    };
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${classes[status] || classes.Historical}">${escapeHtml(status)}</span>`;
  }

  function renderClassroomRow(classroom) {
    return `
      <tr>
        <td class="px-4 py-2">
          <div class="font-medium text-slate-900">${escapeHtml(classroom.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(classroom.elsClassroomId)}</div>
        </td>
        <td class="px-4 py-2 text-slate-600">${escapeHtml(classroom.ageGroup || "Missing")}</td>
        <td class="px-4 py-2 tabular text-slate-600">${classroom.capacity}</td>
        <td class="px-4 py-2 text-slate-600">${classroom.lastObservation ? formatDate(classroom.lastObservation) : "None"}</td>
      </tr>
    `;
  }

  function renderValidationCard(facility) {
    const issues = getFacilityIssues(facility);
    const reviewed = Boolean(state.validationReviews[facility.id]);
    return `
      <article class="p-5">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-semibold text-slate-950">${escapeHtml(facility.name)}</h3>
              ${renderReadinessBadge(getReadiness(facility))}
              ${reviewed ? `<span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Reviewed</span>` : ""}
            </div>
            <div class="mt-1 text-sm text-slate-500">${escapeHtml(facility.elsFacilityId)} | ${escapeHtml(facility.localLead)} | ${escapeHtml(facility.county)}</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button data-select-facility="${facility.id}" data-go-tab="directory" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <i data-lucide="panel-right-open" class="h-4 w-4"></i>
              Open
            </button>
            <button data-review-facility="${facility.id}" class="focus-ring inline-flex items-center gap-2 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800">
              <i data-lucide="check" class="h-4 w-4"></i>
              Mark Reviewed
            </button>
          </div>
        </div>
        <div class="mt-4 grid gap-2 md:grid-cols-2">
          ${(issues.length ? issues : [{ label: facility.status === "Active" ? "Review needed" : "Inactive license", detail: "This record should remain available for historical observation reporting." }]).map((issue) => `
            <div class="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm">
              <div class="font-medium text-amber-900">${escapeHtml(issue.label)}</div>
              <div class="mt-1 text-amber-800">${escapeHtml(issue.detail || "")}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderMappingRow(facility) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(facility.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(facility.provider)}</div>
        </td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(facility.elsFacilityId)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(facility.licenseNumber || "Missing")}</td>
        <td class="px-5 py-3 text-slate-600">
          <span class="line-clamp-2">${facility.classrooms.map((classroom) => escapeHtml(classroom.elsClassroomId)).join(", ")}</span>
        </td>
        <td class="px-5 py-3">
          <input data-crosswalk="${facility.id}" value="${escapeAttribute(facility.crosswalkId || "")}" class="focus-ring w-44 rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="ADE-OEC-ID">
        </td>
      </tr>
    `;
  }

  function renderHistoryRow(item) {
    return `
      <tr>
        <td class="px-5 py-3 text-slate-700">${formatDateTime(item.ranAt)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(item.source)}</td>
        <td class="px-5 py-3 tabular text-slate-700">${item.added}</td>
        <td class="px-5 py-3 tabular text-slate-700">${item.updated}</td>
        <td class="px-5 py-3 tabular text-slate-700">${item.flagged}</td>
        <td class="px-5 py-3">${renderSyncStatus(item.status)}</td>
      </tr>
    `;
  }

  function renderAdminUserRow(user) {
    return `
      <tr class="${user.id === state.selectedAdminUserId ? "bg-ade-50/60" : ""}">
        <td class="px-4 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(user.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(user.email)}</div>
        </td>
        <td class="px-4 py-3">${renderAdminRolePills(user.roles)}</td>
        <td class="px-4 py-3">${renderAdminAccountStatus(user.status)}</td>
        <td class="px-4 py-3 text-slate-600">${escapeHtml(user.county)}</td>
        <td class="px-4 py-3 text-slate-600">${escapeHtml(user.localLead)}</td>
        <td class="px-4 py-3 text-right">
          <button data-select-admin-user="${user.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="panel-right-open" class="h-3.5 w-3.5"></i>
            Open
          </button>
        </td>
      </tr>
    `;
  }

  function renderAdminUserProfile(user) {
    const userRoles = getUserRoles(user);
    const availableRoles = state.adminRoles.filter((role) => !user.roles.includes(role.id));
    const permissions = getUserPermissions(user);
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-slate-950">${escapeHtml(user.name)}</div>
            <div class="mt-1 text-sm text-slate-500">${escapeHtml(user.email)}</div>
          </div>
          ${renderAdminAccountStatus(user.status)}
        </div>
        <dl class="grid gap-3 sm:grid-cols-2">
          ${renderMiniDefinition("Phone", user.phone || "Not provided")}
          ${renderMiniDefinition("Region", user.region || "Not assigned")}
          ${renderMiniDefinition("County", user.county || "Not assigned")}
          ${renderMiniDefinition("Local Lead", user.localLead || "Not assigned")}
          ${renderMiniDefinition("Last Active", user.lastActive ? formatDateTime(user.lastActive) : "Not yet active")}
          ${renderMiniDefinition("Created", formatDateTime(user.createdAt))}
        </dl>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Assigned Roles</div>
          <div class="mt-2 flex flex-wrap gap-2">
            ${userRoles.map((role) => `
              <button data-remove-user-role="${user.id}" data-role-id="${role.id}" class="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                ${escapeHtml(role.name)}
                <i data-lucide="x" class="h-3 w-3"></i>
              </button>
            `).join("") || `<span class="text-sm text-slate-500">No roles assigned.</span>`}
          </div>
        </div>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Available Roles</div>
          <div class="mt-2 flex flex-wrap gap-2">
            ${availableRoles.map((role) => `
              <button data-add-user-role="${user.id}" data-role-id="${role.id}" class="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                <i data-lucide="plus" class="h-3 w-3"></i>
                ${escapeHtml(role.name)}
              </button>
            `).join("") || `<span class="text-sm text-slate-500">All configured roles are already assigned.</span>`}
          </div>
        </div>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Assigned Coverage</div>
          <div class="mt-2 rounded-md border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700">
            <div>${escapeHtml(user.assignments.join(" | "))}</div>
            <div class="mt-2 text-xs text-slate-500">${user.facilityIds.length} facilities linked for planning and access scoping.</div>
          </div>
        </div>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Permission Summary</div>
          <div class="mt-2 flex flex-wrap gap-2">
            ${Object.entries(permissions).map(([key, enabled]) => renderPermissionBadge(key, enabled)).join("")}
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button data-action="edit-admin-user" data-user-id="${user.id}" class="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <i data-lucide="pencil" class="h-4 w-4"></i>
            Edit Profile
          </button>
          <button data-action="toggle-admin-user-status" data-user-id="${user.id}" class="focus-ring inline-flex items-center gap-2 rounded-md bg-[#173063] px-3 py-2 text-sm font-medium text-white hover:bg-[#13274f]">
            <i data-lucide="${user.status === "Active" ? "user-x" : "user-check"}" class="h-4 w-4"></i>
            ${user.status === "Active" ? "Deactivate Account" : "Activate Account"}
          </button>
        </div>
      </div>
    `;
  }

  function renderAdminAuditRow(entry) {
    return `
      <article class="px-5 py-4">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div class="text-sm font-semibold text-slate-950">${escapeHtml(entry.action)}</div>
            <div class="mt-1 text-sm text-slate-600">${escapeHtml(entry.detail)}</div>
            <div class="mt-2 text-xs text-slate-500">${escapeHtml(entry.actor)} -> ${escapeHtml(entry.target)}</div>
          </div>
          <div class="text-xs font-medium text-slate-500">${formatDateTime(entry.occurredAt)}</div>
        </div>
      </article>
    `;
  }

  function renderAdminRoleCard(role) {
    const selected = role.id === state.selectedAdminRoleId;
    return `
      <button data-select-admin-role="${role.id}" class="focus-ring flex w-full items-start justify-between gap-3 px-5 py-4 text-left ${selected ? "bg-ade-50/60" : "hover:bg-slate-50"}">
        <div class="min-w-0">
          <div class="text-sm font-semibold text-slate-950">${escapeHtml(role.name)}</div>
          <div class="mt-1 text-sm text-slate-600">${escapeHtml(role.description)}</div>
          <div class="mt-2 text-xs text-slate-500">${getRoleUserCount(role.id)} assigned users</div>
        </div>
        <i data-lucide="chevron-right" class="mt-0.5 h-4 w-4 text-slate-400"></i>
      </button>
    `;
  }

  function renderAdminRoleDetail(role) {
    const assignedUsers = state.adminUsers.filter((user) => user.roles.includes(role.id));
    return `
      <div class="space-y-4 p-5">
        <div>
          <div class="text-base font-semibold text-slate-950">${escapeHtml(role.name)}</div>
          <div class="mt-1 text-sm text-slate-600">${escapeHtml(role.description)}</div>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          ${Object.entries(role.permissions).map(([key, enabled]) => `
            <label class="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm">
              <span class="font-medium text-slate-800">${escapeHtml(permissionLabel(key))}</span>
              <input type="checkbox" data-role-permission="${role.id}" data-permission-key="${key}" ${enabled ? "checked" : ""} class="h-4 w-4 rounded border-slate-300 text-[#173063] focus:ring-[#173063]">
            </label>
          `).join("")}
        </div>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Assigned Users</div>
          <div class="mt-2 space-y-2">
            ${assignedUsers.map((user) => `
              <div class="rounded-md border border-slate-200 bg-white px-3 py-3">
                <div class="font-medium text-slate-950">${escapeHtml(user.name)}</div>
                <div class="mt-1 text-sm text-slate-500">${escapeHtml(user.email)} | ${escapeHtml(user.localLead)}</div>
              </div>
            `).join("") || `<div class="rounded-md bg-slate-50 px-3 py-3 text-sm text-slate-500">No users currently hold this role.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderRoleAccessSummaryRow(role) {
    return `
      <tr>
        <td class="px-5 py-3 font-medium text-slate-950">${escapeHtml(role.name)}</td>
        <td class="px-5 py-3 text-slate-700">${getRoleUserCount(role.id)}</td>
        <td class="px-5 py-3">${renderPermissionSummaryCell(role.permissions.observationEntry)}</td>
        <td class="px-5 py-3">${renderPermissionSummaryCell(role.permissions.approvalQueue)}</td>
        <td class="px-5 py-3">${renderPermissionSummaryCell(role.permissions.planning)}</td>
        <td class="px-5 py-3">${renderPermissionSummaryCell(role.permissions.facilityManagement)}</td>
        <td class="px-5 py-3">${renderPermissionSummaryCell(role.permissions.administration)}</td>
      </tr>
    `;
  }

  function renderAssignedCoverageRow(row) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(row.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.email)}</div>
        </td>
        <td class="px-5 py-3">${renderAdminRolePills(row.roles)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.coverage)}</td>
        <td class="px-5 py-3 text-slate-700">${row.facilityCount}</td>
        <td class="px-5 py-3 text-slate-700">${row.pendingCount}</td>
      </tr>
    `;
  }

  function renderUpcomingNeedRow(row) {
    return `
      <tr>
        <td class="px-5 py-3 font-medium text-slate-950">${escapeHtml(row.facilityName)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.classroomName)}</td>
        <td class="px-5 py-3">${renderPlanningNeedBadge(row.need)}</td>
        <td class="px-5 py-3 text-slate-700">${formatDate(row.nextDue)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.context)}</td>
      </tr>
    `;
  }

  function renderCoverageMonitorRow(row) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(row.label)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.secondary)}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${row.facilities}</td>
        <td class="px-5 py-3 text-slate-700">${row.completed}</td>
        <td class="px-5 py-3 text-slate-700">${row.pending}</td>
        <td class="px-5 py-3 text-slate-700">${row.dueSoon}</td>
        <td class="px-5 py-3 text-slate-600">${row.staffAssigned}</td>
      </tr>
    `;
  }

  function renderClassroomHistoryRow(row) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(row.classroomName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.ageGroup)}</div>
        </td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.facilityName)}</td>
        <td class="px-5 py-3 text-slate-700">${formatDate(row.observationDate)}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.evaluatorName)}</td>
        <td class="px-5 py-3">${renderObservationQueueStatus(row.status)}</td>
      </tr>
    `;
  }

  function renderEducatorHistoryRow(row) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(row.educatorName)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.classroomName)}</div>
        </td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.currentFacility)}</td>
        <td class="px-5 py-3 text-slate-700">${row.observationCount}</td>
        <td class="px-5 py-3 text-slate-600">${escapeHtml(row.facilitiesSeen)}</td>
        <td class="px-5 py-3">${renderObservationQueueStatus(row.latestStatus)}</td>
      </tr>
    `;
  }

  function renderChangeMetric(label, value, icon) {
    return `
      <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-sm font-medium text-slate-500">${label}</div>
            <div class="mt-1 text-2xl font-semibold tabular text-slate-950">${value}</div>
          </div>
          <div class="flex h-9 w-9 items-center justify-center rounded-md bg-white text-ade-700 shadow-sm">
            <i data-lucide="${icon}" class="h-4 w-4"></i>
          </div>
        </div>
      </div>
    `;
  }

  function renderMiniDefinition(label, value) {
    return `
      <div class="rounded-md bg-slate-50 px-3 py-2">
        <dt class="text-xs font-semibold uppercase tracking-wide text-slate-500">${label}</dt>
        <dd class="mt-1 truncate text-sm font-medium text-slate-950">${escapeHtml(String(value))}</dd>
      </div>
    `;
  }

  function renderAdminRolePills(roleIds = []) {
    return roleIds.map((roleId) => {
      const role = getAdminRoleById(roleId);
      return `<span class="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">${escapeHtml(role?.name || roleId)}</span>`;
    }).join(" ");
  }

  function renderAdminAccountStatus(status) {
    const classes = {
      Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      Inactive: "bg-slate-100 text-slate-600 ring-slate-500/20",
      Pending: "bg-amber-50 text-amber-700 ring-amber-600/20"
    };
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${classes[status] || classes.Pending}">${escapeHtml(status)}</span>`;
  }

  function permissionLabel(key) {
    const labels = {
      observationEntry: "Observation Entry",
      approvalQueue: "Approval Queue",
      planning: "Planning",
      facilityManagement: "Facility Management",
      administration: "Administration"
    };
    return labels[key] || key;
  }

  function renderPermissionBadge(key, enabled) {
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}">${escapeHtml(permissionLabel(key))}</span>`;
  }

  function renderPermissionSummaryCell(enabled) {
    return enabled
      ? `<span class="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Enabled</span>`
      : `<span class="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Disabled</span>`;
  }

  function renderPlanningNeedBadge(need) {
    const classes = {
      "Due Soon": "bg-amber-50 text-amber-700 ring-amber-600/20",
      Scheduled: "bg-ade-50 text-ade-700 ring-ade-600/20",
      "On Track": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      Historical: "bg-slate-100 text-slate-600 ring-slate-500/20"
    };
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${classes[need] || classes.Scheduled}">${escapeHtml(need)}</span>`;
  }

  function renderReadinessBadge(readiness) {
    const classes = {
      Ready: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      "Needs Review": "bg-amber-50 text-amber-700 ring-amber-600/20",
      Inactive: "bg-slate-100 text-slate-600 ring-slate-500/20"
    };
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${classes[readiness] || classes["Needs Review"]}">${readiness}</span>`;
  }

  function renderStatusBadge(status) {
    const className = status === "Active" ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20" : "bg-slate-100 text-slate-600 ring-slate-500/20";
    return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${className}">${escapeHtml(status)}</span>`;
  }

  function renderSyncStatus(status) {
    return `<span class="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">${escapeHtml(status)}</span>`;
  }

  function renderEmptyRow(message, colspan = 8) {
    return `<tr><td colspan="${colspan}" class="px-5 py-8 text-center text-sm text-slate-500">${escapeHtml(message)}</td></tr>`;
  }

  function renderPlanningRuleCard(label, description) {
    return `
      <div class="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
        <div class="text-sm font-semibold text-slate-950">${escapeHtml(label)}</div>
        <div class="mt-1 text-sm text-slate-600">${escapeHtml(description)}</div>
      </div>
    `;
  }

  function renderAdminPlanningRow(row) {
    return `
      <tr>
        <td class="px-5 py-3">
          <div class="font-medium text-slate-950">${escapeHtml(row.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.site)}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">
          <div>${escapeHtml(row.localLead)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(row.county)}</div>
        </td>
        <td class="px-5 py-3 text-slate-700">${escapeHtml(row.frequency)}</td>
        <td class="px-5 py-3 tabular text-slate-700">${row.required}</td>
        <td class="px-5 py-3 tabular text-slate-700">${row.completed}</td>
        <td class="px-5 py-3 tabular text-slate-700">${row.remaining}</td>
        <td class="px-5 py-3 text-slate-700">${row.nextDue ? formatDate(row.nextDue) : "Not scheduled"}</td>
        <td class="px-5 py-3">${renderRemainingBadge(row.remaining)}</td>
      </tr>
    `;
  }

  function renderAdminCalendarRow(row) {
    return `
      <div class="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <div class="font-medium text-slate-950">${escapeHtml(row.name)}</div>
          <div class="mt-1 text-sm text-slate-600">${escapeHtml(row.site)} | ${escapeHtml(row.localLead)} | ${escapeHtml(row.frequency)}</div>
        </div>
        <div class="text-sm text-slate-700">
          ${row.nextDue ? formatDate(row.nextDue) : "Not scheduled"}
        </div>
      </div>
    `;
  }

  function getSelectedEvaluation() {
    return (state.evaluations || []).find((evaluation) => evaluation.id === state.selectedEvaluationId);
  }

  function getApprovalQueueBaseRecords() {
    return (state.evaluations || [])
      .filter((evaluation) => evaluation.status !== "Historical")
      .map((evaluation) => {
        const facility = state.facilities.find((item) => item.id === evaluation.facilityId);
        const classroom = getClassroomById(evaluation.classroomId);
        const employee = seedEmployees.find((item) => item.id === evaluation.employeeId);
        return {
          id: evaluation.id,
          status: evaluation.status || "In Review",
          facilityId: evaluation.facilityId,
          facilityName: facility?.name || "Unknown facility",
          site: facility?.site || "",
          classroomId: evaluation.classroomId,
          classroomName: classroom?.name || "Unknown classroom",
          educatorName: employee?.name || "Unknown educator",
          educatorId: employee?.elsEmployeeId || "",
          evaluatorName: evaluation.evaluatorName || "ADE Evaluator",
          evaluatorRole: evaluation.evaluatorRole || "Class Observer",
          evaluatorEmail: evaluation.evaluatorEmail || "ade.observer@example.org",
          observationDate: evaluation.observationDate,
          submittedAt: evaluation.submittedAt || buildSubmittedAt(evaluation.observationDate),
          ageGroup: classroom?.ageGroup || "Missing",
          localLead: facility?.localLead || "Missing",
          county: facility?.county || "Missing",
          nextSteps: evaluation.overallSummary || evaluation.scoreSummary || ""
        };
      });
  }

  function getApprovalQueueRecords() {
    const search = state.approvalGrid.search.trim().toLowerCase();
    const records = getApprovalQueueBaseRecords().filter((record) => {
      if (state.approvalGrid.status !== "All" && record.status !== state.approvalGrid.status) return false;
      if (state.approvalGrid.ageGroup !== "All" && record.ageGroup !== state.approvalGrid.ageGroup) return false;
      if (state.approvalGrid.localLead !== "All" && record.localLead !== state.approvalGrid.localLead) return false;
      if (!search) return true;
      const haystack = [
        record.facilityName,
        record.site,
        record.classroomName,
        record.educatorName,
        record.educatorId,
        record.evaluatorName,
        record.evaluatorEmail,
        record.localLead,
        record.county,
        record.ageGroup,
        record.status,
        record.observationDate,
        record.submittedAt
      ].join(" ").toLowerCase();
      return haystack.includes(search);
    });
    const direction = state.approvalGrid.sortDirection === "asc" ? 1 : -1;
    return records.sort((left, right) => compareApprovalRecords(left, right, state.approvalGrid.sortKey) * direction);
  }

  function compareApprovalRecords(left, right, sortKey) {
    if (["observationDate", "submittedAt"].includes(sortKey)) {
      return new Date(left[sortKey] || 0) - new Date(right[sortKey] || 0);
    }
    return `${left[sortKey] || ""}`.localeCompare(`${right[sortKey] || ""}`, undefined, { numeric: true, sensitivity: "base" });
  }

  function getRecentEvaluations(limit = 6) {
    return [...(state.evaluations || [])]
      .sort((left, right) => new Date(right.submittedAt || right.observationDate || 0) - new Date(left.submittedAt || left.observationDate || 0))
      .slice(0, limit);
  }

  function getEvaluationAverageScore(evaluation) {
    const values = (evaluation.cyclesData || [])
      .flatMap((cycle) => Object.values(cycle.scores || {}))
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value) && value > 0);
    if (!values.length) return "Not scored";
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    return average.toFixed(1);
  }

  function getLatestReviewerFeedback(evaluation) {
    const history = [...(evaluation.reviewHistory || [])].reverse();
    return history.find((entry) => entry.comment)?.comment || "";
  }

  function startEditingEvaluation(evaluationId, returnMain = "entry", returnFacilityView = "employee") {
    const evaluation = (state.evaluations || []).find((item) => item.id === evaluationId);
    if (!evaluation) return;
    state.editingEvaluationId = evaluation.id;
    state.activeObservationDraftId = "";
    state.entryDraft = createEntryDraft({
      facilityId: evaluation.facilityId,
      employeeId: evaluation.employeeId,
      evaluationType: evaluation.evaluationType,
      observationDate: evaluation.observationDate,
      evaluatorName: evaluation.evaluatorName,
      attachmentLabel: evaluation.attachmentLabel,
      attachments: evaluation.attachments || [],
      overallSummary: evaluation.overallSummary,
      cycles: evaluation.cyclesData || []
    });
    state.activeMain = "entry";
    state.activeEntryView = "workspace";
    resetEntryWorkspaceUi();
    state.evaluationReturn = { main: returnMain, facilityView: returnFacilityView };
    saveState();
    render();
    showToast("Saved observation loaded for editing.");
  }

  function getAdminPlanningRows() {
    return state.facilities
      .filter((facility) => facility.status === "Active")
      .map((facility) => {
        const plan = getFacilityObservationPlan(facility);
        return {
          id: facility.id,
          name: facility.name,
          site: facility.site,
          localLead: facility.localLead || "Missing",
          county: facility.county || "Missing",
          frequency: plan.frequency,
          required: plan.required,
          completed: plan.completed,
          remaining: plan.remaining,
          nextDue: plan.nextDue,
          visitNeed: getVisitNeed(facility, plan)
        };
      })
      .sort((left, right) => `${left.nextDue || "9999-12-31"}`.localeCompare(`${right.nextDue || "9999-12-31"}`));
  }

  function getAdminRoleById(roleId) {
    return (state.adminRoles || []).find((role) => role.id === roleId) || null;
  }

  function getSelectedAdminUser() {
    return (state.adminUsers || []).find((user) => user.id === state.selectedAdminUserId) || state.adminUsers?.[0] || null;
  }

  function getSelectedAdminRole() {
    return (state.adminRoles || []).find((role) => role.id === state.selectedAdminRoleId) || state.adminRoles?.[0] || null;
  }

  function getUserRoles(user) {
    return (user.roles || []).map(getAdminRoleById).filter(Boolean);
  }

  function getUserPermissions(user) {
    return getUserRoles(user).reduce((summary, role) => ({
      observationEntry: summary.observationEntry || role.permissions.observationEntry,
      approvalQueue: summary.approvalQueue || role.permissions.approvalQueue,
      planning: summary.planning || role.permissions.planning,
      facilityManagement: summary.facilityManagement || role.permissions.facilityManagement,
      administration: summary.administration || role.permissions.administration
    }), { observationEntry: false, approvalQueue: false, planning: false, facilityManagement: false, administration: false });
  }

  function getRoleUserCount(roleId) {
    return (state.adminUsers || []).filter((user) => user.roles.includes(roleId)).length;
  }

  function getFilteredAdminUsers() {
    const filters = state.adminUserFilters || {};
    const search = `${filters.search || ""}`.trim().toLowerCase();
    return (state.adminUsers || []).filter((user) => {
      const roleNames = getUserRoles(user).map((role) => role.name);
      if (filters.role && filters.role !== "All" && !roleNames.includes(filters.role)) return false;
      if (filters.status && filters.status !== "All" && user.status !== filters.status) return false;
      if (filters.county && filters.county !== "All" && user.county !== filters.county) return false;
      if (filters.localLead && filters.localLead !== "All" && user.localLead !== filters.localLead) return false;
      if (!search) return true;
      const haystack = [
        user.name,
        user.email,
        user.phone,
        user.region,
        user.county,
        user.localLead,
        ...roleNames,
        ...(user.assignments || [])
      ].join(" ").toLowerCase();
      return haystack.includes(search);
    });
  }

  function getAssignedCoverageRows() {
    return (state.adminUsers || [])
      .filter((user) => getUserPermissions(user).planning || getUserPermissions(user).observationEntry || getUserPermissions(user).approvalQueue)
      .map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        roles: user.roles,
        coverage: `${user.region} | ${user.county} | ${user.localLead}`,
        facilityCount: user.facilityIds.length,
        pendingCount: (state.evaluations || []).filter((evaluation) => user.facilityIds.includes(evaluation.facilityId) && ["In Review", "Returned"].includes(evaluation.status)).length
      }))
      .sort((left, right) => left.name.localeCompare(right.name));
  }

  function getUpcomingObservationNeedRows() {
    return getAdminPlanningRows()
      .flatMap((row) => {
        const facility = state.facilities.find((item) => item.id === row.id);
        return (facility?.classrooms || []).map((classroom) => ({
          facilityName: row.name,
          classroomName: classroom.name,
          need: row.visitNeed,
          nextDue: row.nextDue,
          context: classroom.ageGroup ? `${classroom.ageGroup} classroom | ${row.remaining} remaining visit(s)` : `Classroom needs age-group cleanup | ${row.remaining} remaining visit(s)`
        }));
      })
      .filter((row) => row.need !== "On Track")
      .sort((left, right) => `${left.nextDue || "9999-12-31"}`.localeCompare(`${right.nextDue || "9999-12-31"}`))
      .slice(0, 10);
  }

  function getProgramCoverageRows() {
    const grouped = new Map();
    getAdminPlanningRows().forEach((row) => {
      const key = `${row.localLead}__${row.county}`;
      const current = grouped.get(key) || { label: row.localLead, secondary: row.county, facilities: 0, completed: 0, pending: 0, dueSoon: 0, staffAssigned: 0 };
      current.facilities += 1;
      current.completed += row.completed;
      current.pending += row.remaining;
      current.dueSoon += row.visitNeed === "Due Soon" ? 1 : 0;
      grouped.set(key, current);
    });
    return Array.from(grouped.values()).map((row) => ({
      ...row,
      staffAssigned: (state.adminUsers || []).filter((user) => user.localLead === row.label || user.county === row.secondary).length
    })).sort((left, right) => right.pending - left.pending || left.label.localeCompare(right.label));
  }

  function getClassroomObservationHistoryRows() {
    return state.facilities
      .flatMap((facility) => facility.classrooms.map((classroom) => {
        const latest = [...(state.evaluations || [])]
          .filter((evaluation) => evaluation.classroomId === classroom.id)
          .sort((left, right) => new Date(right.observationDate || 0) - new Date(left.observationDate || 0))[0];
        return latest ? {
          classroomName: classroom.name,
          facilityName: facility.name,
          ageGroup: classroom.ageGroup || "Missing",
          observationDate: latest.observationDate,
          evaluatorName: latest.evaluatorName,
          status: latest.status
        } : null;
      }))
      .filter(Boolean)
      .sort((left, right) => new Date(right.observationDate || 0) - new Date(left.observationDate || 0))
      .slice(0, 8);
  }

  function getEducatorObservationHistoryRows() {
    return seedEmployees
      .map((employee) => {
        const evaluations = [...(state.evaluations || [])]
          .filter((evaluation) => evaluation.employeeId === employee.id)
          .sort((left, right) => new Date(right.observationDate || 0) - new Date(left.observationDate || 0));
        if (!evaluations.length) return null;
        const currentFacility = state.facilities.find((facility) => facility.id === employee.facilityId);
        const classroom = getClassroomById(employee.classroomId);
        const facilitiesSeen = unique(evaluations.map((evaluation) => state.facilities.find((facility) => facility.id === evaluation.facilityId)?.name || "Unknown"));
        return {
          educatorName: employee.name,
          classroomName: classroom?.name || "Unassigned",
          currentFacility: currentFacility?.name || "Unknown",
          observationCount: evaluations.length,
          facilitiesSeen: facilitiesSeen.join(", "),
          latestStatus: evaluations[0].status,
          latestObservationDate: evaluations[0].observationDate
        };
      })
      .filter(Boolean)
      .sort((left, right) => new Date(right.latestObservationDate || 0) - new Date(left.latestObservationDate || 0))
      .slice(0, 8);
  }

  function addAdminAuditEntry(action, target, detail, actor = "Monica Reeves") {
    state.adminAuditLog = [
      {
        id: `audit-${Date.now()}`,
        action,
        actor,
        target,
        detail,
        occurredAt: new Date().toISOString()
      },
      ...(state.adminAuditLog || [])
    ].slice(0, 20);
  }

  function toggleRecentEvaluationSelection(evaluationId) {
    const selectedIds = new Set(state.recentEvaluationGrid.selectedIds || []);
    if (selectedIds.has(evaluationId)) {
      selectedIds.delete(evaluationId);
    } else {
      selectedIds.add(evaluationId);
    }
    state.recentEvaluationGrid.selectedIds = Array.from(selectedIds);
  }

  function toggleAllRecentEvaluations(selected) {
    state.recentEvaluationGrid.selectedIds = selected ? getRecentEvaluations().map((evaluation) => evaluation.id) : [];
  }

  function deleteSelectedRecentEvaluations() {
    const selectedIds = new Set(state.recentEvaluationGrid.selectedIds || []);
    if (!selectedIds.size) return;
    state.evaluations = (state.evaluations || []).filter((evaluation) => !selectedIds.has(evaluation.id));
    if (selectedIds.has(state.selectedEvaluationId)) {
      state.selectedEvaluationId = "";
      if (state.activeMain === "entry" && state.activeEntryView === "detail") {
        state.activeEntryView = "landing";
      }
    }
    state.recentEvaluationGrid.selectedIds = [];
    saveState();
    render();
    showToast(`${selectedIds.size} saved evaluation${selectedIds.size === 1 ? "" : "s"} removed.`);
  }

  function updateEntryDraftField(field, value) {
    if (field === "facilityId") {
      if (value === "__add_new_facility__") {
        addFacilityFromEntry();
        return;
      }
      state.entryDraft.facilityId = value;
      const employees = getFacilityEmployees(value);
      const employee = employees[0] || null;
      state.entryDraft.employeeId = employee?.id || "";
      if (employee) {
        const classroom = getClassroomById(employee.classroomId);
        const suggestedType = getSuggestedEvaluationTypeForAgeGroup(classroom?.ageGroup);
        state.entryDraft.evaluationType = suggestedType;
        state.entryDraft.cycles = buildCycleDrafts(suggestedType, state.entryDraft.cycles);
      }
      return;
    }
    if (field === "employeeId") {
      if (value === "__add_new_educator__") {
        addEducatorFromEntry();
        return;
      }
      state.entryDraft.employeeId = value;
      const employee = seedEmployees.find((item) => item.id === value);
      if (employee) {
        state.entryDraft.facilityId = employee.facilityId;
        const classroom = getClassroomById(employee.classroomId);
        const suggestedType = getSuggestedEvaluationTypeForAgeGroup(classroom?.ageGroup);
        state.entryDraft.evaluationType = suggestedType;
        state.entryDraft.cycles = buildCycleDrafts(suggestedType, state.entryDraft.cycles);
      }
      return;
    }
    if (field === "evaluationType") {
      state.entryDraft.evaluationType = value;
      state.entryDraft.cycles = buildCycleDrafts(value, state.entryDraft.cycles);
      return;
    }
    state.entryDraft[field] = value;
  }

  function addFacilityFromEntry() {
    const name = window.prompt("Enter the new facility name:");
    if (!name) return;
    const site = window.prompt("Enter the facility site or campus name:", "Main Site") || "Main Site";
    const localLead = window.prompt("Enter the local lead:", "Regional Lead") || "Regional Lead";
    const county = window.prompt("Enter the county:", "Pulaski") || "Pulaski";
    const newId = `fac-${Date.now()}`;
    const newClassroomId = `cls-${Date.now()}-01`;
    const facility = {
      id: newId,
      elsFacilityId: `ELS-FAC-${String(Date.now()).slice(-5)}`,
      licenseNumber: "Pending",
      name: name.trim(),
      provider: name.trim(),
      site: site.trim(),
      localLead: localLead.trim(),
      county: county.trim(),
      status: "Active",
      acceptsVouchers: true,
      capacity: 0,
      address: "Address not provided",
      lastObservation: "",
      lastSyncedAt: new Date().toISOString(),
      localStatus: "Verified",
      stewardNote: "",
      crosswalkId: "",
      classrooms: [
        { id: newClassroomId, elsClassroomId: `ELS-CLS-${String(Date.now()).slice(-5)}`, name: "New Classroom", ageGroup: "Pre-K", capacity: 0, educatorCount: 0, active: true, lastObservation: "" }
      ]
    };
    state.facilities.push(facility);
    state.entryDraft.facilityId = facility.id;
    state.entryDraft.employeeId = "";
    showToast("New facility added to the local observation entry list.");
  }

  function addEducatorFromEntry() {
    if (!state.entryDraft.facilityId) {
      showToast("Select a facility before adding a new educator.");
      return;
    }
    const name = window.prompt("Enter the educator name:");
    if (!name) return;
    const role = window.prompt("Enter the educator role:", "Lead Teacher") || "Lead Teacher";
    const classroomName = window.prompt("Enter the classroom name:", "New Classroom") || "New Classroom";
    const ageGroup = window.prompt("Enter the age group:", "Pre-K") || "Pre-K";
    const facility = state.facilities.find((item) => item.id === state.entryDraft.facilityId);
    if (!facility) return;
    const classroomId = `cls-${Date.now()}-new`;
    const employeeId = `emp-${Date.now()}`;
    facility.classrooms.push({
      id: classroomId,
      elsClassroomId: `ELS-CLS-${String(Date.now()).slice(-5)}`,
      name: classroomName.trim(),
      ageGroup: ageGroup.trim(),
      capacity: 0,
      educatorCount: 1,
      active: true,
      lastObservation: ""
    });
    seedEmployees.push({
      id: employeeId,
      elsEmployeeId: `ELS-EMP-${String(Date.now()).slice(-5)}`,
      facilityId: facility.id,
      classroomId,
      name: name.trim(),
      role: role.trim(),
      tenureStart: new Date().toISOString().slice(0, 10),
      email: "",
      phone: ""
    });
    state.entryDraft.employeeId = employeeId;
    state.entryDraft.evaluationType = getSuggestedEvaluationTypeForAgeGroup(ageGroup);
    state.entryDraft.cycles = buildCycleDrafts(state.entryDraft.evaluationType, state.entryDraft.cycles);
    showToast("New educator added to the local observation entry list.");
  }

  function updateEntryCycleField(index, field, value) {
    if (!state.entryDraft.cycles[index]) return;
    if (field === "startTime") {
      const cycle = state.entryDraft.cycles[index];
      const priorAutoEnd = addMinutesToTime(cycle.startTime, 20);
      cycle.startTime = value;
      if (!cycle.endTime || cycle.endTime === priorAutoEnd) {
        cycle.endTime = addMinutesToTime(value, 20);
      }
      return;
    }
    state.entryDraft.cycles[index][field] = value;
  }

  function updateEntryCycleScore(index, key, value) {
    if (!state.entryDraft.cycles[index]) return;
    state.entryDraft.cycles[index].scores[key] = value;
  }

  async function addDraftAttachments(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const attachments = await Promise.all(files.map(readAttachmentFile));
    state.entryDraft.attachments = [...(state.entryDraft.attachments || []), ...attachments];
    if (!state.entryDraft.attachmentLabel && attachments.length) {
      state.entryDraft.attachmentLabel = attachments.length === 1 ? attachments[0].name : `${attachments.length} uploaded files`;
    }
    saveState();
    render();
    showToast(`${attachments.length} attachment${attachments.length === 1 ? "" : "s"} added to the draft.`);
  }

  function removeDraftAttachment(attachmentId) {
    state.entryDraft.attachments = (state.entryDraft.attachments || []).filter((attachment) => attachment.id !== attachmentId);
    saveState();
    render();
  }

  function readAttachmentFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size || 0,
        dataUrl: typeof reader.result === "string" ? reader.result : "",
        addedAt: new Date().toISOString()
      });
      reader.onerror = () => reject(reader.error || new Error("Unable to read file"));
      reader.readAsDataURL(file);
    });
  }

  function toggleEntryCycle(index) {
    state.entryUi.expandedCycles = state.entryUi.expandedCycles.map((expanded, cycleIndex) => cycleIndex === index ? !expanded : expanded);
  }

  function setEntryTab(tabId) {
    if (["cycle-1", "cycle-2", "cycle-3", "cycle-4", "summary"].includes(tabId)) {
      state.entryUi.activeTab = tabId;
    }
  }

  function resetEntryWorkspaceUi() {
    state.entryUi.expandedCycles = [false, false, false, false];
    state.entryUi.activeTab = "cycle-1";
  }

  function openSaveDecisionModal() {
    state.saveDecisionModal = { open: true };
    saveState();
    render();
  }

  function closeSaveDecisionModal() {
    state.saveDecisionModal = { open: false };
    saveState();
    render();
  }

  function toggleEvaluationDetailCycle(index) {
    state.evaluationDetailUi.expandedCycles = state.evaluationDetailUi.expandedCycles.map((expanded, cycleIndex) => cycleIndex === index ? !expanded : expanded);
  }

  function setEvaluationDetailTab(tabId) {
    state.evaluationDetailUi.activeTab = tabId;
  }

  function saveEvaluationFromDraft() {
    const draft = state.entryDraft;
    const employee = seedEmployees.find((item) => item.id === draft.employeeId);
    if (!employee) {
      showToast("Select an educator before saving the evaluation.");
      return;
    }
    if (!draft.observationDate) {
      showToast("Enter the observation date before saving.");
      return;
    }
    const existingEvaluation = state.editingEvaluationId
      ? (state.evaluations || []).find((item) => item.id === state.editingEvaluationId)
      : null;
    const evaluation = normalizeEvaluationRecord({
      id: existingEvaluation?.id || `eval-${Date.now()}`,
      employeeId: employee.id,
      facilityId: employee.facilityId,
      classroomId: employee.classroomId,
      observationDate: draft.observationDate,
      evaluationType: draft.evaluationType,
      cycles: 4,
      status: existingEvaluation?.status || "In Review",
      evaluatorName: draft.evaluatorName,
      evaluatorRole: existingEvaluation?.evaluatorRole || "Class Observer",
      evaluatorEmail: existingEvaluation?.evaluatorEmail || "ade.observer@example.org",
      submittedAt: existingEvaluation?.submittedAt || new Date().toISOString(),
      attachmentLabel: draft.attachmentLabel || "Electronic evaluation copy",
      attachments: draft.attachments || [],
      overallSummary: draft.overallSummary,
      scoreSummary: draft.overallSummary,
      reviewHistory: existingEvaluation?.reviewHistory || [],
      cyclesData: draft.cycles
    });
    if (existingEvaluation) {
      state.evaluations = state.evaluations.map((item) => item.id === evaluation.id ? evaluation : item);
    } else {
      state.evaluations.unshift(evaluation);
    }
    state.selectedEvaluationId = evaluation.id;
    state.activeEntryView = "detail";
    state.activeMain = "entry";
    state.editingEvaluationId = "";
    state.saveDecisionModal = { open: false };
    state.observationDrafts = (state.observationDrafts || []).filter((item) => item.id !== state.activeObservationDraftId);
    state.activeObservationDraftId = "";
    state.evaluationDetailUi.expandedCycles = [false, false, false, false];
    state.evaluationDetailUi.activeTab = "cycle-1";
    state.evaluationReturn = state.evaluationReturn?.main === "facility"
      ? state.evaluationReturn
      : { main: "entry", facilityView: "employee" };
    saveState();
    render();
    showToast(existingEvaluation ? "Observation entry updated." : "Electronic evaluation saved and linked to the educator.");
  }

  function saveObservationDraftFromEntry() {
    const draftId = state.activeObservationDraftId || `draft-${Date.now()}`;
    const record = buildObservationDraftRecord(state.entryDraft, draftId);
    record.createdAt = state.observationDrafts.find((item) => item.id === draftId)?.createdAt || record.createdAt;
    record.updatedAt = new Date().toISOString();
    state.observationDrafts = [
      record,
      ...(state.observationDrafts || []).filter((item) => item.id !== draftId)
    ];
    state.saveDecisionModal = { open: false };
    state.editingEvaluationId = "";
    state.activeObservationDraftId = "";
    state.entryDraft = createEntryDraft();
    state.activeMain = "entry";
    state.activeEntryView = "landing";
    state.evaluationReturn = { main: "entry", facilityView: "employee" };
    resetEntryWorkspaceUi();
    saveState();
    render();
    showToast("Observation saved to Current Drafts.");
  }

  function applyApprovalDecision(evaluationId, decision) {
    const evaluation = (state.evaluations || []).find((item) => item.id === evaluationId);
    if (!evaluation) return;
    const nextStatus = decision === "approve" ? "Approved" : "Returned";
    let comment = "";
    if (decision === "return") {
      const requestedComment = window.prompt(
        "Add reviewer feedback for the return:",
        "Please review the observation and update the missing or unclear details."
      );
      if (requestedComment === null) return;
      comment = requestedComment.trim();
    }
    evaluation.status = nextStatus;
    evaluation.reviewHistory = [
      ...(evaluation.reviewHistory || []),
      {
        decision: nextStatus,
        reviewer: "ADE/OEC Reviewer",
        decidedAt: new Date().toISOString(),
        comment
      }
    ];
    if (state.evaluationReturn.main === "approval" && state.selectedEvaluationId === evaluationId) {
      state.activeMain = "approval";
      state.activeEntryView = "workspace";
    }
    saveState();
    render();
    showToast(decision === "approve" ? "Observation approved." : "Observation returned for follow-up.");
  }

  function getStats() {
    const facilities = state.facilities.length;
    const classrooms = state.facilities.reduce((total, facility) => total + facility.classrooms.length, 0);
    const ready = state.facilities.filter((facility) => getReadiness(facility) === "Ready").length;
    const needsReview = state.facilities.filter((facility) => getReadiness(facility) !== "Ready").length;
    return { facilities, classrooms, ready, needsReview };
  }

  function getBaseAttentionRecords() {
    return state.facilities.filter((facility) => getFacilityIssues(facility).length > 0 || facility.status !== "Active");
  }

  function getAttentionRecords() {
    const search = state.attentionGrid.search.trim().toLowerCase();
    const records = getBaseAttentionRecords().filter((facility) => {
      if (!search) return true;
      const issueText = getFacilityIssues(facility).map((issue) => issue.label).join(" ");
      const haystack = [
        facility.name,
        facility.provider,
        facility.site,
        facility.elsFacilityId,
        facility.licenseNumber,
        facility.crosswalkId,
        facility.localLead,
        facility.county,
        facility.status,
        getReadiness(facility),
        issueText
      ].join(" ").toLowerCase();
      return haystack.includes(search);
    });

    const direction = state.attentionGrid.sortDirection === "desc" ? -1 : 1;
    return records.sort((left, right) => {
      const leftValue = getAttentionSortValue(left, state.attentionGrid.sortKey);
      const rightValue = getAttentionSortValue(right, state.attentionGrid.sortKey);
      if (leftValue < rightValue) return -1 * direction;
      if (leftValue > rightValue) return 1 * direction;
      return left.name.localeCompare(right.name);
    });
  }

  function getAttentionSortValue(facility, sortKey) {
    const issue = getFacilityIssues(facility)[0] || { label: facility.status === "Active" ? "Review needed" : "Inactive license" };
    const readinessWeight = {
      "Needs Review": 1,
      Inactive: 2,
      Ready: 3
    };
    const values = {
      facility: facility.name,
      els: facility.elsFacilityId || "",
      lead: facility.localLead || "",
      county: facility.county || "",
      status: facility.status || "",
      readiness: readinessWeight[getReadiness(facility)] || 99,
      issue: issue.label,
      classrooms: facility.classrooms.length
    };
    return values[sortKey] ?? facility.name;
  }

  function getFilteredFacilities() {
    const search = state.filters.search.trim().toLowerCase();
    const visitNeedFilter = ["All", "Due Soon", "Scheduled", "On Track", "Historical"].includes(state.filters.readiness)
      ? state.filters.readiness
      : "All";
    const facilities = state.facilities.filter((facility) => {
      const plan = getFacilityObservationPlan(facility);
      const contact = getPrimaryContact(facility);
      const visitNeed = getVisitNeed(facility, plan);
      const haystack = [
        facility.name,
        facility.provider,
        facility.site,
        facility.elsFacilityId,
        facility.licenseNumber,
        facility.county,
        facility.localLead,
        contact.name,
        contact.email,
        contact.phone,
        visitNeed,
        plan.frequency
      ].join(" ").toLowerCase();
      const matchesSearch = !search || haystack.includes(search);
      const matchesLead = state.filters.localLead === "All" || facility.localLead === state.filters.localLead;
      const matchesStatus = state.filters.status === "All" || facility.status === state.filters.status;
      const matchesReadiness = visitNeedFilter === "All" || visitNeed === visitNeedFilter;
      return matchesSearch && matchesLead && matchesStatus && matchesReadiness;
    });
    const direction = state.rosterGrid.sortDirection === "desc" ? -1 : 1;
    return facilities.sort((left, right) => {
      const leftValue = getRosterSortValue(left, state.rosterGrid.sortKey);
      const rightValue = getRosterSortValue(right, state.rosterGrid.sortKey);
      if (leftValue < rightValue) return -1 * direction;
      if (leftValue > rightValue) return 1 * direction;
      return left.name.localeCompare(right.name);
    });
  }

  function getRosterSortValue(facility, sortKey) {
    const plan = getFacilityObservationPlan(facility);
    const contact = getPrimaryContact(facility);
    const values = {
      facility: facility.name.toLowerCase(),
      els: (facility.elsFacilityId || "").toLowerCase(),
      lead: `${facility.localLead || ""} ${facility.county || ""}`.toLowerCase(),
      contact: contact.name.toLowerCase(),
      required: plan.required,
      remaining: plan.remaining,
      nextDue: plan.nextDue || "9999-12-31"
    };
    return values[sortKey] ?? facility.name.toLowerCase();
  }

  function getSelectedFacility() {
    return state.facilities.find((facility) => facility.id === state.selectedFacilityId);
  }

  function getFacilityEmployees(facilityId) {
    return seedEmployees
      .filter((employee) => employee.facilityId === facilityId)
      .sort((left, right) => left.name.localeCompare(right.name));
  }

  function getSelectedEmployee() {
    return seedEmployees.find((employee) => employee.id === state.selectedEmployeeId);
  }

  function getEmployeeFacility(employee) {
    return state.facilities.find((facility) => facility.id === employee.facilityId);
  }

  function getEmployeeAssignmentHistory(employee) {
    return (employee.assignmentHistory?.length ? employee.assignmentHistory : [
      {
        facilityId: employee.facilityId,
        classroomId: employee.classroomId,
        role: employee.role,
        startDate: employee.tenureStart,
        endDate: "",
        current: true
      }
    ]).map((assignment) => {
      const facility = state.facilities.find((item) => item.id === assignment.facilityId);
      const classroom = getClassroomById(assignment.classroomId);
      return {
        ...assignment,
        facilityName: facility?.name || "Unknown facility",
        facilitySite: facility?.site || "",
        classroomName: classroom?.name || "Unassigned",
        ageGroup: classroom?.ageGroup || "Missing"
      };
    });
  }

  function getClassroomById(classroomId) {
    return state.facilities
      .flatMap((facility) => facility.classrooms)
      .find((classroom) => classroom.id === classroomId);
  }

  function getEmployeeObservations(employeeId) {
    return (state.evaluations || [])
      .filter((observation) => observation.employeeId === employeeId)
      .sort((left, right) => new Date(right.observationDate) - new Date(left.observationDate));
  }

  function renderAssignmentHistoryItem(assignment) {
    return `
      <div class="flex flex-col gap-3 rounded-md border border-slate-200 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <div class="font-medium text-slate-950">${escapeHtml(assignment.facilityName)}</div>
            <span class="inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${assignment.current ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"}">${assignment.current ? "Current assignment" : "Previous assignment"}</span>
          </div>
          <div class="mt-1 text-sm text-slate-600">${escapeHtml(assignment.role || "Educator")} | ${escapeHtml(assignment.classroomName)} | ${escapeHtml(assignment.ageGroup)}</div>
          <div class="mt-1 text-xs text-slate-500">${escapeHtml(assignment.facilitySite || "")}</div>
        </div>
        <div class="text-sm text-slate-600">
          ${formatDate(assignment.startDate)}${assignment.endDate ? ` - ${formatDate(assignment.endDate)}` : " - Present"}
        </div>
      </div>
    `;
  }

  function getFacilityIssues(facility) {
    const issues = [];
    if (!facility.elsFacilityId) issues.push({ label: "Missing ELS facility ID", detail: "The observation record cannot preserve the ELS facility reference." });
    if (!facility.licenseNumber) issues.push({ label: "Missing license number", detail: "Reports may not align cleanly with licensing records." });
    if (!facility.crosswalkId) issues.push({ label: "Missing ADE crosswalk ID", detail: "ADE needs a local identifier to keep ELS records connected across workflows." });
    if (!facility.localLead) issues.push({ label: "Missing local lead", detail: "Users may not be able to filter by local lead area." });
    if (!facility.county) issues.push({ label: "Missing county", detail: "County-level rollups may be incomplete." });
    if (!facility.classrooms.length) issues.push({ label: "No classrooms available", detail: "Observers cannot link an observation to a classroom." });
    const missingAge = facility.classrooms.filter((classroom) => classroom.active && !classroom.ageGroup);
    if (missingAge.length) issues.push({ label: `${missingAge.length} classroom age group missing`, detail: "Observation type validation depends on classroom age group." });
    if (facility.localStatus && facility.localStatus !== "Verified") issues.push({ label: `Local status: ${facility.localStatus}`, detail: facility.stewardNote || "Local validation is not complete." });
    return issues;
  }

  function getReadiness(facility) {
    if (facility.status !== "Active") return "Inactive";
    return getFacilityIssues(facility).length === 0 ? "Ready" : "Needs Review";
  }

  function validateObservationType(classroom, observationType) {
    if (!classroom.ageGroup) {
      return { ok: false, message: "Classroom age group is missing, so the observation type cannot be validated." };
    }
    const group = classroom.ageGroup.toLowerCase();
    const type = observationType.toLowerCase();
    if (type === "infant-toddler" && (group.includes("infant") || group.includes("toddler"))) {
      return { ok: true, message: "Observation type matches the selected classroom age group." };
    }
    if (type === "pre-k" && group.includes("pre-k")) {
      return { ok: true, message: "Observation type matches the selected classroom age group." };
    }
    if (type === "k-3" && (group.includes("k-2") || group.includes("k-3") || group.includes("third"))) {
      return { ok: true, message: "Observation type matches the selected classroom age group." };
    }
    return { ok: false, message: `${observationType} does not match ${classroom.ageGroup}.` };
  }

  function runSync() {
    const now = new Date().toISOString();
    state.syncRunCount += 1;
    const oddRun = state.syncRunCount % 2 === 1;
    let added = 0;
    let updated = 0;
    let flagged = 0;

    if (oddRun && !state.facilities.some((facility) => facility.id === "fac-12155")) {
      state.facilities.push({
        id: "fac-12155",
        elsFacilityId: "ELS-FAC-12155",
        licenseNumber: "AR-CC-12155",
        name: "Bentonville Bright Futures",
        provider: "Northwest Family Services",
        site: "Bentonville West",
        localLead: "Northwest Arkansas",
        county: "Benton",
        status: "Active",
        acceptsVouchers: true,
        capacity: 58,
        address: "680 West Park Street, Bentonville, AR",
        lastObservation: "",
        lastSyncedAt: now,
        localStatus: "Needs Review",
        stewardNote: "New facility detected during latest ELS sync.",
        crosswalkId: "",
        classrooms: [
          { id: "cls-12155-01", elsClassroomId: "ELS-CLS-88610", name: "Toddler West", ageGroup: "Toddler", capacity: 14, educatorCount: 2, active: true, lastObservation: "" },
          { id: "cls-12155-02", elsClassroomId: "ELS-CLS-88611", name: "Pre-K West", ageGroup: "Pre-K", capacity: 18, educatorCount: 2, active: true, lastObservation: "" }
        ]
      });
      added = 1;
      flagged = 1;
    } else {
      const facility = state.facilities.find((item) => item.id === "fac-10280");
      if (facility) {
        const classroom = facility.classrooms.find((item) => item.id === "cls-10280-02");
        if (classroom && !classroom.ageGroup) {
          classroom.ageGroup = "Toddler";
          facility.localStatus = "Verified";
          facility.stewardNote = "Age group refreshed from latest ELS sync.";
          updated += 1;
        } else {
          facility.capacity += 1;
          updated += 1;
        }
        facility.lastSyncedAt = now;
      }
    }

    state.facilities = state.facilities.map((facility) => ({ ...facility, lastSyncedAt: facility.lastSyncedAt || now }));
    flagged += state.facilities.filter((facility) => getReadiness(facility) !== "Ready").length;
    state.lastSyncAt = now;
    state.lastSyncSummary = {
      added,
      updated: updated || state.facilities.length,
      flagged,
      message: "ELS sync completed against local sample data."
    };
    state.syncHistory.unshift({
      id: `sync-${Date.now()}`,
      ranAt: now,
      source: "ELS local sample sync",
      added,
      updated: updated || state.facilities.length,
      flagged,
      status: "Completed"
    });
    saveState();
    render();
    showToast("ELS sync completed locally.");
  }

  function createDraft() {
    const facility = getSelectedFacility();
    if (!facility) return;
    const classroom = facility.classrooms.find((item) => item.id === state.draftSetup.classroomId) || facility.classrooms.find((item) => item.active);
    if (!classroom) return;
    const validation = validateObservationType(classroom, state.draftSetup.observationType);
    if (!validation.ok) return;
    state.observationDrafts.unshift({
      id: `draft-${Date.now()}`,
      facilityId: facility.id,
      elsFacilityId: facility.elsFacilityId,
      classroomId: classroom.id,
      elsClassroomId: classroom.elsClassroomId,
      observationType: state.draftSetup.observationType,
      createdAt: new Date().toISOString(),
      status: "Prepared"
    });
    saveState();
    render();
    showToast("Observation draft prepared with ELS identifiers.");
  }

  function currentMainLabel() {
    return mainNav.find((item) => item.id === state.activeMain)?.label || "Facility Management";
  }

  function formatDate(value) {
    if (!value) return "";
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T00:00:00`));
  }

  function formatDateTime(value) {
    if (!value) return "";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(value));
  }

  function addMinutesToTime(timeValue, minutesToAdd) {
    if (!timeValue || !timeValue.includes(":")) return "";
    const [hoursText, minutesText] = timeValue.split(":");
    const hours = Number(hoursText);
    const minutes = Number(minutesText);
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return "";
    const totalMinutes = hours * 60 + minutes + minutesToAdd;
    const normalized = ((totalMinutes % 1440) + 1440) % 1440;
    const nextHours = String(Math.floor(normalized / 60)).padStart(2, "0");
    const nextMinutes = String(normalized % 60).padStart(2, "0");
    return `${nextHours}:${nextMinutes}`;
  }

  function formatFileSize(size) {
    if (!size) return "0 KB";
    if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  function unique(values) {
    return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("`", "&#096;");
  }

  function safeCreateIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = `
      <div class="rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
        ${escapeHtml(message)}
      </div>
    `;
    window.setTimeout(() => {
      toast.innerHTML = "";
    }, 2200);
  }

  document.addEventListener("click", (event) => {
    const mainButton = event.target.closest("[data-main-nav]");
    if (mainButton) {
      if (state.activeMain === "entry" && state.activeEntryView === "workspace" && mainButton.dataset.mainNav !== "entry") {
        archiveCurrentObservationDraft();
        state.entryDraft = createEntryDraft();
        state.activeObservationDraftId = "";
        state.editingEvaluationId = "";
      }
      state.activeMain = mainButton.dataset.mainNav;
      if (state.activeMain === "facility") {
        state.facilityView = "roster";
        state.selectedEmployeeId = "";
      }
      if (state.activeMain === "entry") {
        state.activeEntryView = "landing";
        state.evaluationReturn = { main: "entry", facilityView: "employee" };
        resetEntryWorkspaceUi();
      }
      saveState();
      render();
      return;
    }

    const tabButton = event.target.closest("[data-facility-tab]");
    if (tabButton) {
      state.activeFacilityTab = tabButton.dataset.facilityTab;
      saveState();
      render();
      return;
    }

    const adminTabButton = event.target.closest("[data-admin-tab]");
    if (adminTabButton) {
      state.activeAdminTab = adminTabButton.dataset.adminTab;
      saveState();
      render();
      return;
    }

    const rosterSort = event.target.closest("[data-roster-sort]");
    if (rosterSort) {
      const sortKey = rosterSort.dataset.rosterSort;
      if (state.rosterGrid.sortKey === sortKey) {
        state.rosterGrid.sortDirection = state.rosterGrid.sortDirection === "asc" ? "desc" : "asc";
      } else {
        state.rosterGrid.sortKey = sortKey;
        state.rosterGrid.sortDirection = "asc";
      }
      saveState();
      render();
      return;
    }

    const entryTabButton = event.target.closest("[data-entry-tab]");
    if (entryTabButton) {
      setEntryTab(entryTabButton.dataset.entryTab);
      saveState();
      render();
      return;
    }

    const toggleEvaluationCycle = event.target.closest("[data-toggle-evaluation-cycle]");
    if (toggleEvaluationCycle) {
      toggleEvaluationDetailCycle(Number(toggleEvaluationCycle.dataset.toggleEvaluationCycle));
      saveState();
      render();
      return;
    }

    const evaluationDetailTab = event.target.closest("[data-evaluation-detail-tab]");
    if (evaluationDetailTab) {
      setEvaluationDetailTab(evaluationDetailTab.dataset.evaluationDetailTab);
      saveState();
      render();
      return;
    }

    const selectAdminUser = event.target.closest("[data-select-admin-user]");
    if (selectAdminUser) {
      state.selectedAdminUserId = selectAdminUser.dataset.selectAdminUser;
      saveState();
      render();
      return;
    }

    const selectAdminRole = event.target.closest("[data-select-admin-role]");
    if (selectAdminRole) {
      state.selectedAdminRoleId = selectAdminRole.dataset.selectAdminRole;
      saveState();
      render();
      return;
    }

    const addUserRole = event.target.closest("[data-add-user-role]");
    if (addUserRole) {
      const user = (state.adminUsers || []).find((item) => item.id === addUserRole.dataset.addUserRole);
      if (user && !user.roles.includes(addUserRole.dataset.roleId)) {
        user.roles.push(addUserRole.dataset.roleId);
        addAdminAuditEntry("Assigned role", user.name, `${getAdminRoleById(addUserRole.dataset.roleId)?.name || "Role"} added to user profile.`);
        saveState();
        render();
      }
      return;
    }

    const removeUserRole = event.target.closest("[data-remove-user-role]");
    if (removeUserRole) {
      const user = (state.adminUsers || []).find((item) => item.id === removeUserRole.dataset.removeUserRole);
      if (user) {
        user.roles = user.roles.filter((roleId) => roleId !== removeUserRole.dataset.roleId);
        addAdminAuditEntry("Removed role", user.name, `${getAdminRoleById(removeUserRole.dataset.roleId)?.name || "Role"} removed from user profile.`);
        saveState();
        render();
      }
      return;
    }

    const attentionSort = event.target.closest("[data-attention-sort]");
    if (attentionSort) {
      const sortKey = attentionSort.dataset.attentionSort;
      if (state.attentionGrid.sortKey === sortKey) {
        state.attentionGrid.sortDirection = state.attentionGrid.sortDirection === "asc" ? "desc" : "asc";
      } else {
        state.attentionGrid.sortKey = sortKey;
        state.attentionGrid.sortDirection = "asc";
      }
      saveState();
      render();
      return;
    }

    const approvalSort = event.target.closest("[data-approval-sort]");
    if (approvalSort) {
      const sortKey = approvalSort.dataset.approvalSort;
      if (state.approvalGrid.sortKey === sortKey) {
        state.approvalGrid.sortDirection = state.approvalGrid.sortDirection === "asc" ? "desc" : "asc";
      } else {
        state.approvalGrid.sortKey = sortKey;
        state.approvalGrid.sortDirection = sortKey === "submittedAt" ? "desc" : "asc";
      }
      saveState();
      render();
      return;
    }

    const goTab = event.target.closest("[data-go-tab]");
    const selectFacility = event.target.closest("[data-select-facility]");
    if (goTab) {
      state.activeFacilityTab = goTab.dataset.goTab;
      if (!selectFacility) {
        state.activeMain = "facility";
        saveState();
        render();
        return;
      }
    }

    if (selectFacility) {
      state.selectedFacilityId = selectFacility.dataset.selectFacility;
      state.activeMain = "facility";
      state.facilityView = "detail";
      state.selectedEmployeeId = "";
      saveState();
      render();
      return;
    }

    const selectEmployee = event.target.closest("[data-select-employee]");
    if (selectEmployee) {
      const employee = seedEmployees.find((item) => item.id === selectEmployee.dataset.selectEmployee);
      if (employee) {
        state.selectedEmployeeId = employee.id;
        state.selectedFacilityId = employee.facilityId;
        state.activeMain = "facility";
        state.facilityView = "employee";
        saveState();
        render();
      }
      return;
    }

    const selectEvaluation = event.target.closest("[data-select-evaluation]");
    if (selectEvaluation) {
      const evaluation = (state.evaluations || []).find((item) => item.id === selectEvaluation.dataset.selectEvaluation);
      if (evaluation) {
        state.selectedEmployeeId = evaluation.employeeId;
        state.selectedFacilityId = evaluation.facilityId;
      }
      state.selectedEvaluationId = selectEvaluation.dataset.selectEvaluation;
      state.activeMain = "entry";
      state.activeEntryView = "detail";
      state.evaluationDetailUi.expandedCycles = [false, false, false, false];
      state.evaluationDetailUi.activeTab = "cycle-1";
      state.evaluationReturn = {
        main: selectEvaluation.dataset.evaluationReturnMain || "entry",
        facilityView: selectEvaluation.dataset.evaluationReturnView || "employee"
      };
      saveState();
      render();
      return;
    }

    const editEvaluation = event.target.closest("[data-edit-evaluation]");
    if (editEvaluation) {
      startEditingEvaluation(
        editEvaluation.dataset.editEvaluation,
        editEvaluation.dataset.evaluationReturnMain || "entry",
        editEvaluation.dataset.evaluationReturnView || "employee"
      );
      return;
    }

    const reviewFacility = event.target.closest("[data-review-facility]");
    if (reviewFacility) {
      state.validationReviews[reviewFacility.dataset.reviewFacility] = new Date().toISOString();
      saveState();
      render();
      showToast("Validation review saved locally.");
      return;
    }

    const approvalDecision = event.target.closest("[data-approval-decision]");
    if (approvalDecision) {
      applyApprovalDecision(approvalDecision.dataset.evaluationId, approvalDecision.dataset.approvalDecision);
      return;
    }

    const toggleRecentEvaluation = event.target.closest("[data-toggle-recent-evaluation]");
    if (toggleRecentEvaluation) {
      toggleRecentEvaluationSelection(toggleRecentEvaluation.dataset.toggleRecentEvaluation);
      saveState();
      render();
      return;
    }

    const openObservationDraftButton = event.target.closest("[data-open-observation-draft]");
    if (openObservationDraftButton) {
      openObservationDraft(openObservationDraftButton.dataset.openObservationDraft);
      return;
    }

    const deleteObservationDraftButton = event.target.closest("[data-delete-observation-draft]");
    if (deleteObservationDraftButton) {
      deleteObservationDraft(deleteObservationDraftButton.dataset.deleteObservationDraft);
      return;
    }

    const removeDraftAttachmentButton = event.target.closest("[data-remove-draft-attachment]");
    if (removeDraftAttachmentButton) {
      removeDraftAttachment(removeDraftAttachmentButton.dataset.removeDraftAttachment);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;

    const action = actionButton.dataset.action;
    if (action === "run-sync") runSync();
    if (action === "create-demo-user") {
      const timestamp = Date.now();
      const demoUser = {
        id: `usr-${timestamp}`,
        name: "Demo Evaluator",
        email: `demo.evaluator.${String(timestamp).slice(-4)}@ade.example.org`,
        phone: "(501) 555-0499",
        status: "Pending",
        roles: ["role-evaluator"],
        region: "Central",
        county: "Pulaski",
        localLead: "City of Little Rock",
        assignments: ["Newly created evaluator profile", "Awaiting final regional assignment"],
        facilityIds: ["fac-10017"],
        lastActive: "",
        createdAt: new Date().toISOString()
      };
      state.adminUsers.unshift(demoUser);
      state.selectedAdminUserId = demoUser.id;
      addAdminAuditEntry("Created user account", demoUser.name, "Demo evaluator account created locally for walkthrough purposes.");
      saveState();
      render();
      showToast("Demo user created.");
      return;
    }
    if (action === "toggle-admin-user-status") {
      const user = (state.adminUsers || []).find((item) => item.id === actionButton.dataset.userId);
      if (user) {
        user.status = user.status === "Active" ? "Inactive" : "Active";
        if (user.status === "Active" && !user.lastActive) {
          user.lastActive = new Date().toISOString();
        }
        addAdminAuditEntry(user.status === "Active" ? "Activated user account" : "Deactivated user account", user.name, `Account status changed to ${user.status}.`);
        saveState();
        render();
        showToast(`User marked ${user.status.toLowerCase()}.`);
      }
      return;
    }
    if (action === "edit-admin-user") {
      const user = (state.adminUsers || []).find((item) => item.id === actionButton.dataset.userId);
      if (user) {
        const updatedName = window.prompt("Update the user name:", user.name);
        if (updatedName === null) return;
        const updatedLead = window.prompt("Update the local lead assignment:", user.localLead);
        if (updatedLead === null) return;
        user.name = updatedName.trim() || user.name;
        user.localLead = updatedLead.trim() || user.localLead;
        addAdminAuditEntry("Edited user profile", user.name, "User profile name or local lead assignment was updated.");
        saveState();
        render();
        showToast("User profile updated.");
      }
      return;
    }
    if (action === "back-to-facility-roster") {
      state.facilityView = "roster";
      state.activeMain = "facility";
      state.selectedEmployeeId = "";
      saveState();
      render();
      return;
    }
    if (action === "back-to-facility-detail") {
      const employee = getSelectedEmployee();
      if (employee) {
        state.selectedFacilityId = employee.facilityId;
      }
      state.facilityView = "detail";
      state.activeMain = "facility";
      saveState();
      render();
      return;
    }
    if (action === "back-to-evaluation-origin") {
      if (state.evaluationReturn.main === "facility") {
        state.activeMain = "facility";
        state.facilityView = state.evaluationReturn.facilityView || "employee";
      } else if (state.evaluationReturn.main === "approval") {
        state.activeMain = "approval";
        state.activeEntryView = "workspace";
      } else {
        state.activeMain = "entry";
        state.activeEntryView = "landing";
      }
      saveState();
      render();
      return;
    }
    if (action === "start-new-observation") {
      if (isDraftMeaningful(state.entryDraft) && !state.editingEvaluationId && state.activeEntryView !== "detail") {
        archiveCurrentObservationDraft();
      }
      state.saveDecisionModal = { open: false };
      state.entryDraft = createEntryDraft();
      state.activeObservationDraftId = "";
      state.editingEvaluationId = "";
      state.activeMain = "entry";
      state.activeEntryView = "workspace";
      state.evaluationReturn = { main: "entry", facilityView: "employee" };
      resetEntryWorkspaceUi();
      saveState();
      render();
      return;
    }
    if (action === "continue-entry-draft") {
      state.saveDecisionModal = { open: false };
      state.activeMain = "entry";
      state.activeEntryView = "workspace";
      state.evaluationReturn = { main: "entry", facilityView: "employee" };
      saveState();
      render();
      return;
    }
    if (action === "back-to-entry-landing") {
      archiveCurrentObservationDraft();
      state.saveDecisionModal = { open: false };
      state.editingEvaluationId = "";
      state.activeObservationDraftId = "";
      state.entryDraft = createEntryDraft();
      state.activeMain = "entry";
      state.activeEntryView = "landing";
      saveState();
      render();
      return;
    }
    if (action === "start-entry-for-employee") {
      const employee = seedEmployees.find((item) => item.id === actionButton.dataset.employeeId);
      if (employee) {
        const classroom = getClassroomById(employee.classroomId);
        state.entryDraft = createEntryDraft({
          facilityId: employee.facilityId,
          employeeId: employee.id,
          evaluationType: getSuggestedEvaluationTypeForAgeGroup(classroom?.ageGroup)
        });
        state.activeObservationDraftId = "";
        state.editingEvaluationId = "";
        state.saveDecisionModal = { open: false };
        state.activeMain = "entry";
        state.activeEntryView = "workspace";
        state.evaluationReturn = { main: "facility", facilityView: "employee" };
        resetEntryWorkspaceUi();
        saveState();
        render();
      }
      return;
    }
    if (action === "save-evaluation") {
      if (state.editingEvaluationId) {
        saveEvaluationFromDraft();
      } else {
        openSaveDecisionModal();
      }
      return;
    }
    if (action === "save-observation-as-draft") {
      saveObservationDraftFromEntry();
      return;
    }
    if (action === "save-observation-complete") {
      saveEvaluationFromDraft();
      return;
    }
    if (action === "close-save-decision-modal") {
      closeSaveDecisionModal();
      return;
    }
    if (action === "delete-selected-recent-evaluations") {
      deleteSelectedRecentEvaluations();
      return;
    }
    if (action === "reset-demo") {
      state = createInitialState();
      saveState();
      render();
      showToast("Local demo data reset.");
      return;
    }
    if (action === "create-draft") createDraft();
  });

  document.addEventListener("input", (event) => {
    const attentionSearch = event.target.closest("[data-attention-search]");
    if (attentionSearch) {
      state.attentionGrid.search = attentionSearch.value;
      saveState();
      window.clearTimeout(filterRenderTimer);
      filterRenderTimer = window.setTimeout(render, 180);
      return;
    }

    const approvalSearch = event.target.closest("[data-approval-search]");
    if (approvalSearch) {
      state.approvalGrid.search = approvalSearch.value;
      saveState();
      window.clearTimeout(filterRenderTimer);
      filterRenderTimer = window.setTimeout(render, 180);
      return;
    }

    const adminUserSearch = event.target.closest("[data-admin-user-search]");
    if (adminUserSearch) {
      state.adminUserFilters.search = adminUserSearch.value;
      saveState();
      window.clearTimeout(filterRenderTimer);
      filterRenderTimer = window.setTimeout(render, 180);
      return;
    }

    const filter = event.target.closest("[data-filter]");
    if (filter) {
      state.filters[filter.dataset.filter] = filter.value;
      saveState();
      window.clearTimeout(filterRenderTimer);
      filterRenderTimer = window.setTimeout(render, 180);
      return;
    }

    const crosswalk = event.target.closest("[data-crosswalk]");
    if (crosswalk) {
      const facility = state.facilities.find((item) => item.id === crosswalk.dataset.crosswalk);
      if (facility) {
        facility.crosswalkId = crosswalk.value;
        saveState();
      }
      return;
    }

    const entryField = event.target.closest("[data-entry-field]");
    if (entryField) {
      updateEntryDraftField(entryField.dataset.entryField, entryField.value);
      saveState();
      render();
      return;
    }

    const cycleField = event.target.closest("[data-cycle-field]");
    if (cycleField) {
      updateEntryCycleField(Number(cycleField.dataset.cycleIndex), cycleField.dataset.cycleField, cycleField.value);
      saveState();
      return;
    }

    const cycleScore = event.target.closest("[data-cycle-score]");
    if (cycleScore) {
      updateEntryCycleScore(Number(cycleScore.dataset.cycleIndex), cycleScore.dataset.cycleScore, cycleScore.value);
      saveState();
      return;
    }
  });

  document.addEventListener("change", (event) => {
    const filter = event.target.closest("[data-filter]");
    if (filter) {
      state.filters[filter.dataset.filter] = filter.value;
      saveState();
      render();
      return;
    }

    const approvalFilter = event.target.closest("[data-approval-filter]");
    if (approvalFilter) {
      state.approvalGrid[approvalFilter.dataset.approvalFilter] = approvalFilter.value;
      saveState();
      render();
      return;
    }

    const adminUserFilter = event.target.closest("[data-admin-user-filter]");
    if (adminUserFilter) {
      state.adminUserFilters[adminUserFilter.dataset.adminUserFilter] = adminUserFilter.value;
      saveState();
      render();
      return;
    }

    const toggleAllRecentEvaluationsInput = event.target.closest("[data-toggle-all-recent-evaluations]");
    if (toggleAllRecentEvaluationsInput) {
      toggleAllRecentEvaluations(toggleAllRecentEvaluationsInput.checked);
      saveState();
      render();
      return;
    }

    const entryAttachmentsInput = event.target.closest("[data-entry-attachments]");
    if (entryAttachmentsInput) {
      addDraftAttachments(entryAttachmentsInput.files).catch(() => {
        showToast("Unable to attach one or more files.");
      });
      entryAttachmentsInput.value = "";
      return;
    }

    const mobileNav = event.target.closest("[data-action='mobile-main-nav']");
    if (mobileNav) {
      if (state.activeMain === "entry" && state.activeEntryView === "workspace" && mobileNav.value !== "entry") {
        archiveCurrentObservationDraft();
        state.entryDraft = createEntryDraft();
        state.activeObservationDraftId = "";
        state.editingEvaluationId = "";
      }
      state.activeMain = mobileNav.value;
      if (state.activeMain === "facility") {
        state.facilityView = "roster";
        state.selectedEmployeeId = "";
      }
      if (state.activeMain === "entry") {
        state.activeEntryView = "landing";
        state.evaluationReturn = { main: "entry", facilityView: "employee" };
        resetEntryWorkspaceUi();
      }
      saveState();
      render();
      return;
    }

    const rolePermissionToggle = event.target.closest("[data-role-permission]");
    if (rolePermissionToggle) {
      const role = (state.adminRoles || []).find((item) => item.id === rolePermissionToggle.dataset.rolePermission);
      if (role) {
        role.permissions[rolePermissionToggle.dataset.permissionKey] = rolePermissionToggle.checked;
        addAdminAuditEntry("Updated permissions", role.name, `${permissionLabel(rolePermissionToggle.dataset.permissionKey)} ${rolePermissionToggle.checked ? "enabled" : "disabled"} for selected role.`);
        saveState();
        render();
      }
      return;
    }

    const syncCadence = event.target.closest("[data-action='sync-cadence']");
    if (syncCadence) {
      state.syncCadence = syncCadence.value;
      saveState();
      render();
      return;
    }

    const draftClassroom = event.target.closest("[data-action='draft-classroom']");
    if (draftClassroom) {
      state.draftSetup.classroomId = draftClassroom.value;
      saveState();
      render();
      return;
    }

    const draftObservationType = event.target.closest("[data-action='draft-observation-type']");
    if (draftObservationType) {
      state.draftSetup.observationType = draftObservationType.value;
      saveState();
      render();
      return;
    }

    const entryField = event.target.closest("[data-entry-field]");
    if (entryField) {
      updateEntryDraftField(entryField.dataset.entryField, entryField.value);
      saveState();
      render();
      return;
    }

    const cycleScore = event.target.closest("[data-cycle-score]");
    if (cycleScore) {
      updateEntryCycleScore(Number(cycleScore.dataset.cycleIndex), cycleScore.dataset.cycleScore, cycleScore.value);
      saveState();
      render();
    }
  });

  render();
})();
