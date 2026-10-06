export type TelemetryType = 'CDR-CELL' | 'EVTX-SYS' | 'PCAP-WIRE' | 'UPI-CORE' | 'AUDITD-SSH';

export type SignalChannel = 'all' | 'evtx' | 'pcap' | 'upi' | 'cdr' | 'linux';

export type ActiveModule = 
  | 'overview' 
  | 'evidence' 
  | 'spectrogram' 
  | 'attack-graph' 
  | 'hypothesis' 
  | 'certificates';

export interface Exhibit {
  id: string; // e.g. '#EV-03'
  timestampIST: string;
  timestampUTC: string;
  timeOffset: string;
  telemetry: TelemetryType;
  channel: SignalChannel;
  hostEntity: string;
  title: string;
  corroboratedEvidence: string;
  custodyStatus: string;
  custodyType: 'verified' | 'fips' | 'flagged';
  mitreTactic?: string;
  mitreId?: string;
  provenance: {
    subjectProcess: string;
    pid: string;
    parentProcess: string;
    securityPrincipal: string;
    tokenIntegrity: string;
    targetHostFQDN: string;
    decodedPayload: string;
    sha256Digest: string;
    merkleLeafRoot: string;
    knownMatch: string;
    physicalImage: string;
    writeBlocker: string;
    certHashRecord: string;
  };
}

export interface EvidenceItem {
  id: string;
  fileName: string;
  size: string;
  sizeBytes: number;
  sha256: string;
  md5: string;
  sha3_512: string;
  verified: boolean;
  acquisitionDate: string;
  writeBlockerSerial: string;
  officer: string;
  category: 'Disk Image (E01)' | 'Network Capture (PCAP)' | 'Telephony CDR (CSV)' | 'Financial Core (JSON)' | 'Memory Dump (RAW)';
  deviceModel: string;
  sectorCount?: string;
  notes: string;
}

export interface AttackNode {
  id: string;
  label: string;
  type: 'access' | 'execution' | 'c2' | 'privilege' | 'lateral' | 'exfiltration';
  host: string;
  timestamp: string;
  mitreId: string;
  exhibitId: string;
  status: 'critical' | 'alert' | 'monitored';
  x: number;
  y: number;
  description: string;
}

export interface Hypothesis {
  id: string;
  code: string;
  title: string;
  likelihood: number; // percentage
  bayesRatio: string;
  status: 'leading' | 'refuted' | 'contingent';
  summary: string;
  actorAttribution: string;
  linkedExhibits: string[];
  evidenceWeight: string;
  keyWeakness: string;
}
