CREATE CONSTRAINT uco_artifact_id IF NOT EXISTS 
FOR (a:ObservableObject) REQUIRE a.id IS UNIQUE;

CREATE CONSTRAINT uco_case_id IF NOT EXISTS 
FOR (c:InvestigationCase) REQUIRE c.id IS UNIQUE;

CREATE CONSTRAINT uco_identity_id IF NOT EXISTS 
FOR (i:Identity) REQUIRE i.id IS UNIQUE;

CREATE INDEX idx_file_hash IF NOT EXISTS FOR (f:FileFacet) ON (f.sha256);
CREATE INDEX idx_process_name IF NOT EXISTS FOR (p:ProcessFacet) ON (p.name);
CREATE INDEX idx_ip_address IF NOT EXISTS FOR (ip:IPAddressFacet) ON (ip.value);