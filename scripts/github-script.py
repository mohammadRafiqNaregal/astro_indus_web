import requests
import json
from requests.adapters import HTTPAdapter
import os


INITIAL_YEAR = 2023 # year to get data
QUARTERS_LIST = [1,2] # array of quarters to get data


def save_response(directory, data, quarter):
    directory = os.environ['HOME'] + "/data/" + directory
    if not os.path.exists(directory):
        os.makedirs(directory)
    with open(directory + quarter+".json", "w+") as ff:
        ff.write(data)
        ff.close()


s = requests.Session()

s.mount('https://docs.phonepe.com', HTTPAdapter(max_retries=5))

states = ["jammu & kashmir", "himachal pradesh", "punjab", "chandigarh", "uttarakhand", "haryana", "delhi", "rajasthan",
          "uttar pradesh", "bihar", "sikkim", "arunachal pradesh", "nagaland", "manipur", "mizoram", "tripura",
          "meghalaya", "assam", "west bengal", "jharkhand", "odisha", "chhattisgarh", "madhya pradesh", "gujarat",
          "maharashtra", "karnataka", "goa", "lakshadweep", "kerala", "tamil nadu", "puducherry",
          "andaman & nicobar islands", "telangana", "andhra pradesh", "ladakh", "dadra & nagar haveli & daman & diu"]

country = "india"

# Fetch Every file for 2nd Quarter from Docstore
docstore_prefix = "https://docs.phonepe.com/public/external/pulsestatic/v1/explore-data/"
docstore_data = {}
request_types = ["map/user", "aggregated/user", "top/user", "map/user/hover", "map/transaction",
                 "aggregated/transaction", "top/transaction", "map/transaction/hover"]

meta_request_types = ["initial-metrics", "init"]
doc_count = 0

for year_ in range(INITIAL_YEAR, INITIAL_YEAR+1):
    # for country
    year = str(year_)
    for quarter_ in QUARTERS_LIST:
        # if year_ == 2019 and quarter_ < 4:
        #     continue
        # if year_ == 2022 and quarter_ > 1:
        #     break
        quarter = str(quarter_)
        for request_type in request_types:
            url = docstore_prefix + request_type + "/country/" + country + "/" + year + "/" + quarter + ".json"
            print(url) 
            try:
                response = s.get(url)
                if response.status_code == 200:
                    # url = url.replace(docstore_prefix, "v1/debug/")
                    if year_ == INITIAL_YEAR and (quarter_ in QUARTERS_LIST) and request_type != "map/user" and request_type != "map/transaction":
                        print(year, quarter)
                        save_response(request_type + "/country/" + country + "/" + year + "/", response.text, quarter)
                    response_dict = json.loads(response.text)
                    doc_count += 1
                    docstore_data[url] = response_dict
                    print(doc_count)
                    if response.headers.get("Cache-Control") != "max-age=3600":
                        print("Cache Wrongly configured for URL: ", url)
                else:
                    print("document not found for URL: " + url)
            except requests.exceptions.ContentDecodingError:
                print("Decoding Exception for URL: " + url)
        # for states
        for state in states:
            state = state.replace(" ", "-")
            for request_type in request_types:
                url = docstore_prefix +\
                      request_type + "/country/" + country + "/state/" + state + "/" + year + "/" + quarter + ".json"
                print(url)
                try:
                    response = s.get(url)
                    if response.status_code == 200:
                        # url = url.replace(docstore_prefix, "v1/debug/")
                        if year_ == INITIAL_YEAR and (quarter_ in QUARTERS_LIST) and request_type != "map/user" and request_type != "map/transaction":
                            save_response(request_type + "/country/" + country + "/state/" + state + "/" + year + "/", response.text, quarter)
                        response_dict = json.loads(response.text)
                        doc_count += 1
                        docstore_data[url] = response_dict
                        print(doc_count)
                        if response.headers.get("Cache-Control") != "max-age=3600":
                            print("Cache Wrongly configured for URL: ", url)
                    else:
                        print("document not found for URL: " + url)
                except (requests.exceptions.ContentDecodingError, json.decoder.JSONDecodeError):
                    print("Decoding Exception for URL: " + url)

        # for initial metrics and date meta
        for request_type in meta_request_types:
            url = docstore_prefix + request_type + ".json"
            print(url)
            try:
                response = s.get(url)
                if response.status_code == 200:
                    # url = url.replace(docstore_prefix, "v1/debug/")
                    response_dict = json.loads(response.text)
                    doc_count += 1
                    docstore_data[url] = response_dict
                    print(doc_count)
                    if response.headers.get("Cache-Control") != "max-age=3600":
                        print("Cache Wrongly configured for URL: ", url)
                else:
                    print("document not found for URL: " + url)
            except requests.exceptions.ContentDecodingError:
                print("Decoding Exception for URL: " + url)

print(len(docstore_data))
