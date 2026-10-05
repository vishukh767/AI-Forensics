import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from typing import Generator, Dict, Any
import Evtx.Evtx as evtx

def parse_evtx_records(file_path: str) -> Generator[Dict[str, Any], None, None]:
    """
    Parses binary Windows Event Log (.evtx) files into normalized forensic records.
    """
    with evtx.Evtx(file_path) as log:
        for record in log.records():
            try:
                xml_str = record.xml()
                root = ET.fromstring(xml_str)
                ns = {'ns': 'http://schemas.microsoft.com/win/2004/08/events/event'}

                system = root.find('ns:System', ns)
                if system is None:
                    continue

                event_id_elem = system.find('ns:EventID', ns)
                event_id = event_id_elem.text if event_id_elem is not None else "0"

                time_created = system.find('ns:TimeCreated', ns)
                system_time = time_created.attrib.get('SystemTime') if time_created is not None else None

                if system_time:
                    # Parse ISO timestamp or fallback to now
                    try:
                        dt = datetime.fromisoformat(system_time.replace("Z", "+00:00"))
                    except ValueError:
                        dt = datetime.now(timezone.utc)
                else:
                    dt = datetime.now(timezone.utc)

                computer_elem = system.find('ns:Computer', ns)
                host = computer_elem.text if computer_elem is not None else "UNKNOWN_HOST"

                # Extract EventData elements
                event_data = {}
                event_data_elem = root.find('ns:EventData', ns)
                if event_data_elem is not None:
                    for data_tag in event_data_elem.findall('ns:Data', ns):
                        name = data_tag.attrib.get('Name')
                        val = data_tag.text or ""
                        if name:
                            event_data[name] = val

                yield {
                    "timestamp_utc": dt,
                    "event_id": event_id,
                    "host_id": host,
                    "data": event_data,
                    "raw_xml": xml_str[:1000] # Truncated for timeline storage
                }
            except Exception:
                continue