Natural satellites
- collected from https://ssd.jpl.nasa.gov/?sat_elem
- into a spreadsheet https://docs.google.com/spreadsheets/d/1WF_LQ4hVW67K3Xl9o3q-8gqI5yxQE-D6ee5Etjl1UhA/edit#gid=1509716839
- converted to json with http://www.convertcsv.com/csv-to-json.htm

Bright Star Catalogue
- Only the catalog converter needs Astropy. From this directory, run
  `python -m pip install -r requirements.txt` in a Python 3 environment.
- Run `python process_bsc.py bsc5-short.json > bsc_processed.json` to
  regenerate the data from the checked-in catalog without downloading it.
