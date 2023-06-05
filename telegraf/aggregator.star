# starlark script
# parallel processing

# TODO: fix timing, handle cases like reflow of older queued metrics

load('time.star', 'time')

# state this is the only mutable object
# other objects are freezed and can't be mutated
state = {}

#### Data strucuture schema for state object ####
# state: {
#   timings: {
#     "last_push": <time>   // gets updated after each push
#   },
#   metrics: {
#     [name]: {             // also called aggregate
#       name,
#       tags,
#       fields: {
#         [k]: [v]
#       }
#     }
#   }
# }

def extract_l1(path):
    """
    Return the l1 folder for a given url path, examples
    /index.html => /
    /a/index.html => /a
    """
    if path == '/' or path == '/index.html':
        return '/'
    return '/' + path.split('/')[1]

def add(metric):
    """
    The Starlark code should contain a function called add that takes a metric as argument.
    The function will be called with each metric to add, and doesn't return anything.
    """
    name = metric.name or "unknown_metric"
    tags = metric.tags or {}
    fields = metric.fields or {}
    metrics_type = tags["metrics_type"]
    # print("metric.time", metric.time)
    metrics = state.get("metrics")
    timings = state.get("timings")
    
    # Define the top level fields
    if metrics == None:
        metrics = {}
        state["metrics"] = metrics
    if timings == None:
        timings = {
            "last_push": time.now()
        }
        state["timings"] = timings
    if metrics_type == None:
        return

    aggregate = metrics.get(name)
    agg_urls = metrics.get("agg_urls")
    
    if aggregate == None:
        aggregate = {
            "name": name,
            "tags": tags,
            "fields": {},
        }
    if agg_urls == None:
        agg_urls = {
            "name": "agg_urls",
            "tags": tags,
            "fields": {},
        }
    if metrics_type == "nginx_logs":
        request_type = fields["request_type"]
        request_path = fields["request_path"]
        response_code = fields["response_code"]
        response_time = fields["response_time"]
        response_size = fields["response_size"]
        if request_type != None:
            if request_type in aggregate["fields"]:
                aggregate["fields"][request_type] += 1
            else:
                aggregate["fields"][request_type] = 1
        if response_code != None:
            if response_code in aggregate["fields"]:
                aggregate["fields"][response_code] += 1
                aggregate["fields"][response_code[0] + "XX"] += 1
            else:
                aggregate["fields"][response_code] = 1
                aggregate["fields"][response_code[0] + "XX"] = 1
        if (request_type != None) and (response_code != None):
            if "total" in aggregate["fields"]:
                aggregate["fields"]["total"] += 1
            else:
                aggregate["fields"]["total"] = 1
            if "response_time" in aggregate["fields"]:
                aggregate["fields"]["response_time"] += float(response_time)
            else:
                aggregate["fields"]["response_time"] = float(response_time)
            if "response_size" in aggregate["fields"]:
                aggregate["fields"]["response_size"] += float(response_size)
            else:
                aggregate["fields"]["response_size"] = float(response_size)
            if request_path in agg_urls["fields"]:
                agg_urls["fields"][request_path] += 1
            else:
                agg_urls["fields"][request_path] = 1
        metrics[name] = aggregate
        metrics["agg_urls"] = agg_urls

def push():
    """
    The Starlark code should also contain a function called push that doesn't take any argument.
    The function will be called to compute the aggregation, and returns the metrics to push to the accumulator.
    Note: It can be called before add, so properly handle all cases where some values are not defined
    """
    final_metrics = []
    timings = state.get("timings")
    metrics = state.get("metrics")
    if (timings == None) or (metrics == None):
        return []
    
    interval = time.now() - timings["last_push"]
    timings["last_push"] = time.now()
    
    for name in metrics:
        fields = {}
        metric = metrics[name]
        tags = metric["tags"]
        metrics_type = tags["metrics_type"]
        if name == "agg_urls":
            for k, v in metric["fields"].items():
                req_path_root = extract_l1(k)
                if k[-1] == '/':
                    k += 'index.html'
                fields = {
                    "count": v
                }
                tags["endpoint"] = k
                # print(fields)
                m = Metric("web.pp-pulse-website_agg_cat", tags, fields)
                final_metrics.append(m)
        elif metrics_type == "nginx_logs":
            for k, v in metric["fields"].items():
                fields[k] = v / interval.seconds
            m = Metric(name + "_star", tags, fields)
            final_metrics.append(m)
    return final_metrics

def reset():
    """
    The Starlark code should also contain a function called reset that doesn't take any argument.
    The function will be called to reset the plugin, and doesn't return anything.
    """
    state.clear()
